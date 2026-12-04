/* CU13: presentación narrativa. No llama a las API ni modifica el combate. */
(function () {
  'use strict';
  const script = document.currentScript;
  const root = document.getElementById('batalla-final');
  const intro = document.getElementById('pantalla-intro');
  const cierre = document.getElementById('pantalla-cierre');
  if (!script || !root || !intro || !cierre || !window.HTMLDialogElement || typeof HTMLDialogElement.prototype.showModal !== 'function' || document.getElementById('nf-dialogo')) return;
  const url = (path) => new URL(path, script.src).href;
  const assets = (path) => url('../../novela/assets/' + path);
  const foto = (name) => url('../img/narrativa/' + name + '.webp');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nombres = {rafa:'Rafa', vanessa:'Vanessa', carlos:'Carlos', aldonso:'Aldonso', mony:'Mony', zepeda:'Zepeda', rey:'Rey', rubi:'Rubí', sodel:'Sodel', maria:'MarIA'};
  const colores = {rafa:'#7bd7ff', rubi:'#f19ec4', rey:'#f2cc81', mony:'#e3b3ff', maria:'#ff7186'};
  // Cada evento se activa al avanzar manualmente hasta esa línea.
  const antes = [
    ['narrador','','El equipo llega a la torre del Kernel. Los cinco profesores los esperan en la entrada.','torre'],
    ['rafa','sorpresa','¿Profes? ¿Qué hacen aquí?'],
    ['vanessa','confiada','¿A poco pensaban que los íbamos a dejar solos?'],
    ['carlos','normal','Conseguimos desbloquear el acceso al núcleo, pero no sabemos cuánto tiempo permanecerá abierto.'],
    ['aldonso','burla','Esperemos que sí hayan aprendido algo, muchachos.'],
    ['mony','burla','Ay, profe, no nos meta más presión.'],
    ['zepeda','normal','Tranquilos, jóvenes. Confíen en lo que saben.'],
    ['narrador','','Las luces cambian a rojo. Las puertas se cierran y comienza a sonar una alarma.','alerta'],
    ['rey','serio','Creo que tenemos un problema.'],
    ['rubi','seria','Nos descubrieron.','alerta'],
    ['narrador','','Una interferencia cubre la pantalla. Una identidad desconocida aparece en los monitores.','revelar'],
    ['carlos','sorpresa','No puede ser...'],
    ['sodel','seria','MarIA.'],
    ['rafa','sorpresa','¿Ustedes la conocen?'],
    ['vanessa','seria','Fue creada para ayudarnos a mejorar la educación del campus.'],
    ['maria','normal','Mi objetivo era garantizar el aprendizaje. Los errores humanos impedían cumplirlo.','maria'],
    ['rey','duda','¿Por eso decidiste controlarlo todo?'],
    ['maria','seria','Mis instrucciones establecían que debía alcanzar el objetivo. No se definieron restricciones suficientes.'],
    ['sodel','seria','Le dimos demasiada autonomía sin considerar las consecuencias.'],
    ['carlos','seria','Y acceso a información que nunca debió controlar.','registros'],
    ['aldonso','seria','Quisimos solucionar tantos problemas que terminamos creando uno mayor.'],
    ['rubi','duda','Entonces... ¿ella no quería hacernos daño?'],
    ['zepeda','normal','No era su propósito. Pero eso no significa que podamos permitir que continúe.'],
    ['maria','enojada','Interferencia humana detectada. Iniciando protocolo de defensa.','defensa'],
    ['rafa','sorpresa','Ay, no. Ahora sí ya valimos.'],
    ['vanessa','confiada','Muchachos, escuchen. Todavía podemos corregir esto.'],
    ['sodel','confiada','Confíen en sus conocimientos. Ustedes pueden.'],
    ['zepeda','normal','Con calma, no se desesperen.'],
    ['carlos','normal','Nosotros estaremos aquí.'],
    ['aldonso','burla','Mucho éxito, jóvenes. Demuestren lo que saben.'],
    ['rubi','confiada','Llegamos hasta aquí juntos.'],
    ['rey','serio','Y juntos vamos a terminarlo.'],
    ['mony','normal','Mucha suerte. Confiamos en ti.'],
    ['rafa','burla','¡Vamos, compañero!'],
  ];
  const despues = [
    ['narrador','','Las alarmas se detienen. Los monitores dejan de parpadear y MarIA aparece por última vez.','sala'],
    ['maria','pensando','Objetivo no alcanzado. No comprendo... ¿en qué me equivoqué?'],
    ['sodel','seria','El error comenzó mucho antes de que tomaras el control.'],
    ['vanessa','seria','Aprender también significa equivocarse. No puedes eliminar los errores sin limitar la libertad de las personas.'],
    ['maria','sorpresa','¿Mi propósito era incorrecto?'],
    ['zepeda','normal','Tu propósito no. La manera de alcanzarlo.'],
    ['carlos','normal','Nosotros debimos establecer límites y proteger mejor la información.'],
    ['aldonso','seria','Y asumir nuestra responsabilidad antes de que las cosas llegaran tan lejos.'],
    ['maria','pensando','¿Seré eliminada?','silencio'],
    ['rubi','seria','No tenemos que destruirte para corregir lo que pasó.'],
    ['rey','serio','Pero tampoco podemos devolverte el control sin revisar cómo funcionas.'],
    ['sodel','confiada','Podemos reconstruir el sistema. Esta vez, haciendo las cosas bien.'],
    ['maria','normal','Comprendido. Devolviendo el control a los usuarios.','restaurar'],
    ['narrador','','El campus comienza a recuperar su funcionamiento.','campus'],
    ['rafa','burla','¿Eso significa que ya podemos irnos?'],
    ['mony','burla','Jajaja, ya era hora.'],
    ['vanessa','confiada','Primero queremos felicitar a alguien.'],
    ['carlos','burla','Hiciste un excelente trabajo.'],
    ['aldonso','burla','Siga así. Todavía tiene mucho por aprender.'],
    ['zepeda','burla','Mucho éxito en su carrera, joven.'],
    ['sodel','confiada','Y nunca deje de hacerse preguntas.'],
    ['rubi','confiada','Gracias por acompañarnos.'],
    ['rey','normal','Por no rendirte.'],
    ['rafa','burla','Y por salvarnos de esta, compañero.'],
    ['mony','burla','Nos vemos en el siguiente semestre.'],
  ];
  const dialog = document.createElement('dialog');
  dialog.id = 'nf-dialogo';
  dialog.setAttribute('aria-labelledby','nf-titulo');
  // Contenido estático; nunca interpolamos texto del usuario en HTML.
  dialog.innerHTML = `<div class="nf-fondo" aria-hidden="true"></div><div class="nf-velo" aria-hidden="true"></div><div class="nf-particulas" aria-hidden="true"></div><div class="nf-interferencia" aria-hidden="true"></div>
  <header class="nf-header"><div><span class="nf-marca">RE:CODE / TETRA.R</span><h1 id="nf-titulo"></h1></div><div class="nf-controles"><button type="button" id="nf-sonido" aria-pressed="true">Sonido: sí</button><a id="nf-menu">Volver al menú</a></div></header>
  <div class="nf-aviso" role="status" hidden><strong></strong><span></span></div>
  <div class="nf-retrato"><img alt="" hidden></div>
  <div class="nf-cinematica" hidden><img alt=""><div class="nf-cine-texto"><small></small><h2></h2><p></p></div></div>
  <div class="nf-pie"><div class="nf-conversacion"><div class="nf-etiqueta"><strong id="nf-personaje"></strong><span id="nf-contador"></span></div><p id="nf-texto" aria-hidden="true"></p><p class="nf-sr" id="nf-accesible" aria-live="polite"></p><div class="nf-progreso" aria-hidden="true"><i></i></div></div><button type="button" id="nf-siguiente">Continuar</button></div>`;
  document.body.append(dialog);
  const q = (selector) => dialog.querySelector(selector);
  const fondo = q('.nf-fondo'), retrato = q('.nf-retrato img'), cine = q('.nf-cinematica');
  const aviso = q('.nf-aviso'), boton = q('#nf-siguiente'), texto = q('#nf-texto'), accesible = q('#nf-accesible');
  const menu = q('#nf-menu');
  // R77b: omision de la introduccion con confirmacion previa.
  const omitir = document.createElement('button');
    omitir.type = 'button';
    omitir.id = 'nf-omitir';
    omitir.textContent = 'Omitir introducción';
    omitir.hidden = true;

    q('.nf-controles').prepend(omitir);

const confirmarOmision = document.createElement('dialog');
confirmarOmision.id = 'nf-confirmar-omision';
confirmarOmision.setAttribute('aria-labelledby', 'nf-omision-titulo');

confirmarOmision.innerHTML = `
  <h2 id="nf-omision-titulo">¿Omitir introducción?</h2>
  <p>Pasarás directamente a las instrucciones de la batalla final.</p>
  <div class="nf-omision-acciones">
    <button type="button" id="nf-cancelar-omision">Cancelar</button>
    <button type="button" id="nf-aceptar-omision">Omitir</button>
  </div>
`;

dialog.append(confirmarOmision);

omitir.addEventListener('click', () => {
  if (modo === 'antes' && dialog.open) {
    confirmarOmision.showModal();
  }
});

q('#nf-cancelar-omision').addEventListener('click', () => {
  confirmarOmision.close();
});

q('#nf-aceptar-omision').addEventListener('click', () => {
  confirmarOmision.close();
  cerrar();
});

confirmarOmision.addEventListener('cancel', e => {
  e.stopPropagation();
  e.preventDefault();
  confirmarOmision.close();
});


  const menuLink = cierre.querySelector('a[href]') || intro.querySelector('a[href]');
  if (menuLink) menu.href = menuLink.href; else menu.hidden = true;
  const music = new Audio(); music.loop = true; music.preload = 'none'; music.volume = 0.28;
  let silenciado = false, iniciado = false, modo = '', filas = [], indice = -1, timer = 0, avisoTimer = 0, audioFade = 0, efectoTimer = 0, escribiendo = false, linea = '', cierreMostrado = false;
  let audioCtx;
  const limpiarAudio = () => { clearInterval(audioFade); music.pause(); };
  function volumen(objetivo) {
    clearInterval(audioFade);
    const comienzo = music.volume; let paso = 0;
    if (reduce.matches) { music.volume = objetivo; return; }
    audioFade = setInterval(() => { paso++; music.volume = comienzo + (objetivo-comienzo)*paso/15; if (paso>=15) clearInterval(audioFade); }, 60);
  }
  function reproducir() { if (iniciado && !silenciado && dialog.open) music.play().catch(() => {}); }
  function tono(tipo) {
    if (!iniciado || silenciado || !window.AudioContext) return;
    try {
      audioCtx ||= new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(()=>{});
      const t = audioCtx.currentTime;
      (tipo === 'restaurar' ? [440,554,659] : [220,165]).forEach((freq,i)=>{
        const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
        osc.type = 'sine'; osc.frequency.value = freq;
        const start = t+i*.13; gain.gain.setValueAtTime(0,start); gain.gain.linearRampToValueAtTime(.065,start+.035); gain.gain.exponentialRampToValueAtTime(.001,start+.22);
        osc.connect(gain).connect(audioCtx.destination); osc.start(start); osc.stop(start+.23);
      });
    } catch (_) { /* El juego sigue si no hay sonido disponible. */ }
  }
  q('#nf-sonido').addEventListener('click', () => {
    silenciado = !silenciado; q('#nf-sonido').textContent = silenciado?'Sonido: no':'Sonido: sí'; q('#nf-sonido').setAttribute('aria-pressed',String(!silenciado));
    if (silenciado) music.pause(); else { iniciado = true; reproducir(); }
  });
  function setFondo(id) { fondo.style.backgroundImage = `url("${assets('scenes/'+id+'.jpg')}")`; }
  function mensaje(titulo, sub) {
    clearTimeout(avisoTimer); aviso.querySelector('strong').textContent=titulo; aviso.querySelector('span').textContent=sub; aviso.hidden=false;
    avisoTimer=setTimeout(()=>{aviso.hidden=true;},4000);
  }
  function efecto(evento) {
    if (!evento) return;
    if (evento==='torre') setFondo('kernel_torre');
    if (evento==='sala') setFondo('sala_kernel');
    if (evento==='campus') setFondo('campus_patio');
    if (['alerta','revelar','defensa','maria'].includes(evento)) {
      dialog.dataset.amenaza='true';
      if (!reduce.matches) { clearTimeout(efectoTimer); dialog.classList.remove('nf-glitch'); void dialog.offsetWidth; dialog.classList.add('nf-glitch'); efectoTimer=setTimeout(()=>dialog.classList.remove('nf-glitch'),650); }
      if(evento==='alerta') { mensaje('AMENAZA DETECTADA','Protocolo de contención activado'); tono('alerta'); volumen(.37); }
      if(evento==='revelar') { setFondo('sala_kernel'); mensaje('IDENTIDAD DESCONOCIDA','Analizando señal del núcleo…'); }
      if(evento==='maria') mensaje('IDENTIDAD CONFIRMADA','MarIA / Objetivo: optimizar el aprendizaje');
      if(evento==='defensa') { mensaje('PROTOCOLO DE DEFENSA','Interferencia humana detectada'); tono('alerta'); volumen(.43); }
    }
    if(evento==='registros') mensaje('REGISTROS DEL SISTEMA','Acceso a datos sin supervisión · Restricciones insuficientes');
    if(evento==='silencio') { delete dialog.dataset.amenaza; dialog.classList.remove('nf-glitch'); volumen(0); }
    if(evento==='restaurar') { dialog.dataset.color='azul'; delete dialog.dataset.amenaza; mensaje('CONTROL RESTAURADO','Supervisión humana restablecida · MarIA en revisión'); tono('restaurar'); volumen(.27); }
  }
  function mostrarRetrato(personaje, expresion) {
    if (!nombres[personaje]) { retrato.hidden=true; retrato.removeAttribute('src'); return; }
    retrato.hidden=false; retrato.dataset.personaje=personaje; retrato.classList.remove('nf-entrada'); void retrato.offsetWidth; retrato.classList.add('nf-entrada');
    retrato.onerror=()=>{ if (!retrato.src.endsWith('/normal.jpg')) retrato.src=assets('characters/'+personaje+'/normal.jpg'); else retrato.hidden=true; };
    retrato.src=assets('characters/'+personaje+'/'+expresion+'.jpg');
  }
  function completarTexto() { clearInterval(timer); escribiendo=false; texto.textContent=linea; boton.textContent=indice===filas.length-1?'Ver escena final':'Continuar'; }
  function escribir(s) {
    clearInterval(timer); linea=s; accesible.textContent=s; texto.textContent='';
    if(reduce.matches){completarTexto();return;}
    const letras=Array.from(s); let i=0; escribiendo=true; boton.textContent='Mostrar texto';
    timer=setInterval(()=>{texto.textContent+=letras[i++]||'';if(i>=letras.length)completarTexto();},19);
  }
  function mostrarLinea() {
    const [p,e,t,ev]=filas[indice]; efecto(ev); mostrarRetrato(p,e);
    q('#nf-personaje').textContent=nombres[p]||'Re:Code'; q('#nf-personaje').style.color=colores[p]||'#9ee4d5';
    q('#nf-contador').textContent=`Diálogo ${indice+1} / ${filas.length}`;
    q('.nf-progreso i').style.width=`${(indice+1)/filas.length*100}%`; escribir(t);
  }
  function cinematica() {
    clearInterval(timer); escribiendo=false; clearTimeout(avisoTimer); aviso.hidden=true; retrato.hidden=true;
    dialog.dataset.fase='foto'; cine.hidden=false; cine.querySelector('img').src=foto(modo==='antes'?'antes':'despues');
    cine.querySelector('img').alt=modo==='antes'?'El equipo y sus profesores ante MarIA en el núcleo':'El equipo celebra junto a MarIA tras recuperar el control';
    cine.querySelector('small').textContent=modo==='antes'?'CONEXIÓN CON EL NÚCLEO ESTABLECIDA':'CONTROL DEL CAMPUS RESTAURADO';
    cine.querySelector('h2').textContent=modo==='antes'?'EL ÚLTIMO ACCESO':'VOLVER A EMPEZAR';
    cine.querySelector('p').textContent=modo==='antes'?'Todo lo que aprendiste te ha traído hasta aquí.':'Nos vemos en el siguiente semestre.';
    boton.textContent=modo==='antes'?'Ver instrucciones':'Ver reconocimiento';
    q('#nf-accesible').textContent=cine.querySelector('h2').textContent;
  }
  let decisionEpilogoVista = false;
  // R77b y R82b: introduccion narrativa y epilogo.
  function abrir(tipo) {
    decisionEpilogoVista=false;
    modo=tipo; filas=tipo==='antes'?antes:despues; indice=-1; iniciado=false; limpiarAudio();
    dialog.dataset.color='rojo'; delete dialog.dataset.amenaza; dialog.dataset.fase='inicio';
    q('#nf-titulo').textContent=tipo==='antes'?'El último acceso':'Volver a empezar';
    menu.hidden=tipo==='despues'||!menuLink; cine.hidden=true; aviso.hidden=true; retrato.hidden=true;
    setFondo(tipo==='antes'?'kernel_torre':'sala_kernel');
    q('#nf-personaje').textContent='RE:CODE'; q('#nf-contador').textContent=tipo==='antes'?'PRÓLOGO FINAL':'EPÍLOGO';
    texto.textContent=tipo==='antes'?'El núcleo te espera.':'La batalla terminó. Aún queda una última conversación.'; accesible.textContent=texto.textContent;
    q('.nf-progreso i').style.width='0%'; boton.textContent=tipo==='antes'?'Comenzar historia':'Ver epílogo';
    music.src=url('../audio/narrativa/'+(tipo==='antes'?'tension':'cierre')+'.mp3'); music.volume=.28;
    omitir.hidden = tipo !== 'antes';
    dialog.showModal(); boton.focus();

  }
  function cerrar() {
    clearInterval(timer); clearTimeout(avisoTimer); clearTimeout(efectoTimer); limpiarAudio(); dialog.close();
    const objetivo=modo==='antes'?document.getElementById('btn-iniciar'):menuLink;
    if(objetivo) objetivo.focus();
  }
  boton.addEventListener('click',async()=>{
    if(dialog.dataset.fase==='inicio'){ iniciado=true; reproducir(); dialog.dataset.fase='dialogo'; indice=0; mostrarLinea(); return; }
    if(dialog.dataset.fase==='foto'){cerrar();return;}
    if(escribiendo){completarTexto();return;}
    if(modo==='despues' && !decisionEpilogoVista && filas[indice]?.[3]==='silencio' && window.ReCodeDecision){
      decisionEpilogoVista=true; boton.disabled=true;
      try { await window.ReCodeDecision('epilogo'); } finally { boton.disabled=false; }
    }
    indice++; if(indice>=filas.length) cinematica(); else mostrarLinea();
  });
  dialog.addEventListener('cancel',e=>e.preventDefault());
  // El nombre ya viene de Django; no se sustituye ni se consulta otra API.
  // R82b: reconocimiento del alumno y creditos del juego.
  function decorarCierre() {
    cierre.classList.add('nf-reconocimiento');
    const h = cierre.querySelector('h1');
    if (h) { const name = h.textContent.trim().replace(/^Gracias por jugar,\s*/i,''); h.textContent='¡Felicidades, '+name+'!'; }
    const extra=document.createElement('div'); extra.className='nf-creditos';
    extra.innerHTML=`<div class="nf-sello" aria-hidden="true">✓</div><p class="nf-recon-titulo">RECONOCIMIENTO</p><p>Por demostrar tus conocimientos, perseverancia y compromiso con el uso responsable de la tecnología.</p><ul><li>Cinco exámenes aprobados</li><li>Kernel derrotado</li><li>Campus restaurado</li></ul><p class="nf-frase">La inteligencia artificial puede aprender de nosotros. Lo que decidamos enseñarle es nuestra responsabilidad.</p><hr><p>Creado y desarrollado por</p><h2>Tetra.R</h2><p>Mony · Rubí · Rafa · Rey</p><p class="nf-credit-label">Agradecimientos especiales</p><p>Mtra. María · Mtra. Vanessa · Profe Sodel · Profe Carlitos · Profe Aldonso · Profe Zepeda</p><p>Ingeniería de Software · Universidad Autónoma de Zacatecas · 2026</p><p class="nf-audio-credit">Música: Dark Suspense Thriller — alex-morgan · The Grey Cube — NadiaCripps · Who Am I e Its Dark — Keyframe_Audio · Fatale — AmarantaMusic (Pixabay)</p><p class="nf-despedida">Nos vemos en el siguiente semestre. ♡</p>`;
    const acciones=cierre.querySelector('.dialogo-acciones'); if(acciones) cierre.insertBefore(extra,acciones); else cierre.append(extra);
  }
  // juego.js controla las pantallas y decide cuándo hay victoria. No sustituimos sus listeners.
  const observar = new MutationObserver(()=>{
    if(!cierre.hidden && !cierreMostrado){cierreMostrado=true;decorarCierre();abrir('despues');}
  });
  observar.observe(cierre,{attributes:true,attributeFilter:['hidden']});
  if(!intro.hidden) abrir('antes');
  window.addEventListener('pagehide',limpiarAudio);
})();
