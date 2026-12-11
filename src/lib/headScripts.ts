// Tiny scripts that run in <head> before first paint. Kept out of "use client"
// files on purpose: a server layout can only read plain strings from here.
export const themeScript =
  "try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}";
export const bootScript =
  "try{if(!sessionStorage.getItem('booted')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('boot')}catch(e){}";

// Without JavaScript, fade-in elements would stay invisible: show everything.
export const noscriptStyle = `<style>[style^="opacity:0;"],[style*=";opacity:0;"],[style$=";opacity:0"],[style="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}</style>`;
