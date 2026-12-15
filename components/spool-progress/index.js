function n(value){return value!==null&&value!==''&&Number.isFinite(Number(value))?Number(value):null;}
export function progressState(value,max){
 const maxNumber=n(max), numerator=n(value);
 const limit=maxNumber!==null&&maxNumber>0?maxNumber:100;
 const current=Math.min(limit,Math.max(0,numerator??0));
 return {value:current,max:limit,ratio:current/limit};
}
const CSS=`
:host{display:block;color:#f5dfae;font:600 11px/1.4 ui-monospace,monospace;color-scheme:dark}
*{box-sizing:border-box}
.stage{position:relative;overflow:hidden;border:1px solid #7a7388;border-radius:3px;background:#2a2a43;--turn:0deg;--dash:0;--loaded:0}
.stage>svg{width:100%;height:auto;display:block}
.figure{padding:10px 12px;position:absolute;top:0;left:0;text-shadow:0 1px 5px #201d2b;letter-spacing:.13em}
.progress-line{margin-top:8px;display:flex;align-items:center;justify-content:space-between;gap:9px}
.label{white-space:normal;letter-spacing:.11em;color:#ebc896}
.metric{font:700 12px ui-monospace,monospace;color:#fbebbd}
progress{appearance:none;width:100%;height:7px;color:#ebaa73;border:1px solid #a78886;border-radius:2px;background:#28283b;margin-bottom:4px}
progress::-webkit-progress-bar{background:#28283b}progress::-webkit-progress-value{background:#edac74}progress::-moz-progress-bar{background:#edac74}
.spokes{transform-origin:250px 132px;transform:rotate(var(--turn));transition:transform .54s cubic-bezier(.17,.87,.2,1.08)}
.feed{stroke-dasharray:var(--dash) 100;transition:stroke-dasharray .47s cubic-bezier(.23,.82,.22,1)}
.loaded{opacity:var(--loaded);transition:opacity .47s ease}
.clamp{transform:rotate(calc(var(--turn)*-.045));transform-origin:383px 130px;transition:transform .45s cubic-bezier(.15,.92,.21,1.16)}
.kicker,.flashes{transform-origin:center;opacity:0}
.stage.changed .kicker{animation:kick .48s ease-out}
.stage.done .flashes{opacity:1;animation:catch .63s cubic-bezier(.17,.87,.2,1.12)}
@keyframes catch{0%{opacity:.1;transform:translateX(5px) scale(.93)}43%{opacity:.92;transform:translateX(-2px) scale(1.06)}}
@keyframes kick{0%{opacity:.85;transform:translateX(7px)}100%{opacity:0;transform:translateX(-7px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
const art=`<svg viewBox="0 0 520 270" aria-hidden="true"><defs>
<linearGradient id="sky" x2=".1" y2="1"><stop stop-color="#293052"/><stop offset=".6" stop-color="#686585"/><stop offset="1" stop-color="#c58d7b"/></linearGradient>
<linearGradient id="wood" x2="1" y2="1"><stop stop-color="#b58770"/><stop offset=".37" stop-color="#a16962"/><stop offset="1" stop-color="#493649"/></linearGradient>
<radialGradient id="rim"><stop stop-color="#4b354e"/><stop offset=".53" stop-color="#563a52"/><stop offset=".77" stop-color="#986b62"/><stop offset=".88" stop-color="#e3ad77"/><stop offset="1" stop-color="#72505d"/></radialGradient>
<linearGradient id="gold" x2="1" y2="1"><stop stop-color="#f8d28b"/><stop offset=".65" stop-color="#ce9066"/><stop offset="1" stop-color="#8c5861"/></linearGradient>
<pattern id="grain" width="17" height="12" patternUnits="userSpaceOnUse"><path d="M2 2h4m4 4h7M5 10h6" fill="none" stroke="#f9ce93" stroke-width=".46" opacity=".36"/><circle cx="9" cy="1" r=".35" fill="#614455"/></pattern>
</defs>
<rect width="520" height="270" fill="url(#sky)"/>
<circle cx="409" cy="66" r="42" fill="#e7a985" opacity=".77"/><circle cx="409" cy="66" r="40" fill="url(#grain)"/>
<path d="M0 102q81-17 167-7l-27 6-67 2-73 11zm314-8q90-25 214-9v-5l-50-1-91 5zM419 109q59-8 101-7" fill="#e3ae8c" opacity=".36"/>
<path d="M0 164l61-44 57 18 82-53 63 50 54-14 62 22 53-37 64 24 24-10v129H0Z" fill="#76748b"/>
<path d="M0 185l67-33 58 9 30-11 76 30 70-22 65 17 57-33 68 25 29-10v113H0Z" fill="#494b68"/>
<path d="M0 225l116-55 66 24 86-48 87 40 102-37 63 28v93H0z" fill="#3c3e57" stroke="#a97e7c" stroke-width="2"/>
<path d="M2 232l113-52 63 23m-165 51 103-47 62 21m261-56 22-7 59 27m-105-9 47-15 58 24m-106 9 38-15 69 24" fill="none" stroke="#8c7d87" opacity=".8"/>
<path d="M80 227l69-20 267 5 43 26-72 17-264-1z" fill="#171b30" opacity=".72"/>
<path d="M112 212l19-44 50-10 153 3 55 22 15 38-32 18-224 1-38-13z" fill="url(#wood)" stroke="#38263c" stroke-width="3"/>
<path d="M122 212l26-26 174-3 57 13 16 20-20 12-226-1z" fill="#9f7067" stroke="#e6ab72" stroke-width="1.5"/>
<path d="M128 215q73-17 156-10t102 6m-253 11 237 1m-192-18q21-5 77-3m64-5 46 8" fill="none" stroke="#795362" stroke-width="1.2"/>
<path d="M348 75q15 37 4 82l-38 30 16 25 37-15q32-75 11-117z" fill="#655166" stroke="#c58b6b" stroke-width="2"/>
<path d="M381 116Q423 116 520 74" fill="none" stroke="#272944" stroke-width="3.7" opacity=".8"/>
<path d="M381 116Q423 116 520 74" fill="none" stroke="#f0c48d" stroke-width="1.1"/>
<path d="M378 120q30-9 47-10" fill="none" stroke="#e5af76" stroke-width=".8"/>
<path d="M194 79Q238 45 286 58l21 10q27 14 35 49 10 39-23 65l-39 15 5-17-85-72z" fill="#3b2d45" stroke="#dda877" stroke-width="1.4"/>
<path d="M273 68q40-7 59 31m-24 81 16-11" fill="none" stroke="#ecc488" opacity=".7"/>
<ellipse cx="249" cy="136" rx="84" ry="77" fill="#28253b" stroke="#cc946f" stroke-width="2"/>
<ellipse cx="250" cy="132" rx="78" ry="73" fill="url(#rim)" stroke="#f1c789" stroke-width="2"/>
<ellipse cx="250" cy="132" rx="68" ry="63" fill="none" stroke="#4c334b" stroke-width="3"/>
<ellipse cx="250" cy="132" rx="61" ry="57" fill="#4e3b54" stroke="#c09275" stroke-width="1"/>
<g class="loaded" fill="none" stroke="#d58e6b" stroke-width="1.2"><ellipse cx="250" cy="132" rx="57" ry="54"/><ellipse cx="250" cy="132" rx="54" ry="51"/><ellipse cx="250" cy="132" rx="51" ry="48"/><ellipse cx="250" cy="132" rx="48" ry="45"/><ellipse cx="250" cy="132" rx="44" ry="41"/><ellipse cx="250" cy="132" rx="40" ry="37"/><ellipse cx="250" cy="132" rx="34" ry="33"/></g>
<g class="spokes"><path d="M245 75l5 24M273 84l-12 22m37-5-24 15m30 13-26 4m18 22-20-12m3 31-16-20m-13 32 1-27m-29 12 16-21m-34 7 19-14m-26-14 26 3m-17-27 22 12m-6-32 14 26" fill="none" stroke="#f6c183" stroke-width="3" stroke-linecap="round"/>
<path d="M250 120l55-32 7 8-57 43z" fill="url(#gold)" stroke="#563548" stroke-width="2"/><ellipse cx="306" cy="91" rx="9" ry="6.5" fill="#49334a" stroke="#edbd82" stroke-width="2"/>
<circle cx="250" cy="132" r="27" fill="#78545d" stroke="#e0a779" stroke-width="2"/><circle cx="250" cy="132" r="13" fill="#392d45" stroke="#d79c72" stroke-width="2"/><path d="M242 128q8-6 18-1l-2 5-16 5z" fill="#e4aa76"/>
</g>
<path d="M250 64c38 0 68 29 68 68s-30 68-68 68-68-30-68-68 29-67 68-68l132 52" fill="none" stroke="#33263d" stroke-width="2" opacity=".75"/>
<path class="feed" pathLength="100" d="M382 116 250 64c-38 1-68 30-68 68s30 68 68 68 68-30 68-68-30-68-68-68" fill="none" stroke="#ffe6a0" stroke-width="2.7" opacity=".93"/>
<g class="clamp"><path d="m368 109 23-11 11 16-22 23-12-14z" fill="url(#gold)" stroke="#433046" stroke-width="2"/><path d="m376 116 16-11 6 8-17 17z" fill="#7e5361"/><circle cx="383" cy="118" r="4" fill="#513750" stroke="#efb687"/></g>
<g class="kicker" fill="#ffe0a0"><path d="M343 103l19-8-8 7 12-3-5 6-14 2zM332 114l22-6-7 6 10-1-18 5zM411 114l34-6-9 7-23 3z"/></g>
<g class="flashes" fill="#f2c983"><path d="M395 96l18-22-12 24zM404 117l26-6-24 11zM394 135l13 25-17-20z"/><circle cx="420" cy="95" r="1.9"/><circle cx="420" cy="142" r="1.9"/><circle cx="399" cy="159" r="1.5"/></g>
<path d="M9 254h500m-416-13 43 5m224-3 55-7" stroke="#8c727b" opacity=".76" fill="none"/>
<rect width="520" height="270" fill="url(#grain)" opacity=".68"/>
</svg>`;
const Base=globalThis.HTMLElement??class {};
export class KwSpoolProgress extends Base{
 static get observedAttributes(){return ['value','max','label'];}
 #bar;#stage;#label;#metric;#prior;
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${CSS}</style><div class="stage">${art}<span class="figure" aria-hidden="true">FIG. 10 · RETRIEVAL REEL</span></div><div class="progress-line"><label class="label" for="spool-meter">Line retrieved</label><span class="metric" aria-hidden="true">0%</span></div><progress id="spool-meter" value="0" max="100"></progress>`;
  this.#stage=root.querySelector('.stage');this.#bar=root.querySelector('progress');this.#label=root.querySelector('label');this.#metric=root.querySelector('.metric');
 }
 connectedCallback(){this.#sync();}
 attributeChangedCallback(){this.#sync();}
 get value(){return progressState(this.getAttribute('value'),this.getAttribute('max')).value;}
 set value(value){this.setAttribute('value',String(value));}
 get max(){return progressState(this.getAttribute('value'),this.getAttribute('max')).max;}
 set max(max){this.setAttribute('max',String(max));}
 get label(){return this.getAttribute('label')?.trim()||'Line retrieved';}
 set label(label){this.setAttribute('label',String(label));}
 #sync(){
  if(!this.#bar)return;
  const {value,max,ratio}=progressState(this.getAttribute('value'),this.getAttribute('max'));
  const percent=Math.round(ratio*100);
  this.#label.textContent=this.label;
  this.#bar.max=max;this.#bar.value=value;this.#metric.textContent=`${percent}%`;
  this.#stage.style.setProperty('--turn',`${ratio*940}deg`);
  this.#stage.style.setProperty('--dash',String(ratio*100));
  this.#stage.style.setProperty('--loaded',String(ratio));
  if(this.#prior!==undefined&&this.#prior!==ratio){this.#stage.classList.remove('changed','done');void this.#stage.offsetWidth;this.#stage.classList.add('changed');}
  this.#stage.classList.toggle('done',ratio===1);
  this.#prior=ratio;
 }
}
if(globalThis.customElements&&!customElements.get('kw-spool-progress'))customElements.define('kw-spool-progress',KwSpoolProgress);
