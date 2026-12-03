"""
Materias, subtemas y qué retos van en cada uno.

Van fijos en el código (no en la base de datos) porque no cambian.
Cada reto se apunta como ("nombre_de_la_app", "id_del_ejercicio"); el
ejercicio en sí (preguntas, respuestas, bitcoins) vive en ejercicios.py
de su app.
"""
from importlib import import_module

from django.urls import reverse

from comun.colores import ACENTO_MAPA, acento_de_materia


MATERIAS = [
    {
        "slug": "logica",
        "nombre": "Lógica y Algoritmos",
        "subtemas": [
            {"nombre": "Teoría de conjuntos y representación", "retos": [
                ("reto_clasificar", "tipos-de-conjuntos"),
            ]},
            {"nombre": "Relaciones, operaciones y Venn", "retos": [
                ("reto_obtener_termino", "conjuntos"),
                ("reto_laberinto", "relaciones-conjuntos"),
                ("reto_blancos", "operaciones-conjuntos"),
            ]},
            {"nombre": "Lógica proposicional y tablas de verdad", "retos": [
                ("reto_algebra_booleana", "proposicional"),
                ("reto_blancos", "elimina-tautologias"),
            ]},
            {"nombre": "Álgebra de proposiciones y demostración", "retos": [
                ("reto_sopa_letras", "algoritmos"),
                ("reto_ordenamiento", "demostracion-induccion"),
                ("reto_algebra_booleana", "leyes-de-morgan"),
            ]},
            {"nombre": "Algoritmos básicos (refuerzo)", "retos": [
                ("reto_ordenamiento", "par-impar"),
            ]},
            {"nombre": "Lógica de programación (refuerzo)", "retos": [
                ("reto_conceptos", "logica-programacion"),
            ]},
        ],
    },
    {
        "slug": "introprog",
        "nombre": "Introducción a la Programación",
        "subtemas": [
            {"nombre": "Fundamentos de computación y herramientas", "retos": [
                ("reto_conceptos", "fundamentos-computacion"),
            ]},
            {"nombre": "Datos y sentencias básicas", "retos": [
                ("reto_obtener_termino", "conceptos-basicos-1"),
                ("reto_ordenamiento", "suma-dos-numeros"),
                ("reto_blancos", "elimina-enteros"),
            ]},
            {"nombre": "Sentencias condicionales", "retos": [
                ("reto_clasificar", "condicionales-ciclos"),
                ("reto_blancos", "elimina-condiciones-verdaderas"),
            ]},
            {"nombre": "Ciclos y arreglos", "retos": [
                ("reto_obtener_termino", "conceptos-basicos-2"),
                ("reto_laberinto", "ciclos-arreglos"),
            ]},
            {"nombre": "Subrutinas y programación modular", "retos": [
                ("reto_sopa_letras", "subrutinas"),
            ]},
            {"nombre": "Introducción a POO", "retos": [
                ("reto_obtener_termino", "conceptos-basicos-3"),
                ("reto_conceptos", "poo-pilares"),
            ]},
        ],
    },
    {
        "slug": "linux",
        "nombre": "Linux",
        "subtemas": [
            {"nombre": "Exploración del entorno", "retos": [("reto_comandos_linux", "basicos")]},
            {"nombre": "Rutas y jerarquía", "retos": [
                ("reto_laberinto", "rutas-jerarquia"),
                ("reto_blancos", "elimina-rutas-absolutas"),
            ]},
            {"nombre": "Creación y manipulación de archivos", "retos": [("reto_comandos_linux", "archivos")]},
            {"nombre": "Lectura de bitácoras", "retos": [("reto_conceptos", "lectura-bitacoras")]},
            {"nombre": "Búsqueda avanzada", "retos": [("reto_sopa_letras", "busqueda-avanzada")]},
            {"nombre": "Permisos y propiedad", "retos": [("reto_comandos_linux", "permisos")]},
            {"nombre": "Procesos", "retos": [("reto_obtener_termino", "procesos")]},
            {"nombre": "Búsqueda avanzada (refuerzo)", "retos": [("reto_ordenamiento", "busqueda-eficiente")]},
            {"nombre": "Permisos y propiedad (refuerzo)", "retos": [("reto_comandos_linux", "permisos-avanzado")]},
        ],
    },
        {
        "slug": "calculo",
        "nombre": "Cálculo",
        "subtemas": [
            {"nombre": "Desigualdades lineales", "retos": [("reto_clasificar", "lineales")]},
            {"nombre": "Desigualdades cuadráticas", "retos": [
                ("reto_laberinto", "desigualdades-cuadraticas"),
                ("reto_blancos", "elimina-soluciones-cuadraticas"),
            ]},
            {"nombre": "Desigualdades racionales", "retos": [("reto_conceptos", "desigualdades-racionales")]},
            {"nombre": "Desigualdades compuestas", "retos": [("reto_ordenamiento", "desigualdades-compuestas")]},
            {"nombre": "Ecuaciones cuadráticas y tiro parabólico", "retos": [("reto_parabolica", "cuadraticas")]},
            {"nombre": "Funciones: evaluación y gráficas", "retos": [("reto_clasificar", "evaluacion-funciones")]},
            {"nombre": "Funciones: vocabulario y transformaciones", "retos": [
                ("reto_conceptos", "funciones-vocabulario"),
                ("reto_blancos", "elimina-funciones-pares"),
            ]},
            {"nombre": "Exponenciales, logaritmos y límites", "retos": [
                ("reto_sopa_letras", "exponenciales-limites"),
                ("reto_blancos", "elimina-leyes-logaritmos"),
            ]},
            {"nombre": "Derivación: regla de la cadena", "retos": [
                ("reto_ordenamiento", "regla-cadena"),
                ("reto_blancos", "elimina-derivadas-cadena"),
            ]},
        ],
    },
    {
        "slug": "algebra",
        "nombre": "Álgebra",
        "subtemas": [
            {"nombre": "Números reales y sistemas de ecuaciones", "retos": [
                ("reto_ecuaciones", "lineales"),
                ("reto_clasificar", "conjuntos-numericos"),
                ("reto_conceptos", "propiedades-reales"),
            ]},
            {"nombre": "Polinomios y teoremas fundamentales", "retos": [
                ("reto_ordenamiento", "division-sintetica"),
                ("reto_sopa_letras", "polinomios-teoremas"),
            ]},
            {"nombre": "Naturaleza de las raíces", "retos": [
                ("reto_conceptos", "naturaleza-raices"),
                ("reto_blancos", "elimina-posibles-raices-racionales"),
            ]},
            {"nombre": "Análisis y acotación de raíces", "retos": [
                ("reto_laberinto", "descartes-acotacion"),
            ]},
            {"nombre": "Álgebra matricial y operaciones con matrices", "retos": [
                ("reto_clasificar", "tipos-de-matrices"),
                ("reto_ecuaciones", "operaciones-matrices"),
            ]},
        ],
    },
]

