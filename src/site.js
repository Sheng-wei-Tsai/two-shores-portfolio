// The 2D site's only always-on script: fade sections up as they scroll in, and let a soft glow
// follow the pointer over project cards. Everything reads fine without it.
const io=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
},{rootMargin:'0px 0px -8% 0px'})
document.querySelectorAll('[data-reveal]').forEach(el=>io.observe(el))

for(const a of document.querySelectorAll('.card>a')){
 a.addEventListener('pointermove',e=>{
  const r=a.getBoundingClientRect()
  a.style.setProperty('--mx',`${e.clientX-r.left}px`);a.style.setProperty('--my',`${e.clientY-r.top}px`)
 })
}
