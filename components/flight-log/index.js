export function normalizeLogLabel(value){return typeof value==='string'&&value.trim()?value.trim().slice(0,96):'Flight notes';}
const art=`<svg viewBox="0 0 640 320" aria-hidden="true">
 <defs>
 <linearGradient id="desk" x2="1" y2="1"><stop stop-color="#554051"/><stop offset=".6" stop-color="#382f46"/><stop offset="1" stop-color="#222638"/></linearGradient>
 <linearGradient id="cover" x2="1" y2="1"><stop stop-color="#a75f60"/><stop offset=".45" stop-color="#774552"/><stop offset="1" stop-color="#4f384d"/></linearGradient>
 <linearGradient id="pale" x2="1" y2="1"><stop stop-color="#efd1a1"/><stop offset=".75" stop-color="#dba87c"/><stop offset="1" stop-color="#bf8e75"/></linearGradient>
 <linearGradient id="fold" x2="1" y2=".2"><stop stop-color="#9c6868"/><stop offset=".13" stop-color="#dbb38e"/><stop offset=".65" stop-color="#f2c996"/><stop offset="1" stop-color="#c08b72"/></linearGradient>
 <radialGradient id="warm"><stop stop-color="#fbb777" stop-opacity=".42"/><stop offset="1" stop-color="#ef9d73" stop-opacity="0"/></radialGradient>
 <pattern id="deskgrain" width="23" height="17" patternUnits="userSpaceOnUse"><path d="M2 6h5m9 4h3M8 13h4m8 3h2" stroke="#b97977" opacity=".43" stroke-width=".65"/></pattern>
 <pattern id="papergrain" width="18" height="13" patternUnits="userSpaceOnUse"><path d="M5 2h2m4 4h5m-11 5h3" stroke="#885367" opacity=".26" stroke-width=".55"/><circle cx="12" cy="2" r=".45" fill="#fff2ba" opacity=".53"/></pattern>
 <pattern id="linen" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 1h8m0 4H0M2 0v8m4 0V0" stroke="#f4b386" opacity=".18" stroke-width=".67"/></pattern>
 </defs>
 <rect width="640" height="320" rx="4" fill="url(#desk)"/>
 <path d="M0 56q382 17 640-22M0 186q376 12 640-51M0 300q314 7 640-42" fill="none" stroke="#aa6e70" stroke-width="2" opacity=".45"/>
 <rect width="640" height="320" fill="url(#deskgrain)"/>
 <ellipse cx="217" cy="123" rx="238" ry="154" fill="url(#warm)"/>
 <path d="M73 248q60 20 133 22l327-14q-17-17-11-32-76-62-154-68L100 166Z" fill="#192038" opacity=".63"/>
 <g id="ruler" transform="translate(538 175) rotate(30)">
  <path d="M-16-104h35v207l-35 3Z" fill="#ab775e" stroke="#e6ad81" stroke-width="1.4"/>
  <path d="M-11-100h24v196l-24 2Z" fill="#c9916a"/>
  <path d="M-16-73h25m-25 12h12m-12 12h16m-16 12h10m-10 12h25m-25 12h12m-12 12h15m-15 12h10m-10 12h25m-25 12h12m-12 12h15m-15 12h10m-10 12h25m-25 12h13" stroke="#774959" stroke-width="1.2" fill="none"/>
  <circle cx="3" cy="-88" r="6" fill="#483851" stroke="#eeb382" stroke-width="1.3"/>
 </g>
 <g transform="rotate(-7 221 171)">
  <path d="M105 82l194 3 140 25v145l-138-19-197-4Z" fill="#763f52" stroke="#9b6773" stroke-width="2.4"/>
  <path d="M115 84l186 10v139l-189-7q-10-12-9-31v-89q0-14 12-22Z" fill="#52384c"/>
  <path d="M128 86q63-15 181 5l1 123q-90-17-183 9Z" fill="url(#pale)" stroke="#985e61" stroke-width="1.7"/>
  <path d="M128 86q63-15 181 5l1 123q-90-17-183 9Z" fill="url(#papergrain)"/>
  <path d="M138 213q74-24 170-9m-176 12q77-25 177-9m-166-35q82-19 158-5m-155 12q82-19 152-4" fill="none" stroke="#a77c74" opacity=".62"/>
  <path d="M207 106q35 18 64 61m-37-53-31 16 27 32 29-24zM216 120l14 42m-27-32 56 8m-29 24q0 26-31 20" stroke="#8f5862" fill="none" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M154 117h30m-30 7h27m-23 7h17" stroke="#826168" fill="none"/>
  <text x="148" y="105" font-family="monospace" font-size="8" fill="#814f5b" letter-spacing="1.1">DUSK / AV. WIND</text>
  <g id="sheet1"><path d="M310 91l69-11 1 131-70 3Z" fill="url(#fold)" stroke="#975e64" stroke-width="1.3"/><path d="M310 91l69-11 1 131-70 3Z" fill="url(#papergrain)"/>
   <path d="M318 128l11-11 10 16 13-16 19 10m-48 35 11 1m13-3 18-1m-42 9 44-1m-44 8 30-1m-29 8 37-1" stroke="#8e5d69" stroke-width="1.15" fill="none"/></g>
  <g id="sheet2"><path d="M379 80l63 19v127l-62-15Z" fill="url(#pale)" stroke="#975e64" stroke-width="1.3"/><path d="M379 80l63 19v127l-62-15Z" fill="url(#papergrain)"/>
  <path d="M386 145q15-43 34-19t16 6M390 159l43 12m-40-4 35 10m-34-1 36 11" fill="none" stroke="#885a65" stroke-width="1.4"/>
  <path d="M421 116l2-10m7 14 8-4m-17 6-6-6" fill="none" stroke="#f9d591" stroke-width="2"/></g>
  <g id="sheet3"><path d="M442 99l71-12v129l-71 10Z" fill="url(#fold)" stroke="#975e64" stroke-width="1.3"/><path d="M442 99l71-12v129l-71 10Z" fill="url(#papergrain)"/>
  <path d="M454 144l13-12 12 4 10-13 14-3m-50 46 45-6m-39 14 36-5m-36 12 41-6" fill="none" stroke="#965f63" stroke-width="1.4"/>
  <circle cx="491" cy="196" r="9" fill="#af6a6b" stroke="#804956" stroke-width="1.4"/>
  <path d="M489 193l5 2-6 3" stroke="#ecab83" fill="none"/></g>
  <g id="front"><path d="M121 69q69-13 190 13v135q-124-23-190-6-11 0-11-12V87q0-13 11-18Z" fill="url(#cover)" stroke="#bc867b" stroke-width="2"/>
  <path d="M121 69q69-13 190 13v135q-124-23-190-6-11 0-11-12V87q0-13 11-18Z" fill="url(#linen)"/>
  <path d="M127 77q66-8 175 12v119q-107-22-175-6m-4 6V75" fill="none" stroke="#e4ad83" stroke-width="1.2" opacity=".7"/>
  <path d="M139 90q68-6 153 13v91q-87-17-153-8Z" fill="none" stroke="#d09982" stroke-dasharray="2 3" opacity=".66"/>
  <path d="M206 102l18 12-18 23-18-23Zm0 0v35m-18-23q18 5 36 0m-18 23q8 11-4 19" fill="none" stroke="#f5c48c" stroke-width="1.4"/>
  <text x="157" y="170" font-family="Georgia" font-size="19" fill="#f0c68e" font-style="italic">Field notebook</text>
  <text x="188" y="184" font-family="monospace" font-size="6" fill="#deb591" letter-spacing="1.1">KITEWRIGHT / VOL. I</text>
  <path d="M293 90l6 123m-1-119 7 121" stroke="#edbc90" stroke-width="1.25" fill="none" opacity=".64"/></g>
 </g>
 <path d="M82 273q30-14 74-13m-27 21q40-12 72-8" stroke="#d8a387" fill="none" opacity=".48"/>
 </svg>`;
