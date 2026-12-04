/* global guion */
// Efectos narrativos compartidos; no alteran el progreso ni el motor.
(() => {
    const escenas = {
        vigilancia: { titulo: 'CÁMARA 03', estado: 'SEÑAL ACTIVA', cuerpo: '<div class="rec-reticula"></div><p>● REC &nbsp; / &nbsp; SEGUIMIENTO ACTIVO</p>', tipo: 'vigilancia' },
        interferencia: { titulo: 'CANAL DE COMUNICACIÓN', estado: 'SEÑAL INESTABLE', cuerpo: '<p>Sincronizando…</p><div class="rec-signal"><i></i><i></i><i></i><i></i><i></i></div>', tipo: 'interferencia' },
        alerta: { titulo: 'MONITOR DEL CAMPUS', estado: 'ACTIVIDAD NO PROGRAMADA', cuerpo: '<p>Conexión entrante…</p><p>Origen: no identificado</p>', tipo: 'alerta' },
        registro: { titulo: 'REGISTRO DEL SISTEMA', estado: 'ACCESO RESTRINGIDO', cuerpo: '<pre>lectura: pendiente\nverificación: incompleta\n<span>registro protegido</span></pre>', tipo: 'alerta' },
        terminal: { titulo: 'TERMINAL', estado: 'ACCESS DENIED', cuerpo: '<pre>$ cat campus.log\n<span>Permission denied</span>\n$ <b class="rec-cursor">▌</b></pre>', tipo: 'alerta' },
        grafica: { titulo: 'MONITOR DE FUNCIONES', estado: 'DATOS INESTABLES', cuerpo: '<svg viewBox="0 0 240 110" aria-hidden="true"><path class="rec-eje" d="M10 55H230 M120 5V105"/><path class="rec-curva rec-antes" d="M30 12 Q120 160 210 12"/><path class="rec-curva rec-despues" d="M30 90 Q120 -50 210 90"/></svg>', tipo: 'datos' },
        matriz: { titulo: 'REGISTRO MATRICIAL', estado: 'VALORES MODIFICADOS', cuerpo: '<div class="rec-matriz"><pre class="rec-antes">1  0  2\n0  1  4\n3  2  1</pre><pre class="rec-despues">1  0  2\n0  9  4\n3  2  0</pre></div>', tipo: 'datos' }
    };
    let temporizador;
    function quitar() {
        clearTimeout(temporizador);
        document.getElementById('recode-efecto')?.remove();
    }
    window.efectoNovela = (nombre) => ({
        Function: {
            Apply: async function () {
                const datos = escenas[nombre];
                if (!datos) return true;
                quitar();
                const overlay = document.createElement('div');
                overlay.id = 'recode-efecto';
                overlay.className = 'rec-efecto rec-' + datos.tipo;
                overlay.setAttribute('role', 'status');
                overlay.innerHTML = '<div class="rec-panel"><div class="rec-panel-top">' + datos.titulo + '</div><strong>' + datos.estado + '</strong>' + datos.cuerpo + '</div>';
                document.body.appendChild(overlay);
                temporizador = setTimeout(quitar, 2800);
                // Deja que el cambio visual ocurra antes de continuar la charla.
                await new Promise(resolve => setTimeout(resolve, 950));
                return true;
            },
            Revert: quitar
        }
    });
    // Conserva guion() y permite insertar efectos sin modificar config.js.
    // También sustituye las acotaciones ya existentes del prólogo y de Vanessa.
    const anterior = window.guion;
    const acotaciones = {
        'Una cámara gira lentamente hacia el patio. Durante unos segundos, nadie habla.': 'vigilancia',
        'Las luces del patio parpadean. La cámara deja de moverse.': 'interferencia',
        'Vanessa mira hacia la puerta antes de responder.': 'vigilancia',
        'El monitor se enciende sin que nadie lo toque.': 'alerta'
    };
    window.guion = function (filas) {
        const resultado = [];
        let segmento = [];
        function cerrar() {
            if (segmento.length) resultado.push(...anterior(segmento));
            segmento = [];
        }
        for (const fila of filas) {
            const nombre = typeof fila === 'string' ? acotaciones[fila] : (!Array.isArray(fila) && fila?.efecto);
            if (nombre) {
                cerrar();
                resultado.push(window.efectoNovela(nombre));
            } else segmento.push(fila);
        }
        cerrar();
        return resultado;
    };
})();
