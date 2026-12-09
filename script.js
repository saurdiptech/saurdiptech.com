document.addEventListener('DOMContentLoaded',()=>{
  const burger=document.querySelector('.burger');
  const nav=document.querySelector('#menu');
  if(burger&&nav){burger.addEventListener('click',()=>{const open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',String(open));});document.querySelectorAll('.nav .has>a').forEach(link=>link.addEventListener('click',e=>{if(window.innerWidth<=900){e.preventDefault();link.parentElement.classList.toggle('open');}}));}

  const slides=[...document.querySelectorAll('.slide')];
  const dots=document.querySelector('#hdots');
  const next=document.querySelector('#hnext');
  const prev=document.querySelector('#hprev');
  const pause=document.querySelector('#hpause');
  let index=0,timer=null,paused=false;
  function show(i){if(!slides.length)return;index=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('on',n===index));document.querySelectorAll('.hdot').forEach((d,n)=>d.classList.toggle('on',n===index));}
  function stop(){if(timer)clearInterval(timer);timer=null;}
  function start(){stop();if(!paused&&slides.length>1)timer=setInterval(()=>show(index+1),6000);}
  if(dots&&slides.length){dots.innerHTML=slides.map((_,i)=>`<button type="button" class="hdot${i===0?' on':''}" aria-label="Choose slide ${i+1}"></button>`).join('');dots.querySelectorAll('.hdot').forEach((d,i)=>d.addEventListener('click',()=>{show(i);start();}));}
  if(next)next.addEventListener('click',()=>{show(index+1);start();});
  if(prev)prev.addEventListener('click',()=>{show(index-1);start();});
  if(pause)pause.addEventListener('click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.querySelector('.i-pause').style.display=paused?'none':'';pause.querySelector('.i-play').style.display=paused?'block':'';paused?stop():start();});
  show(0);start();

  const fab=document.querySelector('#wcfab');
  const box=document.querySelector('#wcbox');
  const close=document.querySelector('.wc-x');
  if(fab&&box){fab.addEventListener('click',()=>{box.hidden=!box.hidden;fab.setAttribute('aria-expanded',String(!box.hidden));});}
  if(close&&box)close.addEventListener('click',()=>{box.hidden=true;if(fab)fab.setAttribute('aria-expanded','false');});
  const form=document.querySelector('#wcf');
  const input=document.querySelector('#wci');
  if(form&&input)form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(text){window.open('https://wa.me/918108482828?text='+encodeURIComponent(text),'_blank','noopener');input.value='';}});

  const enquiry=document.querySelector('#f');
  if(enquiry)enquiry.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(enquiry);const subject='Website enquiry from '+(fd.get('name')||'Visitor');const body=`Name: ${fd.get('name')}\nEmail: ${fd.get('email')}\nPhone: ${fd.get('phone')}\n\n${fd.get('msg')}`;window.location.href='mailto:enquiry@saurdiptech.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);});
});
