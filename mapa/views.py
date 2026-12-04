from django.contrib.auth.decorators import login_required
from django.http import Http404
from django.shortcuts import redirect, render
from django.templatetags.static import static
from django.urls import reverse

from batalla.reglas import final_disponible, tiene_examen
from progreso import servicios

from .edificios import EDIFICIOS, KERNEL
from .temas import MATERIAS, obtener_materia, retos_de_materia


def _imagen(nombre):
    return static(f"mapa/img/{nombre}") if nombre else None


@login_required
def inicio(request):
    """Mapa del campus. Cada materia es un edificio; se elige en la barra
    lateral y la primera vez que entras a una ves su novela.

    Estado de cada edificio:
      restaurado  -> examen de la materia aprobado
      en_progreso -> ya vio la novela o resolvió algún reto
      corrupto    -> todavía no la empieza
    """
    alumno = request.user
    vistas = servicios.novelas_vistas(alumno)
    if 'prologo' not in vistas:
        return redirect('novela:ver', slug='prologo')
    resueltos = servicios.retos_resueltos(alumno)
    campus_restaurado = "batalla_final:kernel" in resueltos
    # Se arma con examen_aprobado(), que ya existe en progreso/servicios.py
    aprobados = {m["slug"] for m in MATERIAS if servicios.examen_aprobado(alumno, m["slug"])}

    edificios = []
    for materia in MATERIAS:
        slug = materia["slug"]
        claves = [r["clave"] for r in retos_de_materia(materia)]
        hechos = sum(1 for c in claves if c in resueltos)

        if slug in aprobados:
            estado = "restaurado"
        elif slug in vistas or hechos:
            estado = "en_progreso"
        else:
            estado = "corrupto"

        if not tiene_examen(slug):
            examen = "Sin examen todavía"
        elif slug in aprobados:
            examen = "Examen superado"
        else:
            examen = "Examen pendiente"

        if slug in vistas:
            url = reverse("mapa:materia", args=[slug])
        else:
            url = reverse("novela:ver", args=[slug])

        visual = EDIFICIOS[slug]
        edificios.append({
            "slug": slug,
            "nombre": materia["nombre"],
            "codigo": visual["codigo"],
            "desc": visual["desc"],
            "x": visual["x"],
            "y": visual["y"],
            "imagen": _imagen(visual["imagen"]),
            "acento": materia["acento"],
            "estado": estado,
            "examen": examen,
            "retos": f"{hechos}/{len(claves)} retos" if claves else "Sin retos todavía",
            "url": url,
        })
    edificios.sort(key=lambda e: e["codigo"])

    abierto = final_disponible(alumno)
    kernel = {
        **KERNEL,
        "imagen": _imagen(KERNEL["imagen"]),
        "abierto": abierto,
        "url": reverse("batalla_final:jugar") if abierto else None,
    }
    kernel["completado"] = campus_restaurado

    if campus_restaurado:
        kernel["desc"] = "El Kernel ha sido derrotado. El control del campus ha regresado a sus usuarios."
        kernel["imagen"] = _imagen("dia/kernel.webp")
        kernel["x"], kernel["y"] = 54, 31
        imagen_diurna = {
            "introprog": ("edificio_e1", 31, 21),
            "algebra": ("edificio_e2", 21, 38),
            "linux": ("edificio_e3", 81, 29),
            "logica": ("edificio_e4", 26, 62),
            "calculo": ("edificio_e5", 85, 62),
        }
        for edificio in edificios:
            nombre, x, y = imagen_diurna[edificio["slug"]]
            edificio["imagen"] = _imagen(f"dia/{nombre}.webp")
            edificio["x"], edificio["y"] = x, y
            edificio["desc"] = "Edificio restaurado. Sistemas operativos y acceso seguro."

    restaurados = sum(1 for e in edificios if e["estado"] == "restaurado")

    return render(request, "mapa/inicio.html", {
        "campus_restaurado": campus_restaurado,
        "edificios": edificios,
        "kernel": kernel,
        "restaurados": restaurados,
        "total": len(edificios),
        "datos_mapa": {"edificios": edificios, "kernel": kernel},
    })


@login_required
def materia(request, slug):
    """Selección de retos de la materia (todos disponibles) y el examen."""
    materia = obtener_materia(slug)
    if not materia:
        raise Http404("Materia no encontrada")

    resueltos = servicios.retos_resueltos(request.user)
    retos = retos_de_materia(materia)
    for reto in retos:
        reto["resuelto"] = reto["clave"] in resueltos

    return render(request, "mapa/materia.html", {
        "materia": materia,
        "retos": retos,
        "tiene_examen": tiene_examen(slug),
        "examen_aprobado": servicios.examen_aprobado(request.user, slug),
        # los bitcoins ya los pone progreso.context_processors.progreso_alumno
        # en todas las pantallas; la barra superior (comun/_topbar.html) los
        # lee de ahí.
    })