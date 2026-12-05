// The ride speaks English or 繁體中文. ride.html pairs its strings as data-l="en" / data-l="zh"
// and CSS hides the other language; strings built in JavaScript go through t(). An inline script
// in ride.html sets <html data-lang> before first paint so nothing flashes.
const root=document.documentElement
export let lang=root.dataset.lang==='zh'?'zh':'en'
export const t=(en,zh)=>lang==='zh'?zh:en
const listeners=[]
export const onLang=f=>{listeners.push(f);f()}
export function setLang(l){
 lang=l;root.dataset.lang=l;root.lang=l==='zh'?'zh-Hant':'en'
 try{localStorage.setItem('ride-lang',l)}catch{}
 listeners.forEach(f=>f())
}
setLang(lang)
