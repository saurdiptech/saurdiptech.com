(function(){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;so.unobserve(e.target);var t=+e.target.dataset.n,s=e.target.dataset.s,st=null;
function step(ts){st=st||ts;var k=Math.min((ts-st)/1400,1);e.target.textContent=Math.round(t*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step)})},{threshold:.5});
document.querySelectorAll('[data-n]').forEach(function(b){so.observe(b)});
var small=function(){return innerWidth<=900||matchMedia('(hover:none)').matches};
document.querySelectorAll('.dd').forEach(function(dd){
dd.querySelector('a.btn').addEventListener('click',function(e){if(small()){e.preventDefault();dd.classList.toggle('open')}});
dd.querySelectorAll('li.has>a').forEach(function(a){a.addEventListener('click',function(e){var li=a.parentNode;if(small()&&!li.classList.contains('open')){e.preventDefault();dd.querySelectorAll('li.open').forEach(function(o){o.classList.remove('open')});li.classList.add('open')}else{dd.classList.remove('open')}})});
dd.querySelectorAll('li:not(.has)>a').forEach(function(a){a.addEventListener('click',function(){dd.classList.remove('open');if(document.activeElement)document.activeElement.blur()})});
});
document.addEventListener('click',function(e){document.querySelectorAll('.dd.open').forEach(function(d){if(!d.contains(e.target))d.classList.remove('open')})});
document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').textContent='Message sent. We will be in touch soon.';e.target.reset()});
})();
