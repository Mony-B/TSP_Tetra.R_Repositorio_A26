from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.contrib.auth.forms import UserCreationForm
from django.http import JsonResponse
from django.shortcuts import redirect, render
from django.views.decorators.http import require_POST

from . import servicios


def registro(request):
    """El alumno crea su cuenta (usuario y contraseña) y se le crea su progreso."""
    if request.user.is_authenticated:
        return redirect("mapa:inicio")
    form = UserCreationForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        alumno = form.save()
        servicios.obtener_progreso(alumno)
        login(request, alumno)
        return redirect("mapa:inicio")
    return render(request, "progreso/registro.html", {"form": form})


@login_required
def perfil(request):
    """Mi Perfil: nombre, bitcoins actuales y progreso de retos y exámenes por materia."""
    # Se importan aquí porque batalla.reglas y mapa.temas también importan
    # progreso; arriba del archivo causarían un import circular.
    from batalla.reglas import tiene_examen
    from mapa.temas import MATERIAS, retos_de_materia

    datos = servicios.resumen(request.user)
    resueltos = set(datos["retos_resueltos"])
    aprobados = set(datos["examenes_aprobados"])
    materias = []
    for materia in MATERIAS:
        retos = retos_de_materia(materia)
        con_examen = tiene_examen(materia["slug"])
        materias.append({
            "nombre": materia["nombre"],
            "resueltos": sum(1 for reto in retos if reto["clave"] in resueltos),
            "total": len(retos),
            "tiene_examen": con_examen,
            "examen_aprobado": con_examen and materia["slug"] in aprobados,
        })

    # Totales para el resumen; se cuentan por materia para no incluir retos
    # o exámenes que ya no estén en mapa.temas.
    totales = {
        "retos_resueltos": sum(materia["resueltos"] for materia in materias),
        "retos_total": sum(materia["total"] for materia in materias),
        "examenes_aprobados": sum(1 for materia in materias if materia["examen_aprobado"]),
        "examenes_total": sum(1 for materia in materias if materia["tiene_examen"]),
    }
    return render(request, "progreso/perfil.html", {
        "datos": datos,
        "materias": materias,
        "totales": totales,
    })


@login_required
def api_avance(request):
    """API JSON con el avance del alumno (la usa la novela, por ejemplo)."""
    return JsonResponse(servicios.resumen(request.user))


@login_required
@require_POST
def api_novela_vista(request, materia):
    servicios.marcar_novela_vista(request.user, materia)
    return JsonResponse({"ok": True})
