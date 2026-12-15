const steps=[['sail','Inspect the sail','A01 · Paper sail'],['bridle','Check the bridle','A02 · Line bridle'],['clearance','Clear the launch area','B01 · Launch area'],['retrieval','Confirm the retrieval plan','B02 · Retrieve']];
export const checkIds=Object.freeze(steps.map(x=>x[0]));
export function normalizeChecks(value){const set=new Set(typeof value==='string'?value.split(/\s+/):Array.isArray(value)?value:[]);return checkIds.filter(id=>set.has(id));}
const art=`<svg viewBox="0 0 640 320" aria-hidden="true"><defs>
 <linearGradient id="board" x2="1" y2="1"><stop stop-color="#935b55"/><stop offset=".66" stop-color="#54373c"/><stop offset="1" stop-color="#302c3f"/></linearGradient>
 <linearGradient id="leaf" x2="1" y2="1"><stop stop-color="#eac496"/><stop offset=".48" stop-color="#e5bb8d"/><stop offset="1" stop-color="#b98773"/></linearGradient>
 <linearGradient id="clip" x2="0" y2="1"><stop stop-color="#f3d097"/><stop offset=".4" stop-color="#bf8861"/><stop offset=".65" stop-color="#704956"/><stop offset="1" stop-color="#d3a578"/></linearGradient>
 <pattern id="grain" width="25" height="19" patternUnits="userSpaceOnUse"><path d="M0 2h10m4 4h9M3 14h7m2 4h12" stroke="#e8b57d" opacity=".18" stroke-linecap="round" stroke-width=".7"/></pattern>
 <pattern id="paper" width="17" height="13" patternUnits="userSpaceOnUse"><path d="M2 3h4m6 5h2m-7 3h3" stroke="#593846" opacity=".21" stroke-width=".6"/><circle r=".65" cx="14" cy="2" fill="#ffebb6" opacity=".5"/></pattern>
 <radialGradient id="lit"><stop stop-color="#f3ac75" stop-opacity=".48"/><stop offset="1" stop-color="#efaa75" stop-opacity="0"/></radialGradient>
 <g id="engraving"><path d="M0-13 17-1 0 21-15-1Z" stroke="#864e57" fill="#f0c391" stroke-width="1.4"/><path d="M0-13v34M-15-1q15 6 32 0m-17 22q4 5 0 12" stroke="#864e57" stroke-width="1.2" fill="none"/></g>
 </defs>
 <rect width="640" height="320" rx="4" fill="#22273d"/>
 <path d="M0 221 169 254 528 212 640 249v71H0z" fill="#4a3444"/>
 <path d="M0 221 169 254 528 212 640 249m-639 9 147 20 193-12 174-21 126 30M0 295l140 18 313-17" fill="none" stroke="#bc8276" stroke-width="1.6" opacity=".64"/>
 <path d="M0 221 169 254 528 212 640 249v71H0z" fill="url(#grain)"/>
 <path d="M25 153q124-47 196-22m73 91q157-58 282-48M437 75q91-20 177-12" fill="none" stroke="#efba97" stroke-width="2" opacity=".19"/>
 <ellipse cx="500" cy="149" rx="225" ry="147" fill="url(#lit)" opacity=".7"/>
 <g transform="rotate(-6 320 170)">
 <rect x="154" y="37" width="354" height="253" rx="18" fill="#0f1326" opacity=".69"/>
 <rect x="144" y="27" width="354" height="253" rx="16" fill="url(#board)" stroke="#d29b7f" stroke-width="2.3"/>
 <rect x="148" y="33" width="346" height="241" rx="12" fill="url(#grain)"/>
 <path d="M168 44H475v217H168z" fill="#573748" stroke="#f0b88a" stroke-opacity=".35"/>
 <path id="sheet" d="M173 47q144 3 296-4l1 184q-6 14-21 27l-278-2q8-55 2-205Z" fill="url(#leaf)" stroke="#a67166" stroke-width="1.4"/>
 <path d="M173 47q144 3 296-4l1 184q-6 14-21 27l-278-2q8-55 2-205Z" fill="url(#paper)"/>
 <path d="M449 254l4-20 18-7z" fill="#7f5556" stroke="#a87d69"/>
 <path d="M177 249q122 12 272 5" stroke="#f4d3a1" stroke-width="1.2" fill="none"/>
 <path d="M236 68v-21q0-9 14-11h148q14 1 14 12v20" fill="url(#clip)" stroke="#7c4c4e" stroke-width="1.9"/>
 <path d="M240 56h166M248 61h151" stroke="#f3cb91" opacity=".68"/><ellipse cx="323" cy="45" rx="7" ry="4" fill="#3f2f42" stroke="#e1ac80" stroke-width="1.4"/>
 <text x="195" y="101" font-family="Georgia" font-size="23" font-style="italic" fill="#503147">Departure inspection</text>
 <use href="#engraving" x="431" y="91"/>
 <path d="M194 111h204m-205 30h251m-251 30h251m-251 30h251m-251 30h251" stroke="#8f5c60" opacity=".45" fill="none"/>
 ${steps.map(([id,,caption],i)=>{const y=130+i*30;return `<g><rect x="200" y="${y-10}" width="18" height="15" rx="1" fill="none" stroke="#977069" stroke-width="1.3"/><text x="231" y="${y+2}" font-family="monospace" font-size="10" letter-spacing=".8" fill="#764f59">${caption}</text><path id="mark-${id}" class="stamp" d="M202 ${y-3}l5 5 10-12" stroke="#4c4e70" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="100"/></g>`;}).join('')}
 <path d="M321 241q29-9 67-1" stroke="#97616a" fill="none" opacity=".52"/>
 <g id="ready" transform="translate(413 214) rotate(-12)"><circle r="24" stroke="#983f52" stroke-width="2" fill="#ecad89" opacity=".76"/><circle r="19" stroke="#983f52" stroke-dasharray="2 2" fill="none"/><text x="-14" y="3" font-family="monospace" font-size="9" fill="#983f52" font-weight="700">4 / 4</text></g>
 </g>
 <g transform="translate(568 233) rotate(24)"><path d="M-10-80H8l2 100-11 15-11-14z" fill="#ba725f" stroke="#f1b389" stroke-width="1.3"/><path d="M-7-79h5l-2 105-4-7" fill="#db9780"/><path d="M-11-80q1-13 21-12l-2 12Z" fill="#eac39a"/><path d="M-12 20h22L-2 37Z" fill="#d6a886"/><path d="M-7 32h10L-2 37Z" fill="#3b2f47"/></g>
 <path d="M45 87q53-16 79-13m-62 16q16-4 33-4m395 59q61-32 110-27m-70 20q33-10 61-9" fill="none" class="breeze" stroke="#f6be91" stroke-linecap="round" opacity=".4"/>
</svg>`;
const html=`<style>
:host{display:block;font:14px system-ui;color:#f6e2c5}:host([hidden]){display:none}*{box-sizing:border-box}svg{display:block;width:100%}
.stamp{stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset .25s ease-out}
.stamp.on{stroke-dashoffset:0}.breeze{stroke-dasharray:4 15;stroke-dashoffset:36;transition:stroke-dashoffset .58s ease-out}
svg.shift .breeze{stroke-dashoffset:3}#ready{opacity:0;transition:opacity .24s}#ready.on{opacity:.93}
fieldset{margin:8px 0 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 10px;border:1px solid #5e5268;padding:10px;background:#25283d}
legend{padding:0 6px;color:#f5cc9f;font:600 12px monospace}label{display:flex;align-items:center;gap:6px;min-height:34px;padding:2px 4px}
input{accent-color:#f4bc82;width:18px;height:18px;flex:none;margin:0}input:focus-visible{outline:2px solid #f6d494;outline-offset:4px}
output{display:block;margin:8px 0 0;color:#e9bb96;font:600 11px monospace}
@media(max-width:440px){fieldset{grid-template-columns:1fr;gap:1px}}
@media(prefers-reduced-motion:reduce){.stamp,.breeze,#ready{transition:none}}
</style><div>${art}</div><fieldset><legend>Departure checklist</legend>${steps.map(([id,name])=>`<label><input type="checkbox" value="${id}">${name}</label>`).join('')}</fieldset><output role="status" aria-live="polite"></output>`;
const ElementBase=globalThis.HTMLElement??class {};
export class KitewrightPreflightChecks extends ElementBase {
 static observedAttributes=['value'];
 #ready=false;
 #shift=false;
 constructor(){super();if(this.attachShadow)this.attachShadow({mode:'open'});}
 connectedCallback(){
  if(this.#ready){this.#render();return;}
  this.shadowRoot.innerHTML=html;this.#ready=true;
  this.shadowRoot.querySelector('fieldset').addEventListener('change',()=>{
   this.value=[...this.shadowRoot.querySelectorAll('input:checked')].map(x=>x.value);
   this.#shift=!this.#shift;this.shadowRoot.querySelector('svg').classList.toggle('shift',this.#shift);
   this.dispatchEvent(new CustomEvent('kitewright-change',{bubbles:true,composed:true,detail:{value:this.value}}));
  });this.#render();
 }
 attributeChangedCallback(){if(this.#ready)this.#render();}
 get value(){return normalizeChecks(this.getAttribute('value'));}
 set value(value){this.setAttribute('value',normalizeChecks(value).join(' '));}
 #render(){
  const all=this.value;
  for(const input of this.shadowRoot.querySelectorAll('input')){
   input.checked=all.includes(input.value);this.shadowRoot.getElementById('mark-'+input.value).classList.toggle('on',input.checked);
  }
  this.shadowRoot.getElementById('ready').classList.toggle('on',all.length===checkIds.length);
  this.shadowRoot.querySelector('output').textContent=`${all.length} of ${checkIds.length} checked`;
 }
}
if(globalThis.customElements&&!customElements.get('kw-preflight-checks'))customElements.define('kw-preflight-checks',KitewrightPreflightChecks);
