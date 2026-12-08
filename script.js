var menu=document.getElementById('menu'),burger=document.getElementById('burger');
burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
document.querySelectorAll('.item>.top').forEach(function(b){b.addEventListener('click',function(){if(innerWidth<=980)b.parentNode.classList.toggle('open')})});
menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)})});
document.getElementById('f').addEventListener('submit',function(e){
e.preventDefault();
var g=function(i){return document.getElementById(i).value};
var body='Name: '+g('n')+'\nVessel: '+g('v')+'\nService: '+g('s')+'\nPort/ETA: '+g('p')+'\n\n'+g('m');
location.href='mailto:service@example.com?subject='+encodeURIComponent('Service enquiry – '+g('s'))+'&body='+encodeURIComponent(body);
});
