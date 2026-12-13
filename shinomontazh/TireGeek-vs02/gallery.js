(()=>{const track=document.querySelector('.gallery-track'),viewer=document.querySelector('#photo-viewer'),services=document.querySelector('#services'),img=document.querySelector('#viewer-img'),caption=document.querySelector('#viewer-caption'),body=document.querySelector('.viewer-body');const photos=[...document.querySelectorAll('[data-photo]')];let current=0,lastFocus;
function open(d){if(d===services)document.querySelector('.price-image').classList.remove('zoomed');lastFocus=document.activeElement;d.showModal();document.body.classList.add('modal-open')}
function draw(){const p=photos[current].querySelector('img');img.src=p.src;img.alt=p.alt;caption.textContent=`${current+1} / ${photos.length} · ${p.alt}`;body.classList.remove('zoomed')}
photos.forEach((b,i)=>b.addEventListener('click',()=>{current=i;draw();open(viewer)}));
document.querySelectorAll('[data-slide]').forEach(b=>b.addEventListener('click',()=>track.scrollBy({left:+b.dataset.slide*(track.clientWidth*.85),behavior:'smooth'})));
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{current=(current+ +b.dataset.view+photos.length)%photos.length;draw()}));
img.addEventListener('click',()=>body.classList.toggle('zoomed'));
document.querySelectorAll('[data-services]').forEach(b=>b.addEventListener('click',()=>open(services)));
document.querySelector('.price-image').addEventListener('click',e=>e.currentTarget.classList.toggle('zoomed'));
[viewer,services].forEach(d=>{d.querySelector('[data-close]').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});d.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastFocus?.focus()})});
document.addEventListener('keydown',e=>{if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();current=(current+(e.key==='ArrowRight'?1:-1)+photos.length)%photos.length;draw()}});
// В карточке бизнеса указана короткая ссылка WhatsApp, без номера.
document.addEventListener('click',e=>{const a=e.target.closest('[data-s-msg="whatsapp"]');if(!a)return;e.preventDefault();e.stopImmediatePropagation();const text=document.querySelector('[data-s-bubble]')?.textContent||'Здравствуйте! Хочу уточнить стоимость шиномонтажа.';navigator.clipboard?.writeText(text).catch(()=>{});document.querySelectorAll('[data-s-copied]').forEach(n=>{n.hidden=false});window.open('https://wa.me/message/ZX5Q2DQ3AFUYE1','_blank','noopener')},true);
})();

