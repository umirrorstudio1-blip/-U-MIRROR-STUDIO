/* U MIRROR STUDIO - behaviour. Your details live in config.js, edit that file instead. */
(function render(){
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const bold=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
 const put=(id,html)=>{const e=document.getElementById(id);if(e)e.innerHTML=html};
 const C=CONFIG;
 if(C.about)put('aboutText',esc(C.about));
 if(C.marquee&&C.marquee.length){const one=C.marquee.map((w,i)=>'<span>'+esc(w)+'</span><span class="d">\u25C6</span>').join('');put('mqt',one+one)}
 put('svcgrid',(C.services||[]).map(x=>'<div class="card"><h3>'+esc(x.t)+'</h3><p>'+esc(x.d)+'</p></div>').join(''));
 put('whygrid',(C.why||[]).map(x=>'<div class="card"><h3>'+esc(x.t)+'</h3><p>'+esc(x.d)+'</p></div>').join(''));
 put('testgrid',(C.testimonials||[]).map(x=>'<div class="card"><p class="q">\u201C'+esc(x.q)+'\u201D</p><div class="who">'+esc(x.who)+'</div></div>').join(''));
 put('pricegrid',(C.prices||[]).map(x=>'<div class="card pr"><h3>'+esc(x.t)+'</h3><div class="from">STARTING FROM</div><div class="amt">'+esc(x.p)+'</div><a class="btn" href="#contact">Book now</a></div>').join(''));
 put('termslist',(C.terms||[]).map(x=>'<li>'+bold(x)+'</li>').join(''));
})();
const wa="https://wa.me/"+CONFIG.whatsapp;
document.getElementById("wa1").href=wa;document.getElementById("wa2").href=wa+"?text="+encodeURIComponent("Hi, I'd like to book U Mirror Studio.");
document.getElementById("fb").href=CONFIG.facebook;document.getElementById("fb2").href=CONFIG.facebook2;document.getElementById("ig").href=CONFIG.instagram;document.getElementById("tt").href=CONFIG.tiktok;
document.getElementById("y").textContent=new Date().getFullYear();
const hv=document.getElementById("heroVideo");if(CONFIG.heroVideo)hv.src=CONFIG.heroVideo;else hv.remove();
function fill(el,src){if(!src)return;el.querySelector("span")?.remove();
 const t=/(\.(mp4|webm)$|#video$)/i.test(src)?document.createElement("video"):document.createElement("img");
 t.src=src;if(t.tagName==="VIDEO"){t.muted=true;t.defaultMuted=true;t.autoplay=true;t.loop=true;t.playsInline=true;t.setAttribute("muted","");t.setAttribute("playsinline","");t.setAttribute("autoplay","");t.setAttribute("loop","")}else{t.alt="";t.loading="lazy"}el.appendChild(t);if(t.tagName==="VIDEO"){const b=document.createElement("button");b.type="button";b.className="snd";b.textContent="Turn sound on";b.onclick=()=>{t.muted=!t.muted;b.textContent=t.muted?"Turn sound on":"Turn sound off";if(!t.muted)t.play().catch(()=>{})};el.appendChild(b)}}
document.querySelectorAll("[data-slot]").forEach(e=>fill(e,CONFIG.slots[e.dataset.slot]));
function build(id,list,label){const g=document.getElementById(id);
 list.forEach((s,i)=>{const d=document.createElement("div");d.className="ph";d.innerHTML="<span>"+label+" "+(i+1)+"</span>";fill(d,s);g.appendChild(d)})}
cover('gradgal',CONFIG.graduation||[]);cover('babygal',CONFIG.baby||[]);cover('portraitgal',CONFIG.portrait||[]);
function cover(id,list){const g=document.getElementById(id);const imgs=list.filter(Boolean);if(!imgs.length)return;
 g.className='cover';g.tabIndex=0;g.setAttribute('role','button');g.setAttribute('aria-label','View all '+imgs.length+' photos');
 const tr=document.createElement('div');tr.className='trk';imgs.forEach(s=>{const im=document.createElement('img');im.src=s;im.alt='';tr.appendChild(im)});g.appendChild(tr);
 let cur=0;const go=n=>{cur=(n+imgs.length)%imgs.length;tr.style.transform='translateX(-'+(cur*100)+'%)'};
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&imgs.length>1)setInterval(()=>{if(!document.hidden&&!document.querySelector('.lb'))go(cur+1)},3000);
 const b=document.createElement('span');b.className='vall';b.textContent='View all '+imgs.length+' photos';g.appendChild(b);
 g.onclick=()=>openLB(imgs,cur);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLB(imgs,cur)}}}
