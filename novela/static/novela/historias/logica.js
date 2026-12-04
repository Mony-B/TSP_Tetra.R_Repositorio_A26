/* global monogatari, guion, fondo, terminarNovela */
// Repaso breve de los cuatro módulos del temario integrado.
// La historia no depende del orden en que se visiten los edificios.
monogatari.script({
    Start: [
        fondo('logica_1'),
        ...guion([
            ['vanessa','normal','¡Hola, chicos! Pásenle. Pongan unas sillitas para que alcancen a ver todos.'],
            ['rubi','normal','¿Aquí está bien, profe?'],
            ['vanessa','normal','Sí, Rubí. Vamos a empezar. Un algoritmo es una secuencia finita y ordenada de pasos: recibe una entrada, la procesa y produce una salida.'],
            ['rafa','normal','¿Como saber si un número es par?'],
            ['vanessa','normal','Exacto. Dividimos el número entre 2: si el residuo es cero, es par; si no, es impar.']
        ]),
        'jump Conjuntos'
    ],
    Conjuntos: [
        fondo('laboratorio'),
        'centered 1 · Conjuntos y representación',
        ...guion([
            ['vanessa','normal','Un conjunto agrupa elementos sin importar el orden ni contar repetidos. A = {2, 4, 6} tiene cardinalidad 3: es una representación por extensión.'],
            ['rey','duda','¿Y por comprensión?'],
            ['vanessa','normal','Describimos una propiedad: A = {x ∈ ℕ : x es par y 2 ≤ x ≤ 6}. Ambas formas representan lo mismo.'],
            ['vanessa','normal','Tipos: vacío ∅, unitario {5}, binario {2, 7}, finito {1, 2, 3}, infinito ℕ y universal U, que contiene todos los elementos del contexto.'],
            ['rubi','normal','Entonces {0} no es vacío, tiene un elemento.'],
            ['vanessa','normal','Así es. Consideremos U = {1, 2, 3, 4, 5, 6}, A = {1, 2, 3} y B = {3, 4, 5}.']
        ]),
        'jump Operaciones'
    ],
    Operaciones: [
        'centered 2 · Relaciones y operaciones',
        ...guion([
            ['vanessa','normal','Pertenencia: 3 ∈ A y 6 ∉ A. Inclusión: {1, 2} ⊆ A, pero B ⊈ A. Dos conjuntos son iguales si tienen los mismos elementos.'],
            ['rey','duda','¿Y cómo operamos con ellos?'],
            ['vanessa','normal','Unión A ∪ B = {1, 2, 3, 4, 5}; intersección A ∩ B = {3}. La unión reúne todos; la intersección, solo los comunes.'],
            ['vanessa','normal','Diferencia A ∖ B = {1, 2}; diferencia simétrica A △ B = {1, 2, 4, 5}; complemento Aᶜ = {4, 5, 6}, lo que queda fuera de A en U.'],
            ['rubi','normal','En un diagrama de Venn son dos círculos dentro de U: 1 y 2 solo en A, 3 en el cruce, 4 y 5 solo en B, y 6 fuera.'],
            ['rafa','pensando','¿Y cuáles de esos equipos controla el Kernel?'],
            'Vanessa mira hacia la cámara.',
            ['vanessa','seria','Son datos de ejemplo, Rafa. No necesitamos usar información real de los alumnos.'],
            ['mony','burla','Ay, Rafa.']
        ]),
        'jump Proposiciones'
    ],
    Proposiciones: [
        'centered 3 · Lógica proposicional y tablas de verdad',
        ...guion([
            ['vanessa','normal','Una proposición es un enunciado verdadero o falso. Una simple no tiene conectores; una compuesta los utiliza. Por ejemplo, p: acceso habilitado; q: código válido.'],
            ['vanessa','normal','NOT ¬p invierte el valor; AND p ∧ q exige ambas verdaderas; OR p ∨ q exige al menos una verdadera. Son operaciones de puertas lógicas.'],
            ['rey','normal','¿Y el condicional?'],
            ['vanessa','normal','p → q es falso solo si p es verdadera y q falsa. El bicondicional p ↔ q es verdadero si ambas tienen el mismo valor.'],
            ['rubi','normal','Con dos proposiciones tenemos 2² = 4 filas: VV, VF, FV y FF.'],
            ['vanessa','normal','En ese orden: NOT p = F F V V; AND = V F F F; OR = V V V F; condicional = V F V V; bicondicional = V F F V.'],
            ['vanessa','normal','Un circuito NAND combina AND con NOT: ¬(p ∧ q). Da F V V V. Una tautología siempre es verdadera (p ∨ ¬p); una contradicción siempre falsa (p ∧ ¬p); una contingencia varía (p ∧ q).'],
            ['mony','pensando','¿Y si las condiciones del sistema están mal desde el principio?'],
            ['vanessa','seria','Puede ejecutar sus reglas correctamente y aun así tomar decisiones equivocadas. Por eso comprobamos los resultados.']
        ]),
        'jump Demostracion'
    ],
    Demostracion: [
        'centered 4 · Álgebra de proposiciones y demostración',
        ...guion([
            ['vanessa','normal','Simplificamos expresiones sin cambiar sus valores de verdad. De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q; ¬(p ∨ q) ≡ ¬p ∧ ¬q.'],
            ['vanessa','normal','Identidad: p ∧ V = p, p ∨ F = p. Dominación: p ∧ F = F, p ∨ V = V. Idempotencia: p ∧ p = p ∨ p = p. Doble negación: ¬¬p = p.'],
            ['rubi','normal','Conmutativa: cambiar el orden. Asociativa: cambiar la agrupación. Distributiva: p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r), y también al intercambiar AND y OR.'],
            ['vanessa','normal','Absorción: p ∨ (p ∧ q) ≡ p y p ∧ (p ∨ q) ≡ p. FND: OR de términos AND, como (p ∧ q) ∨ r. FNC: AND de cláusulas OR, como (p ∨ q) ∧ r.'],
            ['rey','duda','¿Y si no podemos comprobar todos los casos?'],
            ['vanessa','normal','Demostramos. Por contrapositiva, probamos ¬q → ¬p en lugar de p → q. Por reducción al absurdo, suponemos lo contrario y llegamos a una contradicción.'],
            ['vanessa','normal','Por inducción: caso base, hipótesis para k y demostración para k+1. Ejemplo: 1+…+n = n(n+1)/2. Para n=1 vale; al sumar k+1 a k(k+1)/2 obtenemos (k+1)(k+2)/2.'],
            ['rafa','pensando','¿Eso tiene que ver con la recursión?'],
            ['vanessa','normal','La recursión resuelve una instancia más pequeña del mismo problema hasta un caso base: 0! = 1, n! = n·(n−1)!. Depurar es localizar y corregir errores, incluso cuando el programa ejecuta pero calcula mal.'],
            ['vanessa','normal','La complejidad mide cómo crecen los recursos con la entrada: acceso directo O(1), un recorrido O(n), dos recorridos anidados de n elementos O(n²). No basta con que algo funcione una vez.'],
            ['mony','burla','Díselo a nuestros proyectos, profe.'],
            ['vanessa','normal','Bueno, chicos. Ahora sí, a ponerlo en práctica.']
        ]),
        'jump Final'
    ],
    Final: [
        fondo('logica_2'),
        ...guion([
            ['rafa','normal','Profe, ¿usted cree que sí podamos recuperar el edificio?'],
            ['vanessa','seria','Hace tiempo confiamos demasiado en un sistema. Esta vez quiero que comprueben las cosas por ustedes mismos.'],
            ['rubi','duda','¿A qué sistema se refiere, maestra?'],
            'El monitor del salón se enciende sin que nadie lo toque.',
            ['vanessa','normal','Bueno, chicos. Resuelvan sus retos y prepárense para el examen.'],
            ['rubi','normal','Gracias, profe. Vamos.']
        ]),
        terminarNovela()
    ]
});
