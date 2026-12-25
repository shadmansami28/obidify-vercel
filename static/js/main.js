// Mega menu
const item=document.getElementById('svcItem'),btn=document.getElementById('svcBtn');
const setMega=o=>{item.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
btn.addEventListener('click',e=>{e.stopPropagation();setMega(!item.classList.contains('open'))});
document.addEventListener('click',e=>{if(!item.contains(e.target))setMega(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMega(false)});

// Mobile menu
const burger=document.getElementById('burger'),mobile=document.getElementById('mobile');
burger.addEventListener('click',()=>{const s=mobile.classList.toggle('show');burger.setAttribute('aria-expanded',s)});
mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('show')));

// Mobile menu: keep only one niche open at a time
document.querySelectorAll('.m-niche').forEach(d => {
  d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('.m-niche').forEach(o => { if (o !== d) o.open = false; });
  });
});

// Hero automation loop (homepage only)
const nodes=[...document.querySelectorAll('[data-n]')],out=document.getElementById('flowOut');
if(out){
  const msgs=['New lead from <b>Sara M.</b> – asking about an AI chatbot.','AI replied in <b>12 seconds</b> with pricing and a booking link.','Lead saved. Sales team notified on Slack.'];
  let i=0;
  const tick=()=>{
    nodes.forEach((n,k)=>n.classList.toggle('on',k===i));
    out.innerHTML=msgs[i];
    i=(i+1)%nodes.length;
  };
  tick();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(tick,2200);
}

// Count-up stats
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,t=+el.dataset.count;let c=0;
  const step=()=>{c+=Math.ceil(t/40);if(c>=t){el.textContent=t+'+';return}el.textContent=c;requestAnimationFrame(step)};
  step();io.unobserve(el);
}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>io.observe(el));

document.getElementById('yr').textContent=new Date().getFullYear();

// Bring the quote form into view after a submit (success or errors)
const jump = document.querySelector('.field-error,.notice');
if (jump) { (document.getElementById('contact') || jump).scrollIntoView(); }