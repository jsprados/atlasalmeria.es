// ATLAS ALMERÍA · js/portada.js
// Portada de entrada: se ve al abrir la dirección sin ninguna vista (https://atlasalmeria.es/). El botón y la propia imagen llevan
// a «Empieza aquí» con la provincia. Una dirección con vista (#renta-…) entra directamente en ella, sin pasar por la portada.
// No es la pestaña «Empieza aquí» (js/inicio.js), que las notas de las versiones anteriores a la 1.5.0 llaman portada.
// Script clásico: index.html lo carga antes que js/carga.js y no necesita los datos, así que la portada se lee y se puede pulsar
// mientras el atlas se carga detrás. Las clases «en-portada» e «ingles» de <html> las pone index.html antes del primer pintado.
// El mapa y las cifras de la portada los escribe herramientas/compartir/genera_imagen.mjs; pruebas/navegador/portada.mjs los
// compara con la leyenda del atlas.
const enPortada=()=>document.documentElement.classList.contains('en-portada');
// Fondo claro u oscuro, con un botón delante del selector de idioma, aquí y en la cabecera (js/idioma.js). Mientras nadie elige, manda el
// dispositivo; volver al del dispositivo borra lo elegido, que solo se guarda en este navegador y que index.html pone antes del primer
// pintado. En el visor de Claude el fondo lo pone el visor (data-theme) y el botón no sale. Los mapas, las tramas y los gráficos se
// repintan solos: js/estado.js y este fichero vigilan data-theme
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
// «Saltar al contenido» (H03, Auditoría 6): lleva el foco a <main> sin tocar la dirección, que es la de la vista
document.querySelector('.saltar').onclick=e=>{e.preventDefault();const m=document.getElementById('main');m.focus({preventScroll:true});m.scrollIntoView()};
// ?lang en la dirección: en la portada no hay vista que lleve el sufijo ~lang=en y el idioma va aquí; dentro del atlas solo se toca
// si ya estaba, para que no contradiga al selector al recargar
function urlLang(l){try{const u=new URL(location.href);if(!enPortada()&&!u.searchParams.has('lang'))return;
 if(l==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');if(u.href!==location.href)history.replaceState(null,'',u.pathname+u.search+u.hash)}catch(e){}}
// H08 (Auditoría 6): el título de la pestaña dice qué vista está abierta (historial, marcadores, lectores de pantalla y nombre del PDF
// al imprimir); og:title dice lo mismo, para los programas que leen los metadatos de la página. El de cada vista lo pone go() (js/estado.js)
const titula=t=>{document.title=t;document.querySelector('meta[property="og:title"]')?.setAttribute('content',t)};
const PORTADA=(()=>{
 const TIT={es:document.title,en:'ATLAS ALMERÍA: Interactive statistics by census tract'};
 // lo que un buscador o una tarjeta enseñan bajo el título. La española es la que trae index.html; la inglesa va aquí, con su título
 const META=['meta[name=description]','meta[property="og:description"]'].map(s=>document.querySelector(s)),DES={es:META.map(m=>m?.content),en:META.map(()=>'Statistical atlas of the province of Almería by census tract: income, inequality, population, education, employment, rent, tourist housing, economic activity and elections, with official data from Spanish and Andalusian public bodies.')};
 const rotula=l=>{titula(TIT[l]);META.forEach((m,i)=>m?.setAttribute('content',DES[l][i]))};
 const R=document.documentElement,q=id=>document.getElementById(id),sec=q('portada'),a=q('entrar'),img=q('portada-mapa'),osc=q('portada-osc'),alt=img.alt;
 let vista=a.getAttribute('href').slice(1),lang=R.classList.contains('ingles')?'en':'es',visto=location.hash;
 const enlace=()=>{a.href='#'+vista+(lang==='en'?'~lang=en':'')};
 const idioma=l=>{lang=l;const en=l==='en';R.classList.toggle('ingles',en);enlace();img.alt=en?img.dataset.en:alt;en?img.setAttribute('lang','en'):img.removeAttribute('lang');
  for(const b of sec.querySelectorAll('.idio [data-lang]'))b.setAttribute('aria-pressed',String(b.dataset.lang===l));if(enPortada())rotula(l)};
 // el visor de Claude fija el tema en data-theme; sin él manda el del sistema. Un navegador sin light-dark() se queda con el claro
 const tema=()=>{const t=CSS.supports('color','light-dark(#000,#fff)')?R.dataset.theme:'light';osc.media=t==='dark'?'all':t==='light'?'not all':'(prefers-color-scheme: dark)'};
 // qué mapa está cargado: al imprimir con tema oscuro, los colores pasan a los del claro y el mapa no, así que la escala va con él (estilos.css)
 const mapa=()=>sec.classList.toggle('osc',img.currentSrc.includes('oscura'));img.addEventListener('load',mapa);
 // la dirección manda: sin vista, la portada; con vista, el atlas. Al cambiar, el foco pasa a lo que se acaba de abrir
 const ver=()=>{const p=!location.hash.slice(1)&&!uQ();if(p===enPortada())return;R.classList.toggle('en-portada',p);
  if(p){rotula(lang);urlLang(lang);a.focus({preventScroll:true})}else{const h=document.querySelector('header.top h1');scrollTo(0,0);h.tabIndex=-1;h.focus({preventScroll:true})}};
 sec.querySelector('.idio').onclick=e=>{const l=e.target.closest('button')?.dataset.lang;if(!l||l===lang)return;if(typeof ponLang==='function')ponLang(l);else{idioma(l);urlLang(l)}};
 addEventListener('hashchange',()=>{visto=location.hash;ver()});
 // al volver a una entrada del historial con otro ?lang (se cambió de idioma en medio), Chrome avisa con popstate y no con hashchange
 addEventListener('popstate',()=>setTimeout(()=>{if(location.hash!==visto)dispatchEvent(new HashChangeEvent('hashchange'))}));
 new MutationObserver(tema).observe(R,{attributes:true,attributeFilter:['data-theme']});
 idioma(lang);tema();mapa();ver();
 return {idioma,get lang(){return lang},vista:v=>{vista=v;enlace()}}})();