function openLB(list,i){let k=i;const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
 lb.innerHTML='<button class="lbx" aria-label="Close">×</button><button class="lbp" aria-label="Previous photo">‹</button><img alt=""><button class="lbn" aria-label="Next photo">›</button><div class="lbc"></div>';
 const img=lb.querySelector('img'),c=lb.querySelector('.lbc');
 const show=n=>{k=(n+list.length)%list.length;img.src=list[k];c.textContent=(k+1)+' / '+list.length};
 const key=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(k+1);else if(e.key==='ArrowLeft')show(k-1)};
 const close=()=>{lb.remove();document.removeEventListener('keydown',key);document.body.style.overflow=''};
 lb.querySelector('.lbx').onclick=close;lb.querySelector('.lbp').onclick=()=>show(k-1);lb.querySelector('.lbn').onclick=()=>show(k+1);
 lb.addEventListener('click',e=>{if(e.target===lb)close()});
 let x0=null;lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
 lb.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(k+(dx<0?1:-1));x0=null});
 document.addEventListener('keydown',key);document.body.style.overflow='hidden';document.body.appendChild(lb);show(i);lb.querySelector('.lbx').focus()}

let rating=0;const rb=[...document.querySelectorAll('#rate button')];
rb.forEach(b=>b.onclick=()=>{rating=+b.dataset.v;rb.forEach(x=>{const on=+x.dataset.v<=rating;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});document.getElementById('rnote').textContent=''});
document.getElementById('rf').addEventListener('submit',e=>{e.preventDefault();const note=document.getElementById('rnote');if(!rating){note.textContent='Please choose a star rating first.';return}
 const t='New review for U Mirror Studio\nRating: '+'★'.repeat(rating)+' ('+rating+'/5)\nName: '+document.getElementById('rn').value+'\nEvent: '+(document.getElementById('rt').value||'-')+'\nReview: '+document.getElementById('rm').value;
 window.open(wa+'?text='+encodeURIComponent(t),'_blank')});
document.getElementById("f").addEventListener("submit",e=>{e.preventDefault();
 const t="Hi, I'm "+document.getElementById("n").value+". Event: "+document.getElementById("d").value+". "+document.getElementById("m").value;window.open(wa+"?text="+encodeURIComponent(t),"_blank")});

(function(){const el=document.getElementById('intro');if(!el)return;const root=document.documentElement;root.style.overflow='hidden';
 let done=false;const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const end=()=>{if(done)return;done=true;el.classList.add('out');root.style.overflow='';setTimeout(()=>el.remove(),1000)};
 setTimeout(end,reduce?1000:3000);
 el.addEventListener('click',end);document.addEventListener('keydown',e=>{if(e.key==='Escape')end()});})();
(function(){const h=document.querySelector('.hero'),im=document.querySelector('.hlogo img');if(!h||!im||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.transform='perspective(900px) rotateY('+(x*20)+'deg) rotateX('+(-y*14)+'deg)'});
 h.addEventListener('pointerleave',()=>{im.style.transform=''})})();
