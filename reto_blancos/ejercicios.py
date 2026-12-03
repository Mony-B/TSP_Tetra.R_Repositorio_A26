"""
Eliminar los blancos correctos (CU14, R101-R109): el alumno dispara a blancos
en movimiento que cumplen (o no) una consigna del subtema. El reto se juega
en tandas consecutivas con la misma consigna.

Todo el contenido (consigna, contexto, tandas, blancos, si cumplen y su
explicación) se configura aquí por subtema (R108) sin tocar la mecánica. Al
navegador solo se le manda el valor de cada blanco: si cumple y la
explicación llegan después del disparo, desde el servidor.

Formato de cada blanco:
    {"valor": texto que se ve, "cumple": True/False, "explicacion": texto}
Cada tanda debe tener al menos un blanco que cumpla la consigna.
"""

EJERCICIOS = {
    "operaciones-conjuntos": {
        "titulo": "Eliminar los blancos correctos",
        "bitcoins": 30,
        "consigna": "Dispara a los elementos de A ∩ B",
        "contexto": "A = {2, 4, 6} · B = {4, 6, 8}",
        "tandas": [
            [
                {"valor": "2", "cumple": False,
                 "explicacion": "solo pertenece a A."},
                {"valor": "4", "cumple": True,
                 "explicacion": "pertenece a ambos conjuntos."},
                {"valor": "6", "cumple": True,
                 "explicacion": "pertenece a ambos conjuntos."},
                {"valor": "8", "cumple": False,
                 "explicacion": "solo pertenece a B."},
            ],
            [
                {"valor": "10", "cumple": False,
                 "explicacion": "queda fuera de ambos conjuntos."},
                {"valor": "4", "cumple": True,
                 "explicacion": "pertenece a ambos conjuntos."},
                {"valor": "12", "cumple": False,
                 "explicacion": "queda fuera de ambos conjuntos."},
                {"valor": "2", "cumple": False,
                 "explicacion": "solo pertenece a A."},
            ],
            [
                {"valor": "8", "cumple": False,
                 "explicacion": "solo pertenece a B."},
                {"valor": "6", "cumple": True,
                 "explicacion": "pertenece a ambos conjuntos."},
                {"valor": "12", "cumple": False,
                 "explicacion": "queda fuera de ambos conjuntos."},
                {"valor": "4", "cumple": True,
                 "explicacion": "pertenece a ambos conjuntos."},
            ],
        ],
    },
}


def total_tandas(ejercicio):
    return len(ejercicio["tandas"])


def correctos_de_tanda(ejercicio, tanda):
    """Posiciones (dentro de la tanda) de los blancos que cumplen la consigna."""
    return [
        i for i, blanco in enumerate(ejercicio["tandas"][tanda]) if blanco["cumple"]
    ]


def datos_publicos(ejercicio):
    """Lo que ve el navegador: consigna, contexto y el valor de cada blanco.
    Nunca incluye si cumplen la consigna ni su explicación."""
    return {
        "consigna": ejercicio["consigna"],
        "contexto": ejercicio["contexto"],
        "total_tandas": total_tandas(ejercicio),
        "tandas": [
            [{"id": i, "valor": blanco["valor"]} for i, blanco in enumerate(tanda)]
            for tanda in ejercicio["tandas"]
        ],
    }
