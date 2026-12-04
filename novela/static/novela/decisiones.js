/* R2: decisiones narrativas convergentes; no modifican progreso ni API. */
(() => {
  'use strict';
  const datos = {
  "prologo": [
    "Necesitamos tu ayuda para recuperar los cinco edificios",
    "Tetra.R te pide ayuda. ¿Qué decides?",
    "Confiar en Tetra.R y ayudarles.",
    "Pedir más información antes de decidir.",
    "Gracias. Vamos a recuperar el campus juntos.",
    "Claro, es normal que tengas dudas. Te explicamos lo que sabemos.",
    "Rubí"
  ],
  "logica": [
    "Que funcione una vez no quiere decir que siempre funcione",
    "El sistema da un resultado que parece correcto. ¿Qué haces?",
    "Aceptar el resultado porque funcionó una vez.",
    "Comprobar las reglas con diferentes casos.",
    "Un solo resultado no demuestra que la regla sea válida en todos los casos.",
    "Muy bien. Revisar distintos casos ayuda a detectar errores; después hay que justificar la regla.",
    "Vanessa"
  ],
  "introprog": [
    "No confíen ciegamente en lo que genere una IA",
    "Una IA te entrega código para resolver un problema. ¿Qué haces?",
    "Usar el código tal como lo generó.",
    "Revisar, probar y reconocer la ayuda de la IA.",
    "Puede parecer correcto y aun así contener errores, joven. Hay que entenderlo antes de usarlo.",
    "Así es, joven. Compruebe el código y reconozca la ayuda que recibió.",
    "Sodel"
  ],
  "linux": [
    "Que puedas acceder a algo no significa que debas hacerlo",
    "Encuentras archivos restringidos que podrían ayudar a investigar al Kernel. ¿Qué haces?",
    "Acceder a los archivos sin autorización.",
    "Solicitar autorización antes de acceder.",
    "Entiendo que quieras encontrar respuestas, pero eso no justifica vulnerar la privacidad de los demás.",
    "Exacto. Tener conocimientos técnicos también implica saber cuándo utilizarlos.",
    "Carlos"
  ],
  "calculo": [
    "derecho a decidirlo todo",
    "Una predicción del sistema indica que un edificio debe permanecer bloqueado. ¿Qué haces?",
    "Aceptar la predicción sin comprobarla.",
    "Revisar los cálculos y las consecuencias antes de decidir.",
    "Una predicción puede equivocarse, joven. No la tome como una decisión definitiva.",
    "Exactamente. Compruebe los resultados y considere a quién puede afectar.",
    "Aldonso"
  ],
  "algebra": [
    "una persona es mucho más que un número",
    "Una IA clasifica a los alumnos únicamente por sus calificaciones. ¿Qué haces?",
    "Aceptar la clasificación sin revisar otros factores.",
    "Revisar los datos, posibles sesgos y el contexto.",
    "Una calificación no representa todo lo que sabe una persona, muchachos.",
    "Muy bien. Revisen los datos y expliquen por qué toman una decisión.",
    "Zepeda"
  ],
  "epilogo": [
    "¿Seré eliminada?",
    "MarIA ha perdido el control del campus. ¿Qué propones?",
    "Desactivar a MarIA definitivamente.",
    "Mantener a MarIA aislada y revisar su funcionamiento.",
    "Entiendo la preocupación. Primero debemos asegurar que no vuelva a controlar el campus; después evaluaremos qué conservar.",
    "Podemos hacerlo, siempre que su acceso permanezca restringido y exista supervisión humana.",
    "Sodel"
  ]
};
  function elegir(clave) {
    const d = datos[clave];
    if (!d) return Promise.resolve(true);
    return new Promise(resolve => {
      const dialogo = document.createElement('dialog');
      dialogo.className = 'recode-decision';
      dialogo.setAttribute('aria-labelledby','recode-decision-titulo');
      const h = document.createElement('h2'); h.id='recode-decision-titulo'; h.textContent='Decisión del alumno';
      const p = document.createElement('p'); p.textContent=d[1];
      const botones = document.createElement('div'); botones.className='recode-decision-opciones';
      const crear = (texto,accion) => { const b=document.createElement('button'); b.type='button'; b.textContent=texto; b.addEventListener('click',accion); return b; };
      const finalizar = () => { dialogo.close(); dialogo.remove(); resolve(true); };
      function responder(i) {
        h.textContent=d[6]; p.textContent=d[4+i];
        const seguir=crear('Continuar',finalizar); botones.replaceChildren(seguir); seguir.focus();
      }
      botones.append(crear(d[2],()=>responder(0)),crear(d[3],()=>responder(1)));
      dialogo.append(h,p,botones); document.body.append(dialogo);
      dialogo.addEventListener('cancel',e=>e.preventDefault());
      // Evitar que los clics de la elección activen el avance de Monogatari.
      for (const ev of ['click','pointerdown','pointerup','keydown','keyup']) dialogo.addEventListener(ev,e=>e.stopPropagation());
      dialogo.showModal(); botones.firstElementChild.focus();
    });
  }
  window.ReCodeDecision = elegir;
  if (typeof window.guion !== 'function' || !window.NOVELA) return;
  const original=window.guion;
  const clave=window.NOVELA.slug;
  let agregado=false;
  window.guion=function(filas) {
    const comandos=original(filas);
    if (agregado || !datos[clave] || clave==='epilogo') return comandos;
    const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const buscar=normal(datos[clave][0]);
    let indice=comandos.findIndex(c=>typeof c==='string' && normal(c).includes(buscar));
    // Los guiones actuales tienen una llamada a guion por escena. Si un diálogo
    // fue editado localmente, conservar el contenido y mostrar la elección al final.
    if(indice<0){console.warn('Re:Code: ancla de decisión modificada; se muestra al final de '+clave);indice=comandos.length-1;}
    comandos.splice(indice+1,0,{Function:{Apply:async function(){await elegir(clave);return true;},Revert:function(){}}});
    agregado=true; return comandos;
  };
})();
