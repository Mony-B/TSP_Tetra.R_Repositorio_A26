"""
Eliminar los blancos correctos (CU14, R101-R109): el alumno dispara a blancos
en movimiento que cumplen (o no) una consigna del subtema. El reto se juega
en tandas consecutivas con la misma consigna.

Todo el contenido (consigna, contexto, tandas, blancos, si cumplen y su
explicación) se configura aquí por subtema (R108) sin tocar la mecánica. Al
navegador solo se le manda el valor de cada blanco: si cumple y la
explicación llegan después del disparo, desde el servidor.

Los ejercicios son de respaldo: refuerzan subtemas que ningún otro reto
cubre del todo y se nombran "Elimina ..." como el objeto que hay que
disparar. Cada tanda debe tener al menos un blanco que cumpla la consigna.
"""


def _b(valor, cumple, explicacion):
    """Un blanco: texto que se ve, si cumple la consigna y por qué."""
    return {"valor": valor, "cumple": cumple, "explicacion": explicacion}


EJERCICIOS = {
    "operaciones-conjuntos": {
        "titulo": "Elimina la intersección",
        "bitcoins": 30,
        "consigna": "Dispara a los elementos de A ∩ B",
        "contexto": "A = {2, 4, 6} · B = {4, 6, 8}",
        "tandas": [
            [
                _b("2", False, "solo pertenece a A."),
                _b("4", True, "pertenece a ambos conjuntos."),
                _b("6", True, "pertenece a ambos conjuntos."),
                _b("8", False, "solo pertenece a B."),
            ],
            [
                _b("10", False, "queda fuera de ambos conjuntos."),
                _b("4", True, "pertenece a ambos conjuntos."),
                _b("12", False, "queda fuera de ambos conjuntos."),
                _b("2", False, "solo pertenece a A."),
            ],
            [
                _b("8", False, "solo pertenece a B."),
                _b("6", True, "pertenece a ambos conjuntos."),
                _b("12", False, "queda fuera de ambos conjuntos."),
                _b("4", True, "pertenece a ambos conjuntos."),
            ],
        ],
    },
    "elimina-tautologias": {
        "titulo": "Elimina las tautologías",
        "bitcoins": 30,
        "consigna": "Dispara a las tautologías",
        "contexto": "Una tautología es verdadera para cualquier valor de p y q.",
        "tandas": [
            [
                _b(
                    "p ∨ ¬p",
                    True,
                    "siempre es verdadera: o p es verdadera o su negación lo es.",
                ),
                _b("p ∧ ¬p", False, "es una contradicción: siempre es falsa."),
                _b(
                    "p ∧ q",
                    False,
                    "es una contingencia: depende de los valores de p y q.",
                ),
                _b(
                    "p → p",
                    True,
                    "siempre es verdadera: una proposición se implica a sí misma.",
                ),
            ],
            [
                _b(
                    "¬(p ∧ ¬p)",
                    True,
                    "niega una contradicción, así que siempre es verdadera.",
                ),
                _b("p ∨ q", False, "es falsa cuando p y q son falsas."),
                _b("p ↔ ¬p", False, "siempre es falsa porque p y ¬p nunca coinciden."),
                _b(
                    "(p ∧ q) → p",
                    True,
                    "siempre es verdadera: si p y q lo son, p también.",
                ),
            ],
            [
                _b("p → q", False, "es falsa cuando p es verdadera y q es falsa."),
                _b(
                    "p ↔ p",
                    True,
                    "siempre es verdadera porque ambos lados son iguales.",
                ),
                _b("q ∧ ¬q", False, "es una contradicción: siempre es falsa."),
                _b(
                    "p → (p ∨ q)",
                    True,
                    "siempre es verdadera: si p es verdadera, p ∨ q también.",
                ),
            ],
        ],
    },
    "elimina-enteros": {
        "titulo": "Elimina los enteros",
        "bitcoins": 30,
        "consigna": "Dispara a los enteros de Python",
        "contexto": "Selecciona los valores de tipo int.",
        "tandas": [
            [
                _b("42", True, "es de tipo int."),
                _b("\"42\"", False, "es de tipo str porque está entre comillas."),
                _b("4.2", False, "es de tipo float."),
                _b("-7", True, "es de tipo int aunque sea negativo."),
            ],
            [
                _b("0", True, "es de tipo int."),
                _b(
                    "3.0",
                    False,
                    "es de tipo float aunque represente un número entero.",
                ),
                _b("\"0\"", False, "es de tipo str porque está entre comillas."),
                _b("100", True, "es de tipo int."),
            ],
            [
                _b("True", False, "es de tipo bool."),
                _b("2 + 3", True, "se evalúa a 5, de tipo int."),
                _b("2.5 * 2", False, "se evalúa a 5.0, de tipo float."),
                _b("len(\"hola\")", True, "devuelve 4, de tipo int."),
            ],
        ],
    },
    "elimina-condiciones-verdaderas": {
        "titulo": "Elimina las condiciones verdaderas",
        "bitcoins": 30,
        "consigna": "Dispara a las condiciones verdaderas",
        "contexto": "Considera x = 5.",
        "tandas": [
            [
                _b("x > 3", True, "5 es mayor que 3."),
                _b("x == 2", False, "5 no es igual a 2."),
                _b("x <= 5", True, "5 es menor o igual que 5."),
                _b(
                    "x != 5",
                    False,
                    "5 sí es igual a 5, así que la desigualdad es falsa.",
                ),
            ],
            [
                _b("x < 5", False, "5 no es menor que 5."),
                _b("x % 2 == 1", True, "5 dividido entre 2 deja residuo 1."),
                _b("x >= 6", False, "5 no es mayor ni igual que 6."),
                _b("x > 0 and x < 10", True, "ambas partes son verdaderas."),
            ],
            [
                _b(
                    "not (x == 5)",
                    False,
                    "x == 5 es verdadera y not la invierte a falsa.",
                ),
                _b(
                    "x == 5 or x == 8",
                    True,
                    "basta que una parte sea verdadera: x == 5 lo es.",
                ),
                _b(
                    "x > 3 and x < 4",
                    False,
                    "x < 4 es falsa y and exige que ambas sean verdaderas.",
                ),
                _b("x // 2 == 2", True, "5 // 2 da 2 (división entera)."),
            ],
        ],
    },
    "elimina-rutas-absolutas": {
        "titulo": "Elimina las rutas absolutas",
        "bitcoins": 30,
        "consigna": "Dispara a las rutas absolutas",
        "contexto": "Una ruta absoluta empieza en la raíz (/).",
        "tandas": [
            [
                _b("/home/ana", True, "empieza en la raíz /."),
                _b(
                    "docs/notas.txt",
                    False,
                    "no empieza con /: es relativa al directorio actual.",
                ),
                _b("/etc/passwd", True, "empieza en la raíz /."),
                _b("../tmp", False, "empieza con .. (directorio padre): es relativa."),
            ],
            [
                _b(
                    "./script.sh",
                    False,
                    "empieza con . (directorio actual): es relativa.",
                ),
                _b("/var/log", True, "empieza en la raíz /."),
                _b("log/error.txt", False, "no empieza con /: es relativa."),
                _b("/bin", True, "empieza en la raíz /."),
            ],
            [
                _b("/", True, "es la raíz, la ruta absoluta más corta."),
                _b("..", False, "apunta al directorio padre: es relativa."),
                _b("/tmp/datos", True, "empieza en la raíz /."),
                _b("notas", False, "es solo un nombre, relativo al directorio actual."),
            ],
        ],
    },
    "elimina-soluciones-cuadraticas": {
        "titulo": "Elimina las soluciones cuadráticas",
        "bitcoins": 30,
        "consigna": "Dispara a los valores de x que cumplen la desigualdad",
        "contexto": "x² − 9 < 0",
        "tandas": [
            [
                _b("−4", False, "(−4)² − 9 = 7, que no es menor que 0."),
                _b("0", True, "0² − 9 = −9, que es menor que 0."),
                _b("2", True, "2² − 9 = −5, que es menor que 0."),
                _b("5", False, "5² − 9 = 16, que no es menor que 0."),
            ],
            [
                _b("−2", True, "(−2)² − 9 = −5, que es menor que 0."),
                _b(
                    "3",
                    False,
                    "3² − 9 = 0, y la desigualdad es estricta: 0 no es menor que 0.",
                ),
                _b("−3", False, "(−3)² − 9 = 0, y 0 no es menor que 0."),
                _b("1", True, "1² − 9 = −8, que es menor que 0."),
            ],
            [
                _b("−1", True, "(−1)² − 9 = −8, que es menor que 0."),
                _b("4", False, "4² − 9 = 7, que no es menor que 0."),
                _b("2", True, "2² − 9 = −5, que es menor que 0."),
                _b("−5", False, "(−5)² − 9 = 16, que no es menor que 0."),
            ],
        ],
    },
    "elimina-funciones-pares": {
        "titulo": "Elimina las funciones pares",
        "bitcoins": 30,
        "consigna": "Dispara a las funciones pares",
        "contexto": "Una función es par si f(−x) = f(x).",
        "tandas": [
            [
                _b("f(x) = x²", True, "f(−x) = x² = f(x)."),
                _b("f(x) = x³", False, "f(−x) = −x³: es impar."),
                _b("f(x) = |x|", True, "f(−x) = |x| = f(x)."),
                _b("f(x) = x + 1", False, "f(−x) = −x + 1, que no es igual a f(x)."),
            ],
            [
                _b("f(x) = x⁴ + 1", True, "f(−x) = x⁴ + 1 = f(x)."),
                _b("f(x) = 2x", False, "f(−x) = −2x: es impar."),
                _b("f(x) = x² − 5", True, "f(−x) = x² − 5 = f(x)."),
                _b("f(x) = x³ + x", False, "f(−x) = −x³ − x: es impar."),
            ],
            [
                _b("f(x) = 3", True, "la función constante cumple f(−x) = 3 = f(x)."),
                _b("f(x) = x", False, "f(−x) = −x: es impar."),
                _b("f(x) = x² + x", False, "f(−x) = x² − x, que no es igual a f(x)."),
                _b("f(x) = x⁶", True, "f(−x) = x⁶ = f(x)."),
            ],
        ],
    },
    "elimina-leyes-logaritmos": {
        "titulo": "Elimina las leyes de logaritmos",
        "bitcoins": 30,
        "consigna": "Dispara a las igualdades verdaderas",
        "contexto": "a > 0, b > 0 y log es el logaritmo en base 10.",
        "tandas": [
            [
                _b(
                    "log(a·b) = log a + log b",
                    True,
                    "el logaritmo de un producto es la suma de logaritmos.",
                ),
                _b(
                    "log(a + b) = log a + log b",
                    False,
                    "no existe una ley para la suma: la ley es para el producto.",
                ),
                _b("log(aⁿ) = n·log a", True, "el exponente baja multiplicando."),
                _b(
                    "log(a·b) = log a · log b",
                    False,
                    "el producto se convierte en suma, no en producto.",
                ),
            ],
            [
                _b(
                    "log(a/b) = log a − log b",
                    True,
                    "el logaritmo de un cociente es la resta de logaritmos.",
                ),
                _b(
                    "log(a/b) = log a / log b",
                    False,
                    "la ley da una resta, no un cociente de logaritmos.",
                ),
                _b("log 1 = 0", True, "porque 10⁰ = 1."),
                _b(
                    "log(aⁿ) = (log a)ⁿ",
                    False,
                    "el exponente multiplica al logaritmo, no lo eleva.",
                ),
            ],
            [
                _b("log 10 = 1", True, "porque 10¹ = 10."),
                _b(
                    "log(a − b) = log a − log b",
                    False,
                    "no existe una ley para la resta de argumentos.",
                ),
                _b("log(a²) = 2·log a", True, "el exponente 2 baja multiplicando."),
                _b(
                    "log(a·b) = log a − log b",
                    False,
                    "el producto se convierte en suma, no en resta.",
                ),
            ],
        ],
    },
    "elimina-derivadas-cadena": {
        "titulo": "Elimina las derivadas correctas",
        "bitcoins": 30,
        "consigna": "Dispara a las derivadas correctas",
        "contexto": (
            "Regla de la cadena: derivada de la externa evaluada en la interna, "
            "por la derivada de la interna."
        ),
        "tandas": [
            [
                _b(
                    "(x² + 1)³ → 3(x² + 1)²·2x",
                    True,
                    "deriva la externa y multiplica por la derivada de la interna, 2x.",
                ),
                _b(
                    "(x² + 1)³ → 3(x² + 1)²",
                    False,
                    "falta multiplicar por la derivada de la interna, 2x.",
                ),
                _b(
                    "(3x + 2)⁴ → 4(3x + 2)³·3",
                    True,
                    "la derivada de la interna 3x + 2 es 3.",
                ),
                _b(
                    "(3x + 2)⁴ → 4(3x)³",
                    False,
                    (
                        "cambia la función interna 3x + 2 por 3x y omite multiplicar "
                        "por 3."
                    ),
                ),
            ],
            [
                _b(
                    "(5x − 1)² → 2(5x − 1)·5",
                    True,
                    "la derivada de la interna 5x − 1 es 5.",
                ),
                _b(
                    "(5x − 1)² → 2(5x − 1)",
                    False,
                    "falta multiplicar por la derivada de la interna, 5.",
                ),
                _b(
                    "(x³ + x)² → 2(x³ + x)(3x² + 1)",
                    True,
                    "la derivada de la interna x³ + x es 3x² + 1.",
                ),
                _b(
                    "(x³ + x)² → 2(3x² + 1)",
                    False,
                    "se perdió la función interna x³ + x en el primer factor.",
                ),
            ],
            [
                _b("(2x)⁵ → 5(2x)⁴·2", True, "la derivada de la interna 2x es 2."),
                _b(
                    "(2x)⁵ → 5(2x)⁴",
                    False,
                    "falta multiplicar por la derivada de la interna, 2.",
                ),
                _b(
                    "(x² − 4)³ → 3(x² − 4)²·2x",
                    True,
                    "la derivada de la interna x² − 4 es 2x.",
                ),
                _b(
                    "(x² − 4)³ → 3(x² − 4)²·x",
                    False,
                    "la derivada de x² − 4 es 2x, no x.",
                ),
            ],
        ],
    },
    "elimina-posibles-raices-racionales": {
        "titulo": "Elimina las posibles raíces racionales",
        "bitcoins": 30,
        "consigna": "Dispara a las posibles raíces racionales",
        "contexto": "P(x) = 2x³ − x² + 3x − 3 · p divide a 3 y q divide a 2.",
        "tandas": [
            [
                _b(
                    "3",
                    True,
                    "p = 3 divide al término independiente y q = 1 divide a 2.",
                ),
                _b("2", False, "2 no divide al término independiente, 3."),
                _b(
                    "1/2",
                    True,
                    "p = 1 divide a 3 y q = 2 divide al coeficiente principal, 2.",
                ),
                _b("1/3", False, "q = 3 no divide al coeficiente principal, 2."),
            ],
            [
                _b("3/2", True, "p = 3 divide a 3 y q = 2 divide a 2."),
                _b("5", False, "5 no divide al término independiente, 3."),
                _b(
                    "−1",
                    True,
                    "p = 1 divide a 3 y q = 1 divide a 2; el signo se prueba como ±.",
                ),
                _b("3/4", False, "q = 4 no divide al coeficiente principal, 2."),
            ],
            [
                _b("−3/2", True, "es ±3/2: p = 3 divide a 3 y q = 2 divide a 2."),
                _b("2/3", False, "p = 2 no divide al término independiente, 3."),
                _b("1", True, "p = 1 divide a 3 y q = 1 divide a 2."),
                _b("6", False, "6 no divide al término independiente, 3."),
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