# "acento" es el color fijo del mapa del campus (igual para las 5, ver
# comun/colores.py). "acento_retos" es el color propio de la materia: se usa
# en la tarjeta de cada reto en su selección y en la pantalla de cada uno de
# sus retos (ver info_reto/retos_de_materia abajo y comun/context_processors.py).
for _materia in MATERIAS:
    _materia["acento"] = ACENTO_MAPA
    _materia["acento_retos"] = acento_de_materia(_materia["slug"])
del _materia


def obtener_materia(slug):
    for materia in MATERIAS:
        if materia["slug"] == slug:
            return materia
    return None


def info_reto(app, ejercicio_id):
    """Datos para mostrar un reto en el mapa: título, liga y su clave en progreso."""
    ejercicios = import_module(f"{app}.ejercicios").EJERCICIOS
    ejercicio = ejercicios[ejercicio_id]
    return {
        "clave": f"{app}:{ejercicio_id}",
        "titulo": ejercicio["titulo"],
        "bitcoins": ejercicio["bitcoins"],
        "url": reverse(f"{app}:jugar", args=[ejercicio_id]),
    }


def retos_de_materia(materia):
    # El acento de cada tarjeta es el de la materia, no el de la app del reto.
    return [
        {**info_reto(app, ej), "acento": materia["acento_retos"]}
        for sub in materia["subtemas"]
        for app, ej in sub["retos"]
    ]


def materia_de_reto(app, ejercicio_id):
    """Para el botón de regresar de cada reto."""
    for materia in MATERIAS:
        for sub in materia["subtemas"]:
            if (app, ejercicio_id) in sub["retos"]:
                return materia
    return None