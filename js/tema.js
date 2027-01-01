// ATLAS ALMERÍA · js/tema.js
// Fondo claro u oscuro, con un botón delante del selector de idioma, en la portada y en la cabecera. index.html lo carga antes que los
// estilos: así no se ve primero el otro fondo. Mientras nadie elige, manda el dispositivo; volver al del dispositivo borra lo elegido, que
// solo se guarda en este navegador. En el visor de Claude el fondo lo pone el visor (data-theme) y el botón no sale.
// Los mapas, las tramas y los gráficos se repintan solos: js/estado.js y js/portada.js ya vigilan data-theme.
const TEMA_BOTON='<button type="button" class="ch tema" hidden><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path class="luna" d="M20.5 14.3A8.7 8.7 0 0 1 9.7 3.5a8.7 8.7 0 1 0 10.8 10.8z"/><g class="sol"><circle cx="12" cy="12" r="4.3"/><path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6"/></g></svg></button>';
const temaRotula=(()=>{
 const R=document.documentElement,K='ap-tema',disp=matchMedia('(prefers-color-scheme: dark)'),
  puede=!/(^|\.)claude(usercontent)?\.(ai|com)$/.test(location.hostname)&&CSS.supports('color','light-dark(#000,#fff)');
 const oscuro=()=>R.dataset.theme?R.dataset.theme==='dark':disp.matches;
 const rotula=()=>{if(!puede)return;const en=R.classList.contains('ingles'),t=en?`Switch to ${oscuro()?'light':'dark'} background`:`Cambiar a fondo ${oscuro()?'claro':'oscuro'}`;
  for(const b of document.querySelectorAll('.tema')){b.hidden=false;b.lang=en?'en':'es';b.title=t;b.setAttribute('aria-label',t)}};
 const pon=t=>{if(t)R.dataset.theme=t;else delete R.dataset.theme;rotula()};
 const lee=()=>{let t=null;try{t=localStorage.getItem(K)}catch(e){}pon(t==='dark'||t==='light'?t:'')};
 if(puede){lee();disp.addEventListener('change',rotula);document.addEventListener('DOMContentLoaded',rotula);
  new MutationObserver(rotula).observe(R,{attributes:true,attributeFilter:['class']}); // al cambiar de idioma cambia el nombre del botón
  addEventListener('pageshow',e=>{if(e.persisted)lee()});addEventListener('storage',e=>{if(e.key===K)lee()}); // al volver atrás y en las demás pestañas
  document.addEventListener('click',e=>{if(!e.target.closest?.('.tema'))return;const o=!oscuro(),t=o===disp.matches?'':o?'dark':'light';
   pon(t);try{t?localStorage.setItem(K,t):localStorage.removeItem(K)}catch(e){}})}
 return rotula})();