(function(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 const targets=[];
 const add=(el,cls,delay)=>{if(!el)return;if(cls&&cls[0]==='r'&&cls.indexOf('rvc')!==0)el.classList.add('rv');if(cls)el.classList.add(cls);if(delay)el.style.setProperty('--d',delay+'s');targets.push(el)};
 const split=h=>{const words=h.textContent.trim().split(/\s+/);h.textContent='';words.forEach((w,i)=>{const o=document.createElement('span');o.className='w';const n=document.createElement('span');n.textContent=w;n.style.transitionDelay=(i*.09)+'s';o.appendChild(n);h.appendChild(o);if(i<words.length-1)h.appendChild(document.createTextNode(' '))});targets.push(h)};
 document.querySelectorAll('section').forEach(sec=>{const h=sec.querySelector(':scope > h2');if(h)split(h);const l=sec.querySelector(':scope > .lead');if(l){l.classList.add('rv');l.style.setProperty('--d','.15s');targets.push(l)}});
 const rvPlain=(el,cls,d)=>{if(!el)return;el.classList.add('rv');if(cls)el.classList.add(cls);if(d)el.style.setProperty('--d',d+'s');targets.push(el)};
 document.querySelectorAll('.grid').forEach(g=>[...g.children].forEach((c,i)=>rvPlain(c,c.classList.contains('card')?'':'rv-z',Math.min(i,6)*.12)));
 document.querySelectorAll('.work').forEach(w=>{const t=w.querySelector('.txt'),m=w.querySelector('.ph,.cover,.gal');const flip=t&&getComputedStyle(t).order==='2';if(t)t.classList.add('rv',flip?'rv-r':'rv-l');if(m)m.classList.add(flip?'rvc2':'rvc');w._kids=[t,m];targets.push(w)});
 rvPlain(document.querySelector('.terms'),'rv-z',0);rvPlain(document.querySelector('.rev'),'',0);rvPlain(document.querySelector('footer'),'',0);
 document.querySelectorAll('.links a').forEach((a,i)=>rvPlain(a,'',i*.08));
 document.querySelectorAll('hr.rule').forEach(h=>{h.classList.add('rl');targets.push(h)});
 const nums=new Map();document.querySelectorAll('.amt').forEach(a=>{const m=a.textContent.match(/[\d,]+/);if(m)nums.set(a,{raw:a.textContent,val:+m[0].replace(/,/g,'')})});
 const count=a=>{const info=nums.get(a),t0=performance.now();const step=t=>{const p=Math.min((t-t0)/1200,1),e=1-Math.pow(1-p,3);a.textContent=info.raw.replace(/[\d,]+/,Math.round(info.val*e).toLocaleString('en-US'));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.classList.add('in');
  const a=el.querySelector&&el.querySelector('.amt');if(a&&nums.has(a))count(a);
  if(el.matches('.card,.work,.terms,.rev'))setTimeout(()=>el.classList.remove('rv','rv-l','rv-r','rv-z','in'),2400);
  if(el.matches('.rvc,.rvc2'))setTimeout(()=>el.classList.remove('rvc','rvc2','in'),2000);
  if(el._kids)el._kids.forEach(k=>{if(!k)return;k.classList.add('in');setTimeout(()=>k.classList.remove('rv','rv-l','rv-r','rvc','rvc2','in'),2600)});
 }),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
 targets.forEach(t=>io.observe(t));
 /* progress bar, nav hide, hero parallax */
 const bar=document.createElement('div');bar.id='bar';document.body.appendChild(bar);
 const nav=document.querySelector('nav'),hv=document.getElementById('heroVideo'),hc=document.querySelector('.hero > div');let tick=false,lastY=0;
 const upd=()=>{tick=false;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight,dy=y-lastY;lastY=y;bar.style.transform='scaleX('+(h>0?y/h:0)+')';
  document.querySelectorAll('.rvc:not(.in),.rvc2:not(.in)').forEach(k=>{const w=k.parentElement;if(w.getBoundingClientRect().top<innerHeight*.85){const t=w.querySelector('.txt');k.classList.add('in');if(t)t.classList.add('in');setTimeout(()=>{k.classList.remove('rvc','rvc2','in');if(t)t.classList.remove('rv','rv-l','rv-r','in')},2600)}});
  if(nav){if(y>400&&dy>6)nav.classList.add('hide');else if(dy<-6||y<200)nav.classList.remove('hide')}
  if(y<innerHeight*1.2){if(hv)hv.style.transform='translateY('+(y*.25)+'px) scale(1.08)';if(hc){hc.style.transform='translateY('+(y*.15)+'px)';hc.style.opacity=Math.max(0,1-y/(innerHeight*.8))}}};
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
 /* hero: gold dust + cursor glow */
 const hero=document.querySelector('.hero');
 if(hero){const cv=document.createElement('canvas');cv.id='dust';hero.appendChild(cv);const cx=cv.getContext('2d');let W=0,H=0,vis=true;
  const dpr=Math.min(devicePixelRatio||1,2);const P=[];
  const size=()=>{W=hero.clientWidth;H=hero.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)};size();addEventListener('resize',size);
  for(let i=0;i<(innerWidth<700?32:60);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,vy:Math.random()*.35+.08,vx:(Math.random()-.5)*.15,ph:Math.random()*6.28});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)loop()}).observe(hero);
  let run=false;function loop(){if(run)return;run=true;(function f(t){if(!vis){run=false;return}cx.clearRect(0,0,W,H);
   for(const p of P){p.y-=p.vy;p.x+=p.vx+Math.sin(t/2000+p.ph)*.12;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}const a=.25+.55*Math.abs(Math.sin(t/1200+p.ph));
    cx.beginPath();cx.fillStyle='rgba(232,207,142,'+a+')';cx.shadowColor='rgba(232,207,142,.9)';cx.shadowBlur=8;cx.arc(p.x,p.y,p.r,0,6.283);cx.fill()}
   requestAnimationFrame(f)})(0)}loop();
  if(fine){const g=document.createElement('div');g.className='glow';hero.appendChild(g);
   hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();g.style.left=(e.clientX-r.left)+'px';g.style.top=(e.clientY-r.top)+'px';g.style.opacity=1});
   hero.addEventListener('pointerleave',()=>{g.style.opacity=0})}}
 /* desktop only: custom cursor, magnetic buttons, card tilt */
 if(fine){
  const dot=document.createElement('div'),ring=document.createElement('div');dot.className='cur cur-dot';ring.className='cur cur-ring';document.body.append(dot,ring);document.documentElement.classList.add('cc');
  let x=-100,y=-100,rx=-100,ry=-100;
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;dot.style.transform='translate('+x+'px,'+y+'px)'},{passive:true});
  (function f(){rx+=(x-rx)*.18;ry+=(y-ry)*.18;ring.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(f)})();
  document.addEventListener('pointerover',e=>{ring.classList.toggle('big',!!e.target.closest('a,button,input,textarea,.cover,[role=button]'))});
  document.addEventListener('pointerleave',()=>{dot.style.opacity=0;ring.style.opacity=0});document.addEventListener('pointerenter',()=>{dot.style.opacity=1;ring.style.opacity=1});
  document.querySelectorAll('.btn,.wa').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',((e.clientX-r.left-r.width/2)*.25)+'px');el.style.setProperty('--my',((e.clientY-r.top-r.height/2)*.35)+'px')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px')})});
  document.querySelectorAll('.card').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--ry',(px*10)+'deg');el.style.setProperty('--rx',(-py*10)+'deg');el.style.setProperty('--gx',(e.clientX-r.left)+'px');el.style.setProperty('--gy',(e.clientY-r.top)+'px')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})});
 }
})();
