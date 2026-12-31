import { PALETTES } from "./palettes";

declare global {
  interface Window {
    mocaPaint?(palette: string, mode: "light" | "dark" | "system"): void;
    mocaPage?(path: string): void;
  }
}

// Runs in the page before anything is drawn, so nobody sees the wrong colours flash past.
// mocaPaint sets the palette's colours on <html>. mocaPage tells the CSS which kind of page this is.
// data-touch keeps hovers off until a mouse moves (lib/pointer.ts).
// The key must match KEY in store.ts.
export const themeScript = `(()=>{
const P=${JSON.stringify(PALETTES)},e=document.documentElement;let used=[];
window.mocaPaint=(id,mode)=>{
  const p=P.find(x=>x.id===id)||P[0],m=mode==='light'||mode==='dark'?mode:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
  used.forEach(k=>e.style.removeProperty(k));
  const t={act:p.act,hi:p.hi,ground:p.ground,surface:p.surface,deep:p.deep,...p.all,...p[m]};
  used=Object.keys(t).map(k=>'--'+k);
  for(const k in t)e.style.setProperty('--'+k,t[k]);
  e.dataset.mode=m;e.dataset.palette=p.id;e.dataset.face=p.face;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',t.deep)};
window.mocaPage=path=>{
  const s=path.split('/').filter(Boolean),page=!s[0]?'home':s[0]==='auth'?'auth':s[0]==='recipes'?(!s[1]?'recipes':s[1]==='new'||s[2]==='edit'?'form':s[2]==='cook'?'cook':'recipe'):s[0]==='cuisines'&&s[1]?'cuisine':s[0];
  e.dataset.page=page;e.classList.toggle('cooking',page==='cook')};
let d={};try{d=JSON.parse(localStorage.getItem('moca-app-v1'))||{}}catch(x){}
if(!matchMedia('(any-hover:hover)').matches)e.dataset.touch='';
mocaPaint(d.palette,d.mode);mocaPage(location.pathname)})()`;
