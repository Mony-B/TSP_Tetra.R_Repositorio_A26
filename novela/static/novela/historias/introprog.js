/* global monogatari, guion, fondo, terminarNovela */
// Charla narrativa; los retos amplían los conceptos del temario.
monogatari.script({
    Start: [
        fondo("introprog_1"),
        ...guion([
            ["sodel", "normal", "¡Qué tal, jóvenes! ¿Cómo andamos?"],
            ["mony", "normal", "Pues aquí, profe, buscando soluciones."],
            ["sodel", "normal", "¿Ya consiguieron quién les ayude?"],
            ["rubi", "normal", "Sí, profe. Pero necesitamos que nos eche una mano."],
            ["sodel", "normal", "Claro, muchachos. Antes de programar hay que definir el problema: un algoritmo tiene pasos finitos y precisos, entrada, proceso y salida. Se puede representar con pseudocódigo o diagramas de flujo."],
            ["rey", "normal", "¿Y ya después lo pasamos a código?"],
            ["sodel", "normal", "Así es. Hay varios paradigmas: el imperativo indica pasos, el declarativo describe el resultado y el funcional trabaja con funciones y datos inmutables."],
            ["sodel", "normal", "El reactivo responde a eventos; el orientado a objetos combina datos y comportamientos, y el lógico utiliza hechos y reglas."],
            ["rafa", "pensando", "Profe, ¿y cuál es el más fácil?"],
            ["sodel", "burla", "Jajaja, depende de lo que quiera hacer, joven. Un editor permite escribir código; un IDE integra herramientas; un compilador traduce programas y un intérprete ejecuta instrucciones."],
            ["mony", "burla", "Bueno, con que salga el Hola Mundo."],
            ["sodel", "normal", "print(\"Hola Mundo\"). Python se ejecuta mediante un intérprete. Respeten las palabras clave, la sintaxis y la indentación. Los comentarios comienzan con #."],
            ["rubi", "normal", "¿Y para guardar información?"],
            ["sodel", "normal", "Con variables, que en Python pueden cambiar de tipo. Tenemos int, float, str y bool: enteros, decimales, textos y valores lógicos. Las constantes suelen escribirse en mayúsculas."],
            ["rafa", "normal", "Entonces, si pido un número con input(), ¿ya puedo hacer operaciones?"],
            ["sodel", "normal", "Cuidado, joven. input() devuelve texto. Con int() o float() lo conviertes. Para asignar usamos =; para comparar, ==. Respeta la precedencia de los operadores aritméticos, relacionales y lógicos."],
            ["rey", "normal", "Y si queremos que el programa decida qué hacer, usamos un if."],
            ["sodel", "normal", "Correcto. Por ejemplo, if saldo > 0 permite una acción; else contempla la alternativa y elif permite evaluar otras condiciones."],
            ["rubi", "normal", "¿Y para revisar muchos datos?"],
            ["sodel", "normal", "while repite mientras una condición sea verdadera; for recorre elementos o rangos, como range(3): 0, 1, 2. Un contador cuenta repeticiones y un acumulador suma resultados."],
            ["mony", "burla", "Nomás que no se les olvide terminar el while."],
            ["rafa", "molesto", "Bueno, tampoco me exhibas."],
            ["sodel", "burla", "Jajaja. Una lista guarda varios elementos: equipos = [10, 20, 30]. equipos[0] vale 10. Podemos recorrerla con for o cambiar sus elementos."],
            ["rey", "duda", "¿Y para no escribir el mismo código varias veces?"],
            ["sodel", "normal", "Con def creamos subrutinas. Definimos parámetros y enviamos argumentos al invocarlas. Una función devuelve un resultado con return; un procedimiento realiza una tarea y retorna None si no hay return explícito."],
            ["sodel", "normal", "Por ejemplo, def doble(n): return n*2. doble(4) devuelve 8. n es local a esa función, no está disponible fuera de ella."],
            ["rubi", "normal", "¿Y si queremos representar cada computadora como objeto?"],
            ["sodel", "normal", "Una clase es un molde; cada computadora es una instancia. Sus atributos son sus datos, los métodos sus acciones y __init__ inicializa su estado. Sustantivos sugieren clases o atributos; verbos, métodos."],
            ["sodel", "normal", "La encapsulación controla el acceso a los datos; la herencia reutiliza y especializa; el polimorfismo permite responder de forma distinta a un mismo método; la composición integra objetos dentro de otros."],
            ["rafa", "pensando", "Profe, ¿todo lo que está pasando aquí también se programó?"],
            {"efecto": "registro"},
            ["sodel", "seria", "Los sistemas no aparecen de la nada, joven. Alguien los diseña, alguien los prueba y alguien tiene que responder cuando algo sale mal."],
            ["mony", "normal", "¿Y sí los probaron?"],
            ["sodel", "normal", "Bueno, muchachos. Por eso quiero que entiendan su código y lo prueben. No confíen ciegamente en lo que genere una IA."],
            ["rubi", "normal", "Entendido, profe."],
            ["sodel", "normal", "Échenle ganas con los ejercicios. Aquí los esperamos."]
        ]),
        terminarNovela()
    ]
});
