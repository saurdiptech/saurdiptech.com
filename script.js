(function(){
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var mq=window.matchMedia('(max-width:1200px)');

/* header shadow */
var top=$('.top');
function onScroll(){top.classList.toggle('stuck',window.scrollY>8)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* menu */
var burger=$('.burger'),menu=$('#menu');
function closeMenu(){
menu.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');
$$('.nav li.open').forEach(function(l){l.classList.remove('open')});
if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();
}
burger.addEventListener('click',function(){
var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){closeMenu();burger.focus()}});

/* nav links */
$$('.nav a:not(.mc)').forEach(function(a){
a.addEventListener('click',function(e){
var li=a.parentNode,sub=a.nextElementSibling;
if(mq.matches&&sub&&li.classList.contains('has')&&!li.classList.contains('open')){
e.preventDefault();
$$('li.open',li.parentNode).forEach(function(o){o.classList.remove('open')});
li.classList.add('open');return;
}
if(a.closest('#menu'))closeMenu();
});
});
/* mega menu categories */
$$('.mcat').forEach(function(m){
var a=$('.mc',m);
function act(){$$('.mcat.act',m.parentNode).forEach(function(x){x.classList.remove('act')});m.classList.add('act')}
m.addEventListener('mouseenter',function(){if(!mq.matches)act()});
a.addEventListener('focus',function(){if(!mq.matches)act()});
a.addEventListener('click',function(e){
if(mq.matches&&$('.mitems li',m)&&!m.classList.contains('act')){e.preventDefault();act();return}
closeMenu();
});
});

/* hero slideshow */
if($('.slide')){
var slides=$$('.slide'),dots=$('#hdots'),cur=0,timer=null,paused=false;
var still=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
slides.forEach(function(s,i){
var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Go to slide '+(i+1));
b.addEventListener('click',function(){show(i);restart()});dots.appendChild(b);
});
function show(n){
cur=(n+slides.length)%slides.length;
slides.forEach(function(s,i){s.classList.toggle('on',i===cur);s.setAttribute('aria-hidden',i!==cur);$$('a,button',s).forEach(function(x){x.tabIndex=i===cur?0:-1})});
$$('button',dots).forEach(function(b,i){if(i===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
}
function restart(){clearInterval(timer);if(!paused&&!still)timer=setInterval(function(){show(cur+1)},7000)}
$('#hprev').addEventListener('click',function(){show(cur-1);restart()});
$('#hnext').addEventListener('click',function(){show(cur+1);restart()});
var hp=$('#hpause');
function setPause(p){paused=p;hp.setAttribute('aria-pressed',p);hp.setAttribute('aria-label',p?'Play slideshow':'Pause slideshow');restart()}
hp.addEventListener('click',function(){setPause(!paused)});
if(still)setPause(true);
$('#home').addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){show(cur-1);restart()}else if(e.key==='ArrowRight'){show(cur+1);restart()}});
show(0);restart();
}

/* current page in menu */
var key=document.body.getAttribute('data-nav');
if(key){var cl=$('.nav>li>a[data-k="'+key+'"]');if(cl&&!cl.classList.contains('cta'))cl.classList.add('cur')}

/* map layers */
var mf=$('.mapbox iframe');
if(mf)$$('.maplayers button').forEach(function(b){
b.addEventListener('click',function(){
$$('.maplayers button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
mf.src=mf.src.replace(/([&?])t=[a-z]/,'$1t='+b.getAttribute('data-t'));
});
});

/* enquiry form: opens the visitor's email app with the message filled in */
var f=$('#f'),fs=$('#fs');
if(f)f.addEventListener('submit',function(e){
e.preventDefault();
var d=new FormData(f);
var body='Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nPhone: '+(d.get('phone')||'-')+'\n\n'+d.get('msg');
window.location.href='mailto:enquiry@saurdiptech.com?subject='+encodeURIComponent('Website enquiry from '+d.get('name'))+'&body='+encodeURIComponent(body);
fs.textContent='Your email app should open with your message ready to send. If nothing opens, write to enquiry@saurdiptech.com.';
});

/* whatsapp chat */
var fab=$('#wcfab'),box=$('#wcbox'),wf=$('#wcf'),wi=$('#wci'),wt=$('#wct');
function chat(o){
box.hidden=!o;fab.setAttribute('aria-expanded',o);
if(o){wt.textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});wi.focus()}
}
fab.addEventListener('click',function(){chat(box.hidden)});
$('.wc-x').addEventListener('click',function(){chat(false);fab.focus()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)chat(false)});
wf.addEventListener('submit',function(e){
e.preventDefault();
var m=wi.value.trim()||'Hello Saurdip Technologies, I would like to know more.';
window.open('https://wa.me/918108482828?text='+encodeURIComponent(m),'_blank','noopener');
wi.value='';
});
})();
