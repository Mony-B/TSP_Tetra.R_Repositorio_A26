from django.contrib.auth.decorators import login_required
from django.contrib.staticfiles import finders
from django.http import Http404
from django.shortcuts import redirect, render
from django.urls import reverse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_POST

from mapa.temas import obtener_materia
from progreso import servicios

PROFESORES = {"logica": "vanessa", "introprog": "sodel", "linux": "carlos",
              "calculo": "aldonso", "algebra": "zepeda"}


def _materia_novela(slug):
    if slug == "prologo":
        return {"slug": slug, "nombre": "Prólogo — La resistencia"}
    materia = obtener_materia(slug)
    if not materia:
        raise Http404("Materia no encontrada")
    return materia


def _destino(slug):
    return reverse("mapa:inicio") if slug == "prologo" else reverse("mapa:materia", args=[slug])


@login_required
@ensure_csrf_cookie
def ver(request, slug):
    materia = _materia_novela(slug)
    historia = f"novela/historias/{slug}.js"
    if not finders.find(historia):
        historia = "novela/historias/generica.js"
    # Si los retratos o fondos aún no se han instalado, la novela funciona
    # en modo texto; no intenta cargar imágenes inexistentes.
    disponibles = []
    for escena in ("campus_patio", "laboratorio", "logica_1", "logica_2",
                   "introprog_1", "introprog_2", "linux_1", "linux_2",
                   "calculo_1", "calculo_2", "algebra_1", "algebra_2"):
        if finders.find(f"novela/assets/scenes/{escena}.jpg"):
            disponibles.append(f"scenes/{escena}.jpg")
    expresiones = {
        "rafa": ("normal", "burla", "seria", "sorpresa", "pensando"),
        "rubi": ("normal", "seria", "burla", "duda", "confiada"),
        "rey": ("normal", "serio", "burla", "duda"),
        "mony": ("normal", "burla", "seria", "sorpresa", "pensando"),
        "vanessa": ("normal", "seria", "burla", "duda", "confiada", "sorpresa"),
        "sodel": ("normal", "seria", "burla"),
        "carlos": ("normal", "seria", "burla"),
        "aldonso": ("normal", "seria", "burla"),
        "zepeda": ("normal", "burla", "controlado"),
    }
    for personaje, sprites in expresiones.items():
        for sprite in sprites:
            ruta = f"characters/{personaje}/{sprite}.jpg"
            if finders.find(f"novela/assets/{ruta}"):
                disponibles.append(ruta)
    return render(request, "novela/novela.html", {
        "materia": materia, "historia": historia,
        "destino": _destino(slug), "profesor": PROFESORES.get(slug, ""),
        "assets_disponibles": disponibles,
    })


@login_required
@require_POST
def saltar(request, slug):
    _materia_novela(slug)
    servicios.marcar_novela_vista(request.user, slug)
    return redirect(_destino(slug))
