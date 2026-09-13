const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
window.addEventListener('load',()=>setTimeout(()=>$('#preloader')?.classList.add('done'),450));
$('#year').textContent=new Date().getFullYear();

const menuBtn=$('#menuBtn'), mobileMenu=$('#mobileMenu');
menuBtn?.addEventListener('click',()=>{const o=mobileMenu.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o)});
$$('#mobileMenu a').forEach(a=>a.addEventListener('click',()=>{mobileMenu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}));

let lastY=0;const nav=$('.nav-wrap');
addEventListener('scroll',()=>{const y=scrollY;nav?.classList.toggle('hidden',y>lastY&&y>140);lastY=y},{passive:true});

const io=new IntersectionObserver((entries)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('[data-reveal]').forEach(el=>io.observe(el));

const countObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,target=+el.dataset.count;let start=0;const dur=900,t0=performance.now();const tick=now=>{const p=Math.min(1,(now-t0)/dur);el.textContent=Math.floor(target*(1-Math.pow(1-p,3)))+'+';if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);countObserver.unobserve(el)}),{threshold:.6});
$$('[data-count]').forEach(el=>countObserver.observe(el));

const fine=matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
if(fine){
  const dot=$('.cursor-dot'),ring=$('.cursor-ring');let mx=0,my=0,rx=0,ry=0;
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`});
  (function loop(){rx+=(mx-rx)*.14;ry+=(my-ry)*.14;ring.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;requestAnimationFrame(loop)})();
  $$('a,button,.tilt').forEach(el=>{el.addEventListener('mouseenter',()=>ring.classList.add('active'));el.addEventListener('mouseleave',()=>ring.classList.remove('active'))});
  $$('.magnetic').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;el.style.transform=`translate(${x*.14}px,${y*.14}px)`});el.addEventListener('mouseleave',()=>el.style.transform='')});
  $$('.tilt').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateX(${-y*4}deg) rotateY(${x*5}deg) translateY(-2px)`});el.addEventListener('mouseleave',()=>el.style.transform='')});
  const conan=$('#conanWrap');$('.hero-visual')?.addEventListener('mousemove',e=>{const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;conan.style.transform=`rotateY(${x*8}deg) rotateX(${-y*5}deg) translate3d(${x*8}px,${y*8}px,0)`});$('.hero-visual')?.addEventListener('mouseleave',()=>conan.style.transform='');
}

const cards=$$('.cert-card'),dialog=$('#lightbox'),lbImg=$('#lightboxImage'),lbTitle=$('#lightboxTitle'),lbMeta=$('#lightboxMeta'),lbCount=$('#lightboxCount');let certIndex=0;
function showCert(i){certIndex=(i+cards.length)%cards.length;const c=cards[certIndex];lbImg.src=c.dataset.image;lbImg.alt=c.dataset.title;lbTitle.textContent=c.dataset.title;lbMeta.textContent=c.dataset.meta;lbCount.textContent=`${certIndex+1} / ${cards.length}`}
cards.forEach((c,i)=>c.addEventListener('click',()=>{showCert(i);dialog.showModal();document.body.style.overflow='hidden'}));
function closeLB(){dialog.close();document.body.style.overflow=''}
$('.lightbox-close')?.addEventListener('click',closeLB);$('.lightbox-nav.prev')?.addEventListener('click',()=>showCert(certIndex-1));$('.lightbox-nav.next')?.addEventListener('click',()=>showCert(certIndex+1));
dialog?.addEventListener('click',e=>{if(e.target===dialog)closeLB()});
addEventListener('keydown',e=>{if(!dialog?.open)return;if(e.key==='Escape')closeLB();if(e.key==='ArrowLeft')showCert(certIndex-1);if(e.key==='ArrowRight')showCert(certIndex+1)});
