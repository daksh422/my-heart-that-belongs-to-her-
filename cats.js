/* Two cats that live above the calendar */
(function(){
const css=`#cats{position:relative;margin:8px 0 12px;border-radius:26px;background:linear-gradient(#ffe9f1,#fff6e9);box-shadow:0 8px 24px #0003;overflow:hidden;user-select:none;-webkit-tap-highlight-color:transparent}
#cats svg{display:block;width:100%;max-width:420px;margin:auto;touch-action:manipulation}
#catsay{color:#6b2d4a;text-align:center;font-size:.9rem;padding:8px 12px 0;min-height:1.4em}
#cats g{transform-box:fill-box}
.tail{transform-origin:0 100%;animation:tail 3.2s ease-in-out infinite}
.c2 .tail{animation-delay:-1.4s}
.eyes{transform-origin:center;animation:blink 5s infinite}
.c2 .eyes{animation-delay:-2.1s}
.ear{transform-origin:50% 100%;animation:ear 7s infinite}
.cat,.paw{transition:transform .35s}
.cat.pet{animation:hop .6s}
.paw{transform-origin:50% 0}
.paw.wave{animation:wave .5s 3}
.cat.blink .eyes{animation:none;transform:scaleY(.1)}
.love .c1{transform:translateX(22px)}.love .c2{transform:translateX(-22px)}
.heart{position:absolute;pointer-events:none;animation:up 1.4s forwards}
.off *{animation-play-state:paused!important}
@keyframes tail{50%{transform:rotate(14deg)}}
@keyframes blink{0%,94%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
@keyframes ear{0%,90%,100%{transform:none}93%{transform:rotate(-9deg)}}
@keyframes hop{40%{transform:translateY(-12px)}}
@keyframes wave{50%{transform:translateY(-16px) rotate(20deg)}}
@keyframes up{to{transform:translateY(-70px);opacity:0}}
@media(prefers-reduced-motion:reduce){#cats *{animation:none!important;transition:none!important}}`;
const cat=(n,x,fur,in_,acc)=>`<g class="cat c${n}" data-n="${n}"><g transform="translate(${x} 0)">
<g class="tail"><path d="M${n==1?'22 112C-4 110 0 78 12 70':'98 112C124 110 120 78 108 70'}" fill="none" stroke="${fur}" stroke-width="11" stroke-linecap="round"/></g>
<ellipse cx="60" cy="100" rx="36" ry="30" fill="${fur}"/>
<g class="ear"><path d="M28 48L30 12L55 30Z" fill="${fur}"/><path d="M34 38L35 22L47 31Z" fill="${in_}"/></g>
<g class="ear"><path d="M92 48L90 12L65 30Z" fill="${fur}"/><path d="M86 38L85 22L73 31Z" fill="${in_}"/></g>
<ellipse class="head" cx="60" cy="55" rx="37" ry="32" fill="${fur}"/>
<g class="eyes"><ellipse cx="46" cy="53" rx="5" ry="7" fill="#35202b"/><ellipse cx="74" cy="53" rx="5" ry="7" fill="#35202b"/><circle cx="48" cy="50" r="2" fill="#fff"/><circle cx="76" cy="50" r="2" fill="#fff"/></g>
<circle cx="36" cy="66" r="6" fill="#ff8fb3" opacity=".55"/><circle cx="84" cy="66" r="6" fill="#ff8fb3" opacity=".55"/>
<path d="M56 63h8l-4 4zM60 67q-3 6-8 2M60 67q3 6 8 2" fill="#c4476f" stroke="#5a3242" stroke-width="1.5"/>
${acc}
<g class="paw"><ellipse cx="45" cy="126" rx="12" ry="9" fill="#fff"/></g><ellipse cx="75" cy="126" rx="12" ry="9" fill="#fff"/></g></g>`;
const box=document.createElement('div');box.id='cats';
box.innerHTML=`<div id="catsay" role="status">Tap us, or pick a date.</div><svg viewBox="0 0 300 145" role="img" aria-label="Two cats">
${cat(1,20,'#f4b183','#ffd3dc','<path d="M82 24l14-9v18zM82 24l-14-9v18z" fill="#ff5c8a"/>')}
${cat(2,160,'#9a9fb5','#f3c4d2','<path d="M38 84q22 12 44 0l-3 9q-19 9-38 0z" fill="#5f8fe0"/>')}</svg>`;
const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
const strip=document.getElementById('strip');strip.parentNode.insertBefore(box,strip);
const say=t=>box.querySelector('#catsay').textContent=t;
const flash=(el,c,ms)=>{el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c);setTimeout(()=>el.classList.remove(c),ms)};
function hearts(n){for(let i=0;i<n;i++){const h=document.createElement('span');h.className='heart';h.textContent='💗';h.style.left=25+Math.random()*50+'%';h.style.bottom=10+Math.random()*30+'px';box.appendChild(h);setTimeout(()=>h.remove(),1400)}}
function cuddle(){flash(box,'love',1500);hearts(6)}
let last=0,lastN=0;
box.addEventListener('click',e=>{const c=e.target.closest('.cat');if(!c)return;const n=c.dataset.n,now=Date.now();
if(lastN&&lastN!=n&&now-last<1500){cuddle();say('Cuddle time!');lastN=0;return}
last=now;lastN=n;
if(e.target.closest('.paw')){flash(c.querySelector('.paw'),'wave',1500);say('High five!')}
else if(e.target.classList.contains('head')||e.target.closest('.eyes')){flash(c,'blink',450);say('Slow blink. That means I love you.')}
else{flash(c,'pet',600);hearts(2);say('Purrr…')}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="day:"],[data-a^="per:"]');if(!b)return;
const d=b.dataset.a.split(':').pop(),md=d.slice(5);
const big={'03-13':"Suhani's birthday!",'05-03':'Birthday boy day!','02-05':'Our anniversary!','02-14':"Happy Valentine's!"}[md];
if(big){cuddle();say(big)}else{box.querySelectorAll('.cat').forEach(c=>flash(c,'pet',600));
const n=window.CAL?(CAL.items(d,d)[d]||[]).length:0;say(n?'Something is planned this day!':'A free day. Cat date?')}},true);
document.addEventListener('visibilitychange',()=>box.classList.toggle('off',document.hidden));
})();
