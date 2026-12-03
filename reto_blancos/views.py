import json

from django.contrib.auth.decorators import login_required
from django.http import Http404, JsonResponse
from django.shortcuts import render
from django.urls import reverse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_POST

from mapa.temas import materia_de_reto
from progreso import servicios

from .ejercicios import (
    EJERCICIOS,
    correctos_de_tanda,
    datos_publicos,
    total_tandas,
)

APP = "reto_blancos"


def _ejercicio(ejercicio_id):
    if ejercicio_id not in EJERCICIOS:
        raise Http404("Ejercicio no encontrado")
    return EJERCICIOS[ejercicio_id]


# --- Progreso de la partida actual (solo en la sesión) -----------------------


def _clave_sesion(clave):
    return f"blancos:{clave}"


def _estado(request, clave):
    return request.session.get(
        _clave_sesion(clave),
        {"tanda": 0, "alcanzados": [], "aciertos": 0, "errores": 0},
    )


def _guardar_estado(request, clave, estado):
    request.session[_clave_sesion(clave)] = estado


def _reiniciar_estado(request, clave):
    request.session.pop(_clave_sesion(clave), None)
    servicios.reiniciar_pasos(request, clave)


@login_required
@ensure_csrf_cookie
def jugar(request, ejercicio_id):
    """Pantalla del reto. Siempre empieza desde la primera tanda: no se
    guarda progreso parcial (R107)."""
    ejercicio = _ejercicio(ejercicio_id)
    clave = f"{APP}:{ejercicio_id}"
    _reiniciar_estado(request, clave)
    materia = materia_de_reto(APP, ejercicio_id)
    return render(
        request,
        f"{APP}/reto.html",
        {
            "nombre_reto": "Eliminar los blancos correctos",
            "ejercicio": ejercicio,
            "datos_publicos": datos_publicos(ejercicio),
            "revisar_url": reverse(f"{APP}:disparar", args=[ejercicio_id]),
            "volver_url": (
                reverse("mapa:materia", args=[materia["slug"]])
                if materia
                else reverse("mapa:inicio")
            ),
            "ya_resuelto": servicios.reto_resuelto(request.user, clave),
        },
    )


@login_required
@require_POST
def disparar(request, ejercicio_id):
    """Evalúa un disparo (R102, R103). Recibe {"tanda": n, "blanco": i}.

    Respuesta: { correcto, valor, explicacion, aciertos, errores, tanda,
      tanda_terminada, completado }. Al completar el reto se suman:
      { bitcoins_otorgados, bitcoins_total, ya_otorgado }.
    Un blanco que no cumple solo cuenta como error (el navegador lo vuelve a
    mostrar); uno que cumple se retira y no se puede volver a contar.
    """
    ejercicio = _ejercicio(ejercicio_id)
    clave = f"{APP}:{ejercicio_id}"
    try:
        datos = json.loads(request.body or "{}")
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)
    if not isinstance(datos, dict):
        return JsonResponse({"error": "JSON inválido"}, status=400)

    estado = _estado(request, clave)
    tanda = estado["tanda"]
    blancos = ejercicio["tandas"][tanda]
    indice = datos.get("blanco")
    if datos.get("tanda") != tanda:
        return JsonResponse({"error": "Tanda incorrecta"}, status=400)
    if (
        not isinstance(indice, int)
        or isinstance(indice, bool)
        or not 0 <= indice < len(blancos)
    ):
        return JsonResponse({"error": "Blanco inválido"}, status=400)
    if indice in estado["alcanzados"]:
        return JsonResponse({"error": "Ese blanco ya fue alcanzado"}, status=400)

    blanco = blancos[indice]
    resultado = {
        "correcto": blanco["cumple"],
        "valor": blanco["valor"],
        "explicacion": blanco["explicacion"],
        "tanda": tanda,
        "tanda_terminada": False,
        "completado": False,
    }

    if not blanco["cumple"]:
        estado["errores"] += 1
        resultado.update(aciertos=estado["aciertos"], errores=estado["errores"])
        _guardar_estado(request, clave, estado)
        return JsonResponse(resultado)

    estado["aciertos"] += 1
    estado["alcanzados"].append(indice)
    resultado.update(aciertos=estado["aciertos"], errores=estado["errores"])
    pendientes = set(correctos_de_tanda(ejercicio, tanda)) - set(estado["alcanzados"])
    if pendientes:
        _guardar_estado(request, clave, estado)
        return JsonResponse(resultado)

    resultado["tanda_terminada"] = True  # R105
    if tanda + 1 < total_tandas(ejercicio):
        estado["tanda"] = tanda + 1
        estado["alcanzados"] = []
        _guardar_estado(request, clave, estado)
        return JsonResponse(resultado)

    # Última tanda: el reto queda completado (R106). Los bitcoins solo se
    # dan la primera vez.
    final = servicios.procesar_paso(request, clave, 0, True, 1, ejercicio["bitcoins"])
    resultado.update(final)
    resultado["correcto"] = True
    resultado["completado"] = True
    resultado["ya_otorgado"] = final["bitcoins_otorgados"] == 0
    _reiniciar_estado(request, clave)
    return JsonResponse(resultado)
