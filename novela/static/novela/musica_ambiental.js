(() => {
  'use strict';
  const script = document.currentScript;
  if (!script) return;
  const base = new URL('.', script.src);
  const pistas = {prologo:'who-am-i',logica:'fatale',introprog:'fatale',linux:'the-grey-cube',calculo:'the-grey-cube',algebra:'who-am-i'};
  function arrancar() {
    const batalla = document.getElementById('pantalla-batalla');
    const novela = !batalla && pistas[window.NOVELA?.slug];
    if (!batalla && !novela) return;
    if (document.getElementById('recode-audio-ambiental')) return;
    const audio = new Audio(); audio.loop=true; audio.preload='none'; audio.volume=.20;
    const key='recode:musica-ambiental';
    let muted=false, unlocked=false, selected='', pending='', generation=0, fade=0;
    try { muted=localStorage.getItem(key)==='off'; } catch (_) {}
    const button=document.createElement('button'); button.type='button'; button.id='recode-audio-ambiental';
    Object.assign(button.style,{position:'fixed',bottom:'12px',left:'12px',zIndex:'1000',background:'#101827',color:'#d7eaff',border:'1px solid #52738f',borderRadius:'6px',padding:'7px 11px',fontSize:'12px',cursor:'pointer'});
    document.body.appendChild(button);
    function update(){button.textContent=muted?'♫ Música: no':'♫ Música: sí';button.setAttribute('aria-pressed',String(!muted));button.hidden=!!batalla&&batalla.hidden;}
    function wanted(){if(batalla)return batalla.hidden?'':new URL('../batalla_final/audio/narrativa/tension.mp3',base).href;return new URL('assets/music/'+(document.getElementById('recode-efecto')?'its-dark':novela)+'.mp3',base).href;}
    function stop(){generation++;pending="";clearInterval(fade);audio.pause();audio.volume=.20;}
    function play(){if(unlocked&&!muted&&!document.hidden&&selected)audio.play().catch(()=>{});}
    function sync(){
      update();const next=wanted();if(!next||document.hidden||muted){stop();return;}
      if(next===pending)return;
      if(next===selected){play();return;}
      pending=next;
      clearInterval(fade);const token=++generation;
      function switchTrack(){if(token!==generation)return;audio.pause();pending="";selected=next;audio.src=next;audio.volume=0;play();let i=0;fade=setInterval(()=>{if(token!==generation){clearInterval(fade);return;}audio.volume=Math.min(.20,++i*.025);if(i>=8)clearInterval(fade);},45);}
      if(audio.paused){switchTrack();return;}
      const start=audio.volume;let i=0;fade=setInterval(()=>{if(token!==generation){clearInterval(fade);return;}audio.volume=Math.max(0,start*(1-++i/6));if(i>=6){clearInterval(fade);switchTrack();}},40);
    }
    function unlock(e){if(e.target===button)return;unlocked=true;sync();}
    document.addEventListener('click',unlock,true);document.addEventListener('keydown',unlock,true);
    button.addEventListener('click',e=>{e.stopPropagation();muted=!muted;unlocked=true;try{localStorage.setItem(key,muted?'off':'on');}catch(_){}sync();});
    if(batalla)new MutationObserver(sync).observe(batalla,{attributes:true,attributeFilter:['hidden']});
    else new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&n.id==='recode-efecto')))sync();}).observe(document.body,{childList:true});
    document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',stop);window.addEventListener('pageshow',sync);
    sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arrancar,{once:true});else arrancar();
})();
