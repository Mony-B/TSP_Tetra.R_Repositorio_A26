/* global monogatari, NOVELA */
// Capa de lectura y aprendizaje; no usa API, no cambia el avance académico.
(() => {
    const anterior = window.guion;
    const profesores = {logica:'vanessa', introprog:'sodel', linux:'carlos', calculo:'aldonso', algebra:'zepeda'};
    const slug = NOVELA.slug;
    // Sustituye intervenciones existentes: no agrega clics ni revela la identidad del Kernel.
    const etica = {
        logica: [ [/Hace tiempo confiamos demasiado|Lo importante es comprobar/, 'Hace tiempo confiamos demasiado en un sistema. Aunque haya prisa, prueben sus reglas antes de aplicarlas: un error puede afectar a otras personas.'] ],
        introprog: [ [/Alguien diseña, alguien prueba|Los sistemas no aparecen de la nada/, 'Muchachos, escriban código claro, documentado y fácil de mantener. Los atajos generan deuda técnica. Si hay un error, repórtenlo y corríjanlo; no culpen al usuario.'], [/Entendido, profe\./, 'Entonces, si usamos IA, hay que revisar el código y reconocer su ayuda, no entregar como nuestro lo que no entendemos.'], [/Échenle ganas con los ejercicios/, 'Así es. La IA puede inventar datos o generar código inseguro. Úsenla para aprender y auditen lo que produce. Échenle ganas, jóvenes.'] ],
        linux: [ [/Hay registros alterados|Sé que hay registros que ya no están/, 'Hay registros alterados. No cambien ni divulguen datos ajenos: pidan autorización, recojan solo lo necesario y protejan los archivos. Ser administrador no da derecho a abusar.'], [/Va, profe\. Gracias\.|Va, profe\. Ya entendí\./, 'Va, profe. Si encontramos un fallo de seguridad, lo reportamos sin exponer los datos de nadie.'] ],
        calculo: [ [/Que un sistema pueda calcular|Una cosa, muchachos\. Que un sistema/, 'Que una IA pueda predecir algo no le da derecho a decidirlo todo. Revisen sus cálculos y consideren a las personas antes de actuar; la responsabilidad sigue siendo humana.'] ],
        algebra: [ [/Hace tiempo empezamos a representar/, 'Hace tiempo empezamos a representar a las personas con datos. Si los datos tienen sesgos, las decisiones de una IA también pueden ser injustas.'], [/Entiendo, profe\.|¿Y qué salió mal\?/, '¿Entonces debemos comprobar los datos y registrar las decisiones?'], [/Vamos con calma\. Revisen|Bueno, vamos con calma/, 'Sí, muchachos. Registren lo que hacen, expliquen sus decisiones y asuman las consecuencias. Vamos con calma; revisen los ejercicios.'] ]
    };
    const ejemplos = {
        venn: ['CONJUNTOS · VENN', '<svg viewBox="0 0 250 125" role="img" aria-label="A contiene 1, 2 y 3; B contiene 3, 4 y 5; 6 está fuera de ambos"><rect x="4" y="4" width="242" height="117" rx="6" fill="none" stroke="#64748b"/><circle cx="92" cy="63" r="42" fill="#39b6ed30" stroke="#59c7ff"/><circle cx="151" cy="63" r="42" fill="#cb87f02e" stroke="#d6a6ff"/><g fill="#eee" font-size="13" text-anchor="middle"><text x="76" y="16">A</text><text x="167" y="16">B</text><text x="74" y="58">1</text><text x="82" y="80">2</text><text x="121" y="68">3</text><text x="165" y="58">4</text><text x="160" y="80">5</text><text x="222" y="104">6</text></g></svg><small>A ∩ B = {3}</small>'],
        verdad: ['CONDICIONES LÓGICAS','<table><thead><tr><th>p</th><th>q</th><th>AND</th><th>OR</th><th>NAND</th><th>→</th><th>↔</th></tr></thead><tbody><tr><td>V</td><td>V</td><td>V</td><td>V</td><td>F</td><td>V</td><td>V</td></tr><tr><td>V</td><td>F</td><td>F</td><td>V</td><td>V</td><td>F</td><td>F</td></tr><tr><td>F</td><td>V</td><td>F</td><td>V</td><td>V</td><td>V</td><td>F</td></tr><tr><td>F</td><td>F</td><td>F</td><td>F</td><td>V</td><td>V</td><td>V</td></tr></tbody></table>'],
        python: ['PYTHON · EJEMPLO', '<pre>n = int(input())\nif n % 2 == 0:\n    print("Par")\nelse:\n    print("Impar")</pre>'],
        ciclo: ['PYTHON · RECORRIDO', '<pre>equipos = [10, 20, 30]\nfor equipo in equipos:\n    print(equipo)</pre>'],
        terminal: ['LINUX · TERMINAL DE PRUEBA','<pre>$ pwd\n/home/alumno\n$ ls -l\n-rw-r--r--  nota.txt\n$ grep error campus.log</pre><small>Ejemplo con archivos autorizados.</small>'],
        permisos: ['PERMISOS DE ARCHIVOS','<pre>  rw-   r--   r--\n  dueño grupo otros</pre><small>r = leer · w = escribir · x = ejecutar</small>'],
        parabola: ['FUNCIÓN · y = 4 − x²','<svg viewBox="0 0 250 145" role="img" aria-label="Parábola con vértice en cero, cuatro y raíces menos dos y dos"><path d="M12 103H238 M125 8V135" stroke="#8290a0" fill="none"/><path d="M25 127 Q125 -111 225 127" fill="none" stroke="#59c7ff" stroke-width="2.5"/><g fill="#f5d38a"><circle cx="125" cy="8" r="3"/><circle cx="35.6" cy="103" r="3"/><circle cx="214.4" cy="103" r="3"/></g><g font-size="11" fill="#eee"><text x="132" y="19">(0,4)</text><text x="24" y="118">−2</text><text x="211" y="118">2</text></g></svg><small>Raíces: −2 y 2 · vértice: (0,4)</small>'],
        derivada: ['DERIVADA · f(x) = x²','<svg viewBox="0 0 250 125" role="img" aria-label="Curva y igual a x al cuadrado y tangente en uno, uno"><path d="M15 100H235 M125 10V115" stroke="#8290a0" fill="none"/><path d="M75 18.367 Q125 181.633 175 18.367" stroke="#59c7ff" stroke-width="2.5" fill="none"/><path d="M134.2 119L184.1 5" stroke="#f5d38a" stroke-width="2"/><circle cx="160" cy="60" r="4" fill="#f5d38a"/></svg><small>f′(1) = 2: pendiente de la tangente</small>'],
        matriz: ['MATRICES · IDENTIDAD','<pre>    0  1  2\n0 [ 1  0  0 ]\n1 [ 0  1  0 ]\n2 [ 0  0  1 ]</pre><small>I₃ · índices desde 0 · A·I = A</small>'],
        polinomio: ['TEOREMA DEL FACTOR','<pre>P(x) = x² − 4\nP(2) = 0\nP(x) = (x − 2)(x + 2)</pre><small>Residuo cero → factor</small>']
    };
    const reglas = {
        logica: [[/Venn|diferencia simétrica|Supongamos U =|Consideremos U =|Digamos que U =/, 'venn'], [/cuatro filas|cuatro combinaciones|AND da|NOT p da|condicional.*bicondicional/i,'verdad']],
        introprog: [[/input\(\)|if, elif|if saldo|if evalúa/,'python'], [/while repite|lista guarda|Una lista guarda/,'ciclo']],
        linux: [[/ls lista|ls.*detalles|grep busca|tubería/,'terminal'], [/ls -l muestra|permisos.*r, w, x/,'permisos']],
        calculo: [[/parábola tiene|parábola también|raíces.*vértice/,'parabola'], [/derivada mide|derivada nos dice|pendiente de la tangente|pendiente de la recta tangente/,'derivada']],
        algebra: [[/residuo es P\(a\)|teorema del residuo/i,'polinomio'], [/filas y columnas|Identidad:|matriz inversa|la inversa multiplicada/,'matriz']]
    };
    let total = 0, numero = 0;
    function limpiar() { document.getElementById('recode-apoyo')?.remove(); }
    function actualizar(n, visual) {
        let barra = document.getElementById('recode-lectura');
        if (!barra) {
            barra = document.createElement('div'); barra.id='recode-lectura';
            barra.innerHTML='<div class="recode-lectura-linea"><i></i></div><span></span>';
            document.body.appendChild(barra);
        }
        const porcentaje = total ? Math.round(n/total*100) : 0;
        barra.querySelector('i').style.width=porcentaje+'%';
        barra.querySelector('span').textContent=`Diálogo ${n} / ${total}`;
        limpiar();
        if (visual && ejemplos[visual]) {
            const panel=document.createElement('aside'); panel.id='recode-apoyo';
            panel.innerHTML='<div class="recode-apoyo-titulo">'+ejemplos[visual][0]+'</div>'+ejemplos[visual][1];
            document.body.appendChild(panel);
        }
    }
    window.guion = function(filas) {
        const ajustadas=filas.map(f=>{
            if (!Array.isArray(f)) return f;
            let [id,sprite,dialogo]=f;
            // El segundo diálogo ético de Sodel y los de Rey/Rafa se asignan al interlocutor original.
            for (const [regex,reemplazo] of etica[slug]||[]) {
                if (regex.test(dialogo)) { dialogo=reemplazo; break; }
            }
            return [id,sprite,dialogo];
        });
        const comandos=anterior(ajustadas);
        const salida=[];
        for (const comando of comandos) {
            if (typeof comando==='string' && /^(rafa|rubi|rey|mony|vanessa|sodel|carlos|aldonso|zepeda) /.test(comando)) {
                const n=++numero; total=numero;
                const visual=(reglas[slug]||[]).find(([regex])=>regex.test(comando))?.[1];
                salida.push({Function:{Apply:function(){actualizar(n,visual);return true;},Revert:limpiar}});
            }
            salida.push(comando);
        }
        return salida;
    };
})();