const markup=`<style>
:host{display:block;color:#f2dec4;font:14px system-ui}svg{display:block;width:100%}:host([hidden]){display:none}*{box-sizing:border-box}
details{padding-top:1px}summary{cursor:pointer;list-style:disclosure-closed inside;padding:11px 12px;font:600 12px monospace;background:#25283c;color:#f2cda7;border:1px solid #675570;margin-top:8px}
details[open]>summary{list-style:disclosure-open inside}summary:focus-visible{outline:2px solid #f2cd8d;outline-offset:3px}
.inside{padding:10px 12px;border:1px solid #675570;border-top:0;background:#262940;font-size:13px;line-height:1.55}
::slotted(*){margin-block:0}
#front,#sheet1,#sheet2,#sheet3{transform-box:view-box;transition:transform .5s cubic-bezier(.2,.8,.25,1),opacity .36s ease-out}
#front{transform-origin:309px 148px}#sheet1{transform-origin:310px 143px}#sheet2{transform-origin:379px 143px}#sheet3{transform-origin:442px 160px}
#sheet1,#sheet2,#sheet3{transform:scaleX(.05);opacity:0}
:host([open]) #front{transform:translateX(-6px) skewY(-4deg) scaleX(.91);opacity:.07}
:host([open]) #sheet1,:host([open]) #sheet2,:host([open]) #sheet3{transform:scaleX(1);opacity:1}
#sheet2{transition-delay:24ms}#sheet3{transition-delay:72ms}
@media(prefers-reduced-motion:reduce){#front,#sheet1,#sheet2,#sheet3{transition:none}}
</style><div>${art}</div><details><summary></summary><div class="inside"><slot><p>19:20 · West Ridge. Even pull at the crest; recover gradually through the shadow behind the chimney.</p></slot></div></details>`;
const ElementBase=globalThis.HTMLElement??class {};
export class KitewrightFlightLog extends ElementBase {
 static observedAttributes=['open','label'];
 #ready=false;
 constructor(){super();if(this.attachShadow)this.attachShadow({mode:'open'});}
 connectedCallback(){
  if(this.#ready){this.#sync();return;}
  this.shadowRoot.innerHTML=markup;this.#ready=true;
  const details=this.shadowRoot.querySelector('details');
  details.addEventListener('toggle',()=>{
   if(details.open===this.open)return;
   this.open=details.open;
   this.dispatchEvent(new CustomEvent('kitewright-change',{bubbles:true,composed:true,detail:{value:this.open}}));
  });this.#sync();
 }
 attributeChangedCallback(){if(this.#ready)this.#sync();}
 get open(){return this.hasAttribute('open');}
 set open(value){this.toggleAttribute('open',Boolean(value));}
 get value(){return this.open;}
 set value(value){this.open=value;}
 get label(){return normalizeLogLabel(this.getAttribute('label'));}
 set label(value){this.setAttribute('label',normalizeLogLabel(value));}
 #sync(){
  const details=this.shadowRoot.querySelector('details');
  if(details.open!==this.open)details.open=this.open;
  details.querySelector('summary').textContent=this.label;
 }
}
if(globalThis.customElements&&!customElements.get('kw-flight-log'))customElements.define('kw-flight-log',KitewrightFlightLog);
