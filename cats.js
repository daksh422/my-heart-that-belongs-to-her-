/* Cat theme: restyles the calendar and adds the cat room. Never writes your events. */
(function(){
const enc=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const PAW=enc('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><ellipse cx="12" cy="16" rx="6" ry="5"/><circle cx="4" cy="10" r="2.6"/><circle cx="9" cy="5" r="2.8"/><circle cx="15" cy="5" r="2.8"/><circle cx="20" cy="10" r="2.6"/></svg>');
const BG=enc('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" fill="#c94f72" opacity=".09"><g transform="translate(20 20) rotate(-20)"><ellipse cx="8" cy="11" rx="5" ry="4"/><circle cx="2" cy="6" r="2"/><circle cx="8" cy="3" r="2"/><circle cx="14" cy="6" r="2"/></g><g transform="translate(78 78) rotate(25)"><ellipse cx="8" cy="11" rx="5" ry="4"/><circle cx="2" cy="6" r="2"/><circle cx="8" cy="3" r="2"/><circle cx="14" cy="6" r="2"/></g></svg>');
const NAP=enc('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 40"><path d="M70 34q14-14-4-18" fill="none" stroke="#e8944a" stroke-width="6" stroke-linecap="round"/><ellipse cx="46" cy="27" rx="28" ry="13" fill="#e8944a"/><path d="M8 20L9 4l11 9zM34 20L33 4l-11 9z" fill="#e8944a"/><circle cx="21" cy="23" r="15" fill="#e8944a"/><path d="M12 23q3 3 6 0M25 23q3 3 6 0M19 29q2 2 4 0" fill="none" stroke="#3b2a33" stroke-width="1.6"/></svg>');
const css=`
html[data-theme]{--tx:#3b2a33;--mut:#85707a;--acc:#c94f72;--bg1:#fdf6ee;--bg2:#f6e7da;--glass:#fffaf5;--glass2:#fffaf5;--gb:#ead5c6;--gold:#c9822f}
html[data-theme=dark]{--tx:#f8ece6;--mut:#bca8b2;--acc:#e26d8f;--bg1:#2b202b;--bg2:#191219;--glass:#342733;--glass2:#342733;--gb:#4d3a48;--gold:#f0bd6a}
body{background:${BG},var(--bg2)}
.glass,.panel{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.glass{box-shadow:0 3px 0 var(--gb)}
.grid,.wk-d{position:relative;margin-top:18px}
.grid:before,.grid:after,.wk-d:before,.wk-d:after{content:"";position:absolute;top:-15px;width:34px;height:17px;background:var(--glass);clip-path:polygon(0 100%,25% 0,100% 100%);left:18px}
.grid:after,.wk-d:after{left:auto;right:18px;transform:scaleX(-1)}
.day{border-radius:45% 45% 14px 14px}
.day.today:not(.sel) .n{background:var(--gold);color:#fff;border-radius:50%;min-width:1.6em;text-align:center}
.dot{width:8px;height:8px;border-radius:0;-webkit-mask:${PAW} center/contain;mask:${PAW} center/contain;box-shadow:none!important}
.ev{border-radius:6px 22px 16px 16px}
.ev:before{width:14px;height:14px;top:5px;bottom:auto;left:auto;right:8px;border-radius:0;opacity:.7;-webkit-mask:${PAW} center/contain;mask:${PAW} center/contain}
.ev.napper{margin-top:30px}.ev.napper:after{content:"";position:absolute;right:30px;top:-28px;width:62px;height:31px;background:${NAP} center/contain no-repeat;animation:breathe 3.5s ease-in-out infinite}
.empty:before{content:"";display:block;height:52px;margin-bottom:6px;background:${NAP} center/contain no-repeat}
#fab{font-size:0}#fab:before{content:"";width:28px;height:28px;background:#fff;-webkit-mask:${PAW} center/contain;mask:${PAW} center/contain}
.tabs button.on:before{content:"";display:inline-block;width:11px;height:11px;margin-right:5px;background:#fff;-webkit-mask:${PAW} center/contain;mask:${PAW} center/contain}
.panel h2:before{content:"";display:inline-block;width:22px;height:22px;margin-right:8px;background:var(--acc);-webkit-mask:${PAW} center/contain;mask:${PAW} center/contain}
.card{border-radius:8px 26px 16px 16px}
#cats{position:relative;margin:4px 0 14px;border-radius:40px 40px 20px 20px;background:#fbe3d6;overflow:hidden;user-select:none;-webkit-user-select:none;transition:background .5s}
#cats svg{display:block;width:100%;max-width:440px;margin:auto;touch-action:pan-y;-webkit-touch-callout:none}
#catsay{position:relative;color:#3b2a33;text-align:center;font:italic 1rem Georgia,serif;padding:12px 12px 0;min-height:2.2em}
#cats.spring{background:#e6f0d8}#cats.summer{background:#ffeab5}#cats.monsoon{background:#cfdde8}#cats.autumn{background:#f7d9b8}#cats.winter{background:#dde8f4}#cats.diwali{background:#f3c98b}#cats.holi{background:#f6d9ee}#cats.love,#cats.birthday{background:#fbd5de}#cats.xmas{background:#d8e8da}#cats.spooky{background:#d9cce8}#cats.eid{background:#d6e6dc}
.fx{display:flex;justify-content:center;gap:8px;padding:0 0 10px}.fx button{font-size:.75rem;color:#3b2a33;background:#fffaf5;border-radius:14px;padding:7px 12px}
#cats g{transform-box:fill-box}
.cat,.yarn,.paw,.mug{transition:transform .4s}.cat{transform-origin:50% 100%;cursor:pointer}
.tilt{transform:translateX(var(--t,0px));transition:transform .2s linear}
.tail{transform-origin:0 100%;animation:tail 3.4s ease-in-out infinite}.c2 .tail{animation-delay:-1.7s}
.eyes{transform-origin:center;animation:blink 5.5s infinite}.c2 .eyes{animation-delay:-2.3s}
.shut,.o{display:none}.sleep .eyes,.happy .eyes{display:none}.sleep .shut,.happy .shut{display:inline}
.sleep{transform:scaleY(.9)}.sleep .tail{animation:none}
.hop{animation:hop .6s}.stretch{animation:stretch 1s}.wow .eyes{animation:none;transform:scale(1.35)}
.wave{animation:wave .5s 3}
.mug.fall{transform:translate(14px,44px) rotate(110deg)}
.cuddle .c1{transform:translateX(20px)}.cuddle .c2{transform:translateX(-20px)}
.spring .o-spring,.summer .o-summer,.monsoon .o-monsoon,.autumn .o-autumn,.winter .o-winter,.diwali .o-diwali,.holi .o-holi,.xmas .o-xmas,.love .o-love,.birthday .o-birthday,.spooky .o-spooky,.eid .o-eid{display:inline}
.p{position:absolute;top:-12px;width:7px;height:7px;border-radius:50%;pointer-events:none;animation:fall 5s linear infinite}
.winter .p,.xmas .p{background:#fff}.spring .p{background:#f29ab5;border-radius:50% 0}.autumn .p{background:#d9772f;border-radius:0 60%}.monsoon .p{width:2px;height:14px;background:#5f86ad;animation-duration:1.4s}.love .p{background:#d6456e;border-radius:50% 0 50% 50%}.holi .p{background:#8e5bd1}.holi .p:nth-of-type(odd){background:#27a98b}.birthday .p{background:#e8944a;border-radius:1px}.birthday .p:nth-of-type(odd){background:#5f8fe0}.diwali .p,.eid .p{background:#d99a1e}.summer .p,.spooky .p{display:none}
.balanced .p:nth-of-type(n+5),.calm .p{display:none}.calm *,.calm .ev:after,.off *{animation-play-state:paused!important}
@keyframes tail{50%{transform:rotate(13deg)}}@keyframes blink{0%,95%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes hop{40%{transform:translateY(-13px)}}@keyframes stretch{40%{transform:scale(1.14,.82)}70%{transform:scale(.94,1.08)}}
@keyframes wave{50%{transform:translateY(-16px) rotate(18deg)}}@keyframes breathe{50%{transform:translateY(2px)}}
@keyframes fall{to{transform:translate(18px,210px)}}
@media(prefers-reduced-motion:reduce){#cats *,.ev:after{animation:none!important;transition:none!important}}`;
const o=(n,s)=>`<g class="o o-${n}">${s}</g>`;
const scarf=c=>`<path d="M32 82q28 16 56 0l-2 11q-26 14-52 0zM70 94l12 2-3 22-11-3z" fill="${c}"/>`;
const hat=(c,b)=>`<path d="M38 29Q52-8 82 4L80 30z" fill="${c}"/><rect x="34" y="24" width="50" height="9" rx="4" fill="${b}"/><circle cx="83" cy="5" r="6" fill="#fff"/>`;
const outfits=o('winter',scarf('#5f8fe0')+hat('#5f8fe0','#fff'))+o('xmas',scarf('#3f7d55')+hat('#c8334a','#fff'))+o('autumn',scarf('#b4572b'))
+o('spring','<g fill="#f29ab5"><circle cx="42" cy="28" r="7"/><circle cx="60" cy="22" r="8"/><circle cx="78" cy="28" r="7"/></g><g fill="#ffd86b"><circle cx="42" cy="28" r="3"/><circle cx="60" cy="22" r="3"/><circle cx="78" cy="28" r="3"/></g>')
+o('summer','<path d="M36 48h20v9q-10 8-20 0zM64 48h20v9q-10 8-20 0zM56 49h8v3h-8z" fill="#2d2430"/>')
+o('monsoon','<path d="M20 28Q60-18 100 28Z" fill="#f2c230"/><path d="M60 26v20" stroke="#8a6a12" stroke-width="3"/>'+scarf('#f2c230'))
+o('birthday','<path d="M45 27L60-4l15 31z" fill="#8e5bd1"/><circle cx="60" cy="-2" r="5" fill="#ffd86b"/>')
+o('love','<path d="M60 108C40 94 50 78 60 88C70 78 80 94 60 108Z" fill="#d6456e"/>')
+o('diwali',scarf('#a4245c')+'<path d="M44 108h32q-4 14-16 14t-16-14z" fill="#a85a24"/><path d="M60 90q10 14 0 18-10-4 0-18z" fill="#ffb12b"/>')
+o('holi','<g opacity=".85"><circle cx="34" cy="62" r="9" fill="#27a98b"/><circle cx="84" cy="40" r="10" fill="#8e5bd1"/><circle cx="70" cy="100" r="11" fill="#ee4f8b"/></g>')
+o('eid',scarf('#2f8068')+'<path d="M60 2a13 13 0 1 0 12 19a11 11 0 0 1-12-19z" fill="#d99a1e"/>')
+o('spooky','<ellipse cx="60" cy="112" rx="20" ry="15" fill="#e8762a"/><path d="M58 92h5v7h-5z" fill="#3f7d55"/>');
const cat=(n,x,fur,patch)=>`<g class="cat c${n}" data-n="${n}"><g transform="translate(${x} 32)">
<g class="tail"><path d="M${n==1?'26 114C-6 112-2 78 12 66':'94 114C126 112 122 78 108 66'}" fill="none" stroke="${fur}" stroke-width="12" stroke-linecap="round"/></g>
<path d="M28 126Q22 74 60 74T92 126Z" fill="${fur}"/><ellipse cx="60" cy="110" rx="18" ry="17" fill="#fff6ec"/>
<path d="M25 52L27 10L55 28ZM95 52L93 10L65 28Z" fill="${fur}"/><path d="M31 37L32 19L46 29ZM89 37L88 19L74 29Z" fill="#f2b3bd"/>
<ellipse class="head" cx="60" cy="55" rx="39" ry="32" fill="${fur}"/><path d="${patch}" fill="#fff6ec"/>
<g class="eyes"><ellipse cx="44" cy="53" rx="5" ry="7" fill="#2d2028"/><ellipse cx="76" cy="53" rx="5" ry="7" fill="#2d2028"/><circle cx="46" cy="50" r="2" fill="#fff"/><circle cx="78" cy="50" r="2" fill="#fff"/></g>
<path class="shut" d="M38 54q6 6 12 0M70 54q6 6 12 0" fill="none" stroke="#2d2028" stroke-width="2.5" stroke-linecap="round"/>
<path d="M56 63h8l-4 5z" fill="#c4476f"/><path d="M60 68q-3 6-9 2M60 68q3 6 9 2M32 64L12 61M32 70L14 74M88 64l20-3M88 70l18 4" fill="none" stroke="#5a3a46" stroke-width="1.3" stroke-linecap="round"/>
${outfits}<g class="paw"><ellipse cx="45" cy="125" rx="12" ry="8" fill="#fff6ec"/></g><ellipse cx="75" cy="125" rx="12" ry="8" fill="#fff6ec"/></g></g>`;
const $=s=>document.querySelector(s),box=document.createElement('div');box.id='cats';
box.innerHTML=`<div id="catsay" role="status"></div><svg viewBox="0 0 320 188" aria-label="Your two cats">
<rect y="158" width="320" height="30" fill="#b98562"/><rect y="158" width="320" height="5" fill="#d3a17c"/>
<g class="tilt"><g class="mug"><path d="M12 138h18v20H12zM30 143q10 4 0 11" fill="#7d9b84" stroke="#7d9b84" stroke-width="3"/></g></g>
${cat(1,35,'#e8944a','M60 24l-7 17 7-6 7 6z')}${cat(2,165,'#7f7884','M60 45Q48 70 40 72Q60 92 80 72Q72 70 60 45Z')}
<g class="tilt"><g class="yarn"><circle cx="160" cy="170" r="13" fill="#c94f72"/><path d="M149 165q11 2 20 13M152 160q14 4 19 15M148 173q9-1 15 8" stroke="#f6b8c8" stroke-width="2" fill="none"/></g></g></svg>
<div class="fx"><button id="fxq"></button><button id="fxm">Tilt: off</button></div>`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const strip=$('#strip');strip.parentNode.insertBefore(box,strip);
for(let i=0;i<9;i++){const p=document.createElement('i');p.className='p';p.style.cssText=`left:${i*11+3}%;animation-delay:-${i*.7}s`;box.appendChild(p)}
const say=t=>box.querySelector('#catsay').textContent=t,cats=[...box.querySelectorAll('.cat')],yarn=box.querySelector('.yarn');
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const flash=(el,c,ms=700)=>{el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c);clearTimeout(el['_'+c]);el['_'+c]=setTimeout(()=>el.classList.remove(c),ms)};
const all=(c,ms)=>cats.forEach(e=>flash(e,c,ms));
function theme(){const C=window.CAL;if(!C)return;const d=C.S.sel||C.todayS(),md=d.slice(5),m=+md.slice(0,2);
const names=(C.items(d,d)[d]||[]).map(x=>(x.title||x.name||'')).join(' ');
const fest={'03-13':'birthday','05-03':'birthday','02-05':'love','02-14':'love','12-25':'xmas','10-31':'spooky'}[md]
||(/diwali|deepavali/i.test(names)?'diwali':/\bholi\b/i.test(names)?'holi':/\beid\b/i.test(names)?'eid':'');
const t=fest||(m<3||m==12?'winter':m<5?'spring':m<7?'summer':m<10?'monsoon':'autumn');
if(box.dataset.t!=t){box.classList.remove(box.dataset.t||'x');box.classList.add(t);box.dataset.t=t}
const v=$('#view .ev');if(v&&!v.classList.contains('napper'))v.classList.add('napper')}
new MutationObserver(theme).observe($('#view'),{childList:true});
let nap;const wake=()=>{clearTimeout(nap);cats.forEach(c=>c.classList.remove('sleep'));nap=setTimeout(()=>{cats.forEach(c=>c.classList.add('sleep'));say('Zzz… tap to wake us.')},30000)};
let g=null,lastTap=0,hold;
box.addEventListener('pointerdown',e=>{const c=e.target.closest('.cat'),y=e.target.closest('.yarn'),mug=e.target.closest('.mug');if(!c&&!y&&!mug)return;wake();
g={c,y,mug,x:e.clientX,px:e.clientX,d:0};
if(c)hold=setTimeout(()=>{if(g&&g.d<10){flash(c,'stretch',1000);say('A long, lazy stretch.');g=null}},550)});
box.addEventListener('pointermove',e=>{if(!g)return;g.d+=Math.abs(e.clientX-g.px);g.px=e.clientX;
if(g.y)yarn.style.transform=`translateX(${Math.max(-120,Math.min(120,e.clientX-g.x))}px) rotate(${(e.clientX-g.x)*2}deg)`;
else if(g.c&&g.d>45){clearTimeout(hold);g.c.classList.add('happy');say('Purrrr… keep petting.')}});
const end=e=>{clearTimeout(hold);if(!g)return;const{c,y,mug,d}=g;g=null;
if(y){yarn.style.transform='';all('hop');say('The yarn! Get it!');return}
if(e.type=='pointercancel'){if(c)c.classList.remove('happy');return}
if(mug){flash(mug.closest('.mug'),'fall',2200);all('wow',1500);say('It was like that when we got here.');return}
if(d>45){setTimeout(()=>c.classList.remove('happy'),1200);return}
const now=Date.now();
if(now-lastTap<350){flash(box,'cuddle',1600);all('happy',1600);say('Cuddle time.')}
else if(e.target.closest('.paw')){flash(c.querySelector('.paw'),'wave',1500);say('High five.')}
else{flash(c,'hop');flash(c,'happy');say(c.dataset.n==1?'Mrrp!':'Prrt?')}
lastTap=now};
box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);
box.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('click',e=>{if(e.target.closest('#cats'))return;wake();
const day=e.target.closest('[data-a^="day:"]'),chk=e.target.closest('.chk'),tab=e.target.closest('#tabs button'),wasOn=chk&&chk.classList.contains('on');
setTimeout(()=>{theme();
if(chk){if(!wasOn){all('hop');say('Task done. Proud of you.')}}
else if(day){const t=box.dataset.t;all(t=='birthday'||t=='love'?'hop':'wow');say({birthday:'Birthday! Cake time.',love:'A day just for you two.',diwali:'Happy Diwali!',holi:'Happy Holi!',xmas:'Merry Christmas!',eid:'Eid Mubarak!'}[t]||'Ooh, what is on this day?')}
else if(tab){all('stretch',1000)}},0)},true);
/* animation level */
const L=['full','balanced','calm'];let q=store.get('catfx');
const setQ=v=>{q=v;box.classList.remove(...L);box.classList.add(v);$('#fxq').textContent='Animations: '+v};
setQ(L.includes(q)?q:'full');
$('#fxq').onclick=()=>{setQ(L[(L.indexOf(q)+1)%3]);store.set('catfx',q)};
if(!q){let n=0,t0;const f=t=>{t0=t0||t;n++;if(t-t0<2000)requestAnimationFrame(f);else if(!document.hidden&&n/2<45)setQ('balanced')};requestAnimationFrame(f)}
/* tilt, only after a tap */
let on=false,raf=0,gm=0;const tilt=e=>{gm=Math.max(-6,Math.min(6,(e.gamma||0)/5));if(!raf)raf=requestAnimationFrame(()=>{raf=0;box.querySelectorAll('.tilt').forEach(x=>x.style.setProperty('--t',gm+'px'))})};
$('#fxm').onclick=async()=>{const D=window.DeviceOrientationEvent;if(!D)return say('This device has no tilt sensor.');
if(!on&&D.requestPermission&&await D.requestPermission().catch(()=>0)!='granted')return;
on=!on;window[on?'addEventListener':'removeEventListener']('deviceorientation',tilt);$('#fxm').textContent='Tilt: '+(on?'on':'off');if(on)say('Tilt your phone to roll the yarn.')};
let seen=true;const pause=()=>box.classList.toggle('off',document.hidden||!seen);
document.addEventListener('visibilitychange',pause);
if(window.IntersectionObserver)new IntersectionObserver(a=>{seen=a[0].isIntersecting;pause()}).observe(box);
theme();wake();say('Pet us, or pick a date.');
})();
