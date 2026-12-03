// Eliminar los blancos correctos (CU-14)
// El movimiento de los blancos es solo del navegador; cada disparo se manda
// al servidor, que decide si el blanco cumple la consigna, lleva la cuenta
// de aciertos y errores y registra el reto al terminar la última tanda.
(function (ReCode) {
  'use strict';

  const datos = ReCode.reto.datos;
  const area = document.getElementById('area-tiro');
  const efectos = document.getElementById('efectos');
  const aviso = document.getElementById('aviso-tanda');
  const avisoTexto = document.getElementById('aviso-texto');
  const btnIniciar = document.getElementById('btn-iniciar-tanda');
  const retro = document.getElementById('retroalimentacion');
  const dialogoSalir = document.getElementById('dialogo-salir');
  const dialogoExito = document.getElementById('dialogo-exito');
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

  const VELOCIDAD_BASE = 0.1; // vueltas del área de tiro por segundo
  const ESCALA_SIN_MOVIMIENTO = 0.35;

  let tanda = 0;
  let aciertos = 0;
  let errores = 0;
  let activo = false;
  let terminado = false;
  let blancos = [];
  let marco = 0;
  let ultimo = 0;

  // --- Marcador y mensajes ---------------------------------------------------------

  function pintarMarcador() {
    document.getElementById('marcador-tanda').textContent =
      'Tanda ' + (tanda + 1) + ' / ' + datos.total_tandas;
    document.getElementById('marcador-puntos').textContent =
      'Aciertos ' + aciertos + ' · Errores ' + errores;
  }

  function mostrarRetro(texto, clase) {
    retro.textContent = texto;
    retro.className = 'blancos-retro' + (clase ? ' ' + clase : '');
  }

  function mostrarAviso(texto, textoBoton, alIniciar) {
    avisoTexto.textContent = texto;
    btnIniciar.textContent = textoBoton;
    btnIniciar.onclick = alIniciar;
    aviso.classList.add('visible');
    btnIniciar.focus();
  }

  // --- Efectos de disparo (rayo + impacto) -----------------------------------------

  function dispararEfecto(clientX, clientY, tipo) {
    const caja = efectos.getBoundingClientRect();
    const x = clientX - caja.left;
    const y = clientY - caja.top;
    const origenX = caja.width / 2;
    const origenY = caja.height;
    const rayo = document.createElement('div');
    const impacto = document.createElement('div');
    rayo.className = 'rayo efecto-' + tipo;
    impacto.className = 'impacto efecto-' + tipo;
    rayo.style.left = origenX + 'px';
    rayo.style.top = origenY + 'px';
    rayo.style.width = Math.hypot(x - origenX, y - origenY) + 'px';
    rayo.style.transform = 'rotate(' + Math.atan2(y - origenY, x - origenX) + 'rad)';
    impacto.style.left = x + 'px';
    impacto.style.top = y + 'px';
    efectos.append(rayo, impacto);
    setTimeout(() => {
      rayo.remove();
      impacto.remove();
    }, 330);
  }

  // --- Blancos en movimiento (R101, R103, R104) ------------------------------------

  function limpiar() {
    cancelAnimationFrame(marco);
    activo = false;
    blancos.forEach((b) => b.el.remove());
    blancos = [];
  }

  function crearBlancos() {
    blancos = datos.tandas[tanda].map((info, carril) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'blanco';
      el.textContent = info.valor;
      area.append(el);
      const blanco = {
        el: el,
        id: info.id,
        carril: carril,
        direccion: (tanda + carril) % 2 ? -1 : 1,
        avance: -carril * 0.18, // salen escalonados
        velocidad: VELOCIDAD_BASE + carril * 0.015,
        enVuelo: false,
        listo: false,
      };
      el.addEventListener('click', (evento) => disparar(blanco, evento));
      return blanco;
    });
  }

  function mover(tiempo) {
    const dt = Math.min(0.05, (tiempo - ultimo) / 1000);
    ultimo = tiempo;
    // El reloj de los blancos se detiene mientras está abierta la
    // confirmación de salida (R107: se reanuda donde quedó).
    if (activo && !dialogoSalir.open) {
      const escala = reducirMovimiento.matches ? ESCALA_SIN_MOVIMIENTO : 1;
      blancos.forEach((b) => {
        if (b.listo) return;
        b.avance += dt * b.velocidad * escala;
        // Salió del área sin ser alcanzado: reaparece por el extremo por
        // donde inició, sin aviso ni cambio en los contadores (R104).
        if (b.avance >= 1) b.avance = 0;
        if (b.avance < 0) {
          b.el.style.visibility = 'hidden';
          return;
        }
        b.el.style.visibility = 'visible';
        const recorrido = b.direccion > 0 ? b.avance : 1 - b.avance;
        const ancho = Math.max(0, area.clientWidth - b.el.offsetWidth - 8);
        const y = area.clientHeight * (0.14 + b.carril * 0.2) - b.el.offsetHeight / 2;
        b.el.style.transform =
          'translate(' + (4 + recorrido * ancho) + 'px,' + y + 'px)';
      });
    }
    marco = requestAnimationFrame(mover);
  }

  function iniciarTanda() {
    aviso.classList.remove('visible');
    mostrarRetro('');
    pintarMarcador();
    crearBlancos();
    activo = true;
    ultimo = performance.now();
    marco = requestAnimationFrame(mover);
  }

  // --- Disparo (R102, R103) --------------------------------------------------------

  async function disparar(blanco, evento) {
    if (!activo || blanco.listo || blanco.enVuelo || dialogoSalir.open) return;
    const caja = blanco.el.getBoundingClientRect();
    // Con teclado (detail = 0) el efecto sale del centro del blanco.
    const x = evento.detail ? evento.clientX : caja.left + caja.width / 2;
    const y = evento.detail ? evento.clientY : caja.top + caja.height / 2;
    blanco.enVuelo = true;
    let r;
    try {
      r = await ReCode.postJSON(ReCode.reto.revisarUrl, {
        tanda: tanda,
        blanco: blanco.id,
      });
    } catch (error) {
      blanco.enVuelo = false;
      mostrarRetro(error.message, 'error');
      return;
    }
    blanco.enVuelo = false;
    dispararEfecto(x, y, r.correcto ? 'acierto' : 'error');
    aciertos = r.aciertos;
    errores = r.errores;
    pintarMarcador();

    if (r.correcto) {
      blanco.listo = true;
      blanco.el.remove();
      mostrarRetro('Acierto · ' + r.valor + ' ' + r.explicacion, 'acierto');
    } else {
      // Reaparece de inmediato por el extremo donde inició (FA-1).
      blanco.avance = 0;
      mostrarRetro(
        'Error · ' + r.valor + ' ' + r.explicacion + ' El blanco vuelve a aparecer.',
        'error',
      );
    }

    if (r.completado) {
      terminarReto(r);
    } else if (r.tanda_terminada) {
      terminarTanda();
    }
  }

  // --- Fin de tanda y del reto (R105, R106) ----------------------------------------

  function terminarTanda() {
    limpiar();
    tanda += 1;
    mostrarAviso(
      'Tanda terminada. La siguiente usa la misma consigna.',
      'Iniciar siguiente tanda',
      iniciarTanda,
    );
  }

  function terminarReto(r) {
    terminado = true;
    limpiar();
    const saldo = document.getElementById('bitcoins-alumno');
    if (saldo && r.bitcoins_total !== undefined) saldo.textContent = r.bitcoins_total;
    document.getElementById('exito-mensaje').textContent = '¡Reto completado!';
    document.getElementById('exito-resumen').textContent =
      'Resumen: ' + r.aciertos + ' aciertos y ' + r.errores + ' errores.';
    document.getElementById('exito-premio').textContent = r.ya_otorgado
      ? 'Ya habías completado este reto: la recompensa se otorgó antes y no se suman bitcoins.'
      : 'Primera vez que lo completas: ganaste ₿ ' + r.bitcoins_otorgados + '.';
    ReCode.dialogos.abrir(dialogoExito);
  }

  // --- Disparo al vacío y arranque -------------------------------------------------

  area.addEventListener('click', (evento) => {
    if (activo && evento.target === area) {
      dispararEfecto(evento.clientX, evento.clientY, 'vacio');
    }
  });

  // Salir / Rendirse: confirmación y redirección a la selección de retos (R107).
  ReCode.dialogos.inicializarSalir({
    hayProgreso: () => aciertos > 0 || errores > 0 || activo,
    puedeSalir: () => !terminado,
  });

  pintarMarcador();
  mostrarAviso(
    'Dispara (clic o toque) a los blancos que cumplen la consigna. Los demás no la cumplen.',
    'Iniciar tanda',
    iniciarTanda,
  );
})(window.ReCode);
