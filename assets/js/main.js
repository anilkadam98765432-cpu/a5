(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var t0=Date.now();function frame(){var t=(Date.now()-t0)/1000;if($('mv-h1')){$('mv-h1').setAttribute('transform','rotate('+(Math.floor(t)*6%360)+' 100 100)');$('mv-h2').setAttribute('transform','rotate('+((Math.floor(t*8)/8)*6%360)+' 100 100)');}
 if($('tz-s')){var s=new Date().getSeconds();$('tz-s').textContent=('0'+s).slice(-2);$('tz-dot').style.opacity=s%2?.3:1;}requestAnimationFrame(frame);}
if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))requestAnimationFrame(frame);
var M={quartz:['Quartz','A battery-powered quartz crystal keeps time with remarkable precision. Grab it from a drawer and it is still right.','Battery, changed every few years','About 15 seconds a month','Battery change and a seal check','tick'],
solar:['Solar quartz','Quartz accuracy with no battery to change: light keeps a rechargeable cell topped up.','Light, from the sun or a lamp','About 15 seconds a month','Keep it out of the dark for long spells','tick'],
auto:['Automatic','A mechanical movement that winds itself as you wear it, with a smooth, sweeping seconds hand.','Your wrist movement, stored in a mainspring','Often within 10 to 20 seconds a day','Wear it daily or use a winder; service every 5 to 8 years','sweep'],
manual:['Hand-wound','A mechanical movement you wind each morning: a small, satisfying daily ritual.','Your fingers, via the crown','Often within 10 to 20 seconds a day','Wind gently until you feel resistance; service every 5 to 8 years','sweep']};
var A={wear:'daily',ritual:'yes',acc:'top',sweep:'sweep'};function choose(){if(A.acc==='top')return A.wear==='rare'?'quartz':(A.sweep==='sweep'?'solar':'quartz');if(A.sweep==='tick')return A.wear==='daily'?'solar':'quartz';if(A.ritual==='yes')return 'manual';if(A.wear==='daily')return 'auto';return A.sweep==='sweep'?'auto':'quartz';}
function mv(){var k=choose(),m=M[k];$('mv-t').textContent=m[0];$('mv-d').textContent=m[1];$('mv-p').textContent=m[2];$('mv-a').textContent=m[3];$('mv-c').textContent=m[4];var d=all('.tz-two>div');d[0].classList.toggle('dim',m[5]!=='tick');d[1].classList.toggle('dim',m[5]!=='sweep');}
if($('mv-q')){all('.tz-opts').forEach(function(g){all('button',g);[].forEach.call(g.querySelectorAll('button'),function(b){b.addEventListener('click',function(){A[g.dataset.q]=b.dataset.v;[].forEach.call(g.querySelectorAll('button'),function(x){x.classList.toggle('on',x===b);});mv();});});});mv();}
var mt='auto',P=7,STD={quartz:[-.5,.5,'A typical quartz watch drifts around half a second a day.'],auto:[-15,20,'A typical automatic runs within about minus 15 to plus 20 seconds a day.'],manual:[-15,20,'A typical hand-wound watch runs within about minus 15 to plus 20 seconds a day.']};
function fmt(s){var a=Math.abs(s),sign=s>0?'+':s<0?'−':'';if(a<60)return sign+Math.round(a)+' s';if(a<3600)return sign+Math.floor(a/60)+' min '+Math.round(a%60)+' s';return sign+(a/3600).toFixed(1)+' h';}
function dr(){var s=+$('dr-s').value,std=STD[mt];if(mt==='quartz'){var q=s/20;}$('dr-sv').textContent=(s>0?'+':'')+s;var per=mt==='quartz'?s/30:s;
 $('dr-l').innerHTML=[[7,'after a week'],[30,'after a month'],[365,'after a year']].map(function(x){return '<li><span>'+x[1]+'</span><b>'+fmt(per*x[0])+'</b></li>';}).join('');
 var off=per*P;$('dr-h').style.transform='rotate('+Math.max(-150,Math.min(150,off*6/ (Math.abs(off)>60?Math.abs(off)/60:1)))+'deg)';$('dr-pl').textContent={7:'a week',30:'a month',365:'a year'}[P];
 var v;if(mt==='quartz')v=Math.abs(s)<=15?'For quartz we read the slider as seconds per month: '+(s>0?'+':'')+s+' s a month is within the normal range.':'More than 15 seconds a month is unusual for quartz. A weak battery can be the cause.';
 else if(s>=-4&&s<=6)v='Within chronometer limits of −4 to +6 seconds a day. Excellent.';else if(s>=std[0]&&s<=std[1])v=std[2]+' Yours is normal. Try different resting positions overnight to fine-tune it.';else v='Outside the usual range. If it suddenly started, the watch may be magnetised or due a service.';$('dr-v').textContent=v;}
if($('dr-s')){$('dr-s').addEventListener('input',dr);all('#dr-m button').forEach(function(b){b.addEventListener('click',function(){mt=b.dataset.m;all('#dr-m button').forEach(function(x){x.classList.toggle('on',x===b);});$('dr-s').previousElementSibling.firstChild.textContent=mt==='quartz'?'Seconds per month ':'Seconds per day ';dr();});});all('#dr-p button').forEach(function(b){b.addEventListener('click',function(){P=+b.dataset.p;all('#dr-p button').forEach(function(x){x.classList.toggle('on',x===b);});dr();});});dr();}
})();
