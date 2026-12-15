const Base = globalThis.HTMLElement ?? class {};
const defaults = Object.freeze({low:18,high:65});
const clamp = (n, fallback) => {
  if (n === '' || n == null) return fallback;
  const x = typeof n === 'number' || typeof n === 'string' ? Number(n) : NaN;
  return Number.isFinite(x) ? Math.max(0,Math.min(100,Math.round(x))) : fallback;
};
/** Bring endpoints into percentage bounds, preserving the unchanged end on interactive edits. */
export function normalizeSpan(low, high, edge = 'both') {
  const a=clamp(low,defaults.low), b=clamp(high,defaults.high);
  if(edge==='low') return {low:Math.min(a,b),high:b};
  if(edge==='high') return {low:a,high:Math.max(a,b)};
  return {low:Math.min(a,b),high:Math.max(a,b)};
}
const markup=`
<style>
:host{display:block;color:#f4e7c9;font:15px/1.5 system-ui,sans-serif}
*{box-sizing:border-box}figure{margin:0;position:relative;overflow:hidden;background:#263450;border:1px solid #59627b;border-radius:3px;isolation:isolate}
svg{display:block;width:100%;height:auto}.label{position:absolute;inset:10px 14px auto;display:flex;justify-content:space-between;gap:10px;color:#f2dcad;font:600 10px ui-monospace,monospace;letter-spacing:.1em;text-shadow:0 1px 2px #151925;pointer-events:none}
fieldset{border:0;margin:0;padding:10px 0 0;min-width:0;display:grid;gap:8px 20px;grid-template-columns:repeat(2,minmax(0,1fr))}legend{padding:10px 0 0;color:#e9b870;font:600 .79em ui-monospace,monospace;letter-spacing:.1em}.read{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.read label{color:#f5e4c4}.read output{font:600 .85em ui-monospace,monospace;color:#f7c48c}
input{margin:4px 0 0;min-height:30px;width:100%;accent-color:#efaa67}input:focus-visible{outline:2px solid #fff1b6;outline-offset:3px}
.hint{color:#bcc8e0;margin:7px 0 0;font-size:.84em}
#lowJaw,#highJaw,#weave,#topCloth,#backCloth,#strandTension,#inkArc,#band{transition:transform .37s cubic-bezier(.23,.73,.27,1.1),opacity .28s;transform-origin:center}
#lowJaw,#highJaw,#inkArc,#band{transform-box:view-box}#weave,#topCloth,#backCloth,#strandTension{transform-box:fill-box}
#needleDust{opacity:0}.tap #needleDust{animation:scatter .46s ease-out both}@keyframes scatter{8%{opacity:.7}100%{opacity:0;transform:translateY(-8px)}}
@media(max-width:360px){fieldset{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
</style>
<figure><div class="label" aria-hidden="true"><span>FIG. 03 · CLOTH UNDER LOAD</span><span data-caption>SAFE BAND / 18–65%</span></div>
<svg viewBox="0 0 900 360" role="img" aria-label="Cross-section of a stitched kite sail on an adjustable wind-band workbench">
<defs>
<linearGradient id="sky" x2=".27" y2="1"><stop stop-color="#181f41"/><stop offset="1" stop-color="#625c7c"/></linearGradient>
<linearGradient id="desk" x2=".25" y2="1"><stop stop-color="#4c4664"/><stop offset="1" stop-color="#2d293f"/></linearGradient>
<linearGradient id="cloth" x2=".78" y2="1"><stop stop-color="#ebba8f"/><stop offset=".42" stop-color="#cb846e"/><stop offset="1" stop-color="#9c5863"/></linearGradient>
<linearGradient id="back" x2=".9" y2="1"><stop stop-color="#9e747f"/><stop offset=".63" stop-color="#874f62"/><stop offset="1" stop-color="#583f58"/></linearGradient>
<linearGradient id="metal" x2="1" y2="1"><stop stop-color="#f0bb89"/><stop offset=".42" stop-color="#ab716c"/><stop offset="1" stop-color="#63485e"/></linearGradient>
<pattern id="weft" width="12" height="10" patternUnits="userSpaceOnUse"><path d="M0 2h12M0 7h12M3 0v10M9 0v10" fill="none" stroke="#f5cf9f" stroke-width=".45" opacity=".6"/></pattern>
<pattern id="grain" width="21" height="15" patternUnits="userSpaceOnUse"><path d="M2 3h4m7 6h4m-6 5h5" stroke="#d3a49b" stroke-width=".55" opacity=".34"/></pattern>
<pattern id="mat" width="33" height="23" patternUnits="userSpaceOnUse"><path d="M0 22h33m-32 0V0" fill="none" stroke="#c1a4a8" stroke-width=".45" opacity=".38"/><circle cx="16" cy="12" r="1" fill="#caa090" opacity=".53"/></pattern>
<g id="dial"><circle r="30" fill="#644c63" stroke="#dca988" stroke-width="2.4"/><circle r="21" fill="#3d3a55" stroke="#a7959a" stroke-width="1.2"/><circle r="4" fill="#a97c74" stroke="#e8ad8a"/>
<path d="M-15 3h3m-6-10 5 1m0-9 3 4m8-8 1 5m10-1-3 3m10 2-4 2m5 9-4-.4m-11-12-2 13" fill="none" stroke="#eec8a2" stroke-width="1.2" stroke-linecap="round"/></g>
<path id="threadUnit" d="M0 0q4-12 11-18q8-3 12 7t9 8" fill="none"/>
</defs>
<path d="M0 0h900v360H0z" fill="url(#sky)"/>
<ellipse cx="710" cy="90" rx="44" ry="43" fill="#cf9c8b" opacity=".54"/>
<path d="M0 141Q145 107 285 136T529 135Q407 163 303 153T0 154Zm507-35q159-28 363-24l-35 7-328 17" fill="#d0a3a2" opacity=".28"/>
<path d="M0 261 95 190l65 29 62-37 77 36 95-48 76 41 63-34 70 23 75-36 89 27 74-38 59 37v130H0Z" fill="#52536e"/>
<path d="M0 274 154 235 265 251 366 232 461 254 572 230 689 245l102-25 109 36v104H0Z" fill="#414563"/>
<path d="M0 291 110 220 790 220l110 68v72H0Z" fill="url(#desk)" stroke="#9d7889" stroke-width="2"/><path d="M0 291 110 220 790 220l110 68v72H0Z" fill="url(#mat)"/>
<path d="M145 310h610l44-30H111z" fill="#292842" stroke="#ad8284" stroke-width="1.7"/><path d="M160 291h576m-570 7h563" stroke="#b28c92" stroke-width="1" opacity=".56"/>
<g fill="#3d3048" stroke="#c39183" stroke-width="2"><path d="M107 284l17-52 71 1 23 50z"/><path d="M679 283l19-50 68-1 21 52z"/></g>
<path d="M119 282h90m482 0h91" stroke="#dfa587" stroke-width="1.5"/>
<g id="lowJaw"><path d="M132 226v-73l14-17h41l19 17v71l-32 13z" fill="url(#metal)" stroke="#463348" stroke-width="3"/><path d="M139 206h57m-57-10h51m-51-10h48m-22 42v-74" fill="none" stroke="#ebbc94" opacity=".6"/><use href="#dial" x="160" y="172"/><path d="M194 211h47v13h-47z" fill="#b68779" stroke="#e0a682" stroke-width="1.7"/></g>
<g id="highJaw"><path d="M699 226v-73l14-17h41l19 17v71l-32 13z" fill="url(#metal)" stroke="#463348" stroke-width="3"/><path d="M706 206h57m-57-10h51m-51-10h48m-22 42v-74" fill="none" stroke="#ebbc94" opacity=".6"/><use href="#dial" x="740" y="172"/><path d="M675 211h42v13h-42z" fill="#b68779" stroke="#e0a682" stroke-width="1.7"/></g>
<path id="backCloth" d="M208 218q70-44 233-11t251 11l-53 39q-96-26-207-5t-226-16Z" fill="url(#back)" stroke="#3b3046" stroke-width="2.6"/>
<path id="topCloth" d="M209 208q65-43 217-20t268 19l-45 33q-109-27-217-6t-221-11Z" fill="url(#cloth)" stroke="#523647" stroke-width="3"/>
<path id="weave" d="M215 209q64-38 211-17t262 16l-41 27q-105-24-215-5t-215-10Z" fill="url(#weft)" opacity=".7"/>
<path id="strandTension" d="M208 219q118-32 228-14t256 13m-275 29q62-12 119-7t97 12" fill="none" stroke="#edc296" stroke-width="2.3" stroke-dasharray="5 4"/>
<g stroke="#513645" stroke-width="2.1"><use href="#threadUnit" x="237" y="214"/><use href="#threadUnit" x="269" y="207"/><use href="#threadUnit" x="301" y="201"/><use href="#threadUnit" x="333" y="198"/><use href="#threadUnit" x="365" y="198"/><use href="#threadUnit" x="397" y="200"/><use href="#threadUnit" x="429" y="203"/><use href="#threadUnit" x="461" y="207"/><use href="#threadUnit" x="493" y="211"/><use href="#threadUnit" x="525" y="215"/><use href="#threadUnit" x="557" y="217"/><use href="#threadUnit" x="589" y="217"/><use href="#threadUnit" x="621" y="214"/></g>
<path id="inkArc" d="M264 155q110-41 229-16 39 6 122 10m-231-44 28-6 22 3m139 12 26 6-31 1" opacity=".5" fill="none" stroke="#e9c598" stroke-width="1.9" stroke-linecap="round"/>
<g id="needleDust" fill="none" stroke="#ffe2a0" stroke-width="2.1" stroke-linecap="round"><path d="M218 164l-14-12m29 6-5-18m26 30 9-12m358 1 14-14m10 30 14-5m-9-20 12-12"/></g>
<path d="M199 321H701" stroke="#564759" stroke-width="5"/><path id="band" d="M450 321h1" stroke="#e7b77c" stroke-width="5" stroke-linecap="round"/><path d="M199 317v9m50-8v6m50-6v6m50-6v6m50-6v6m50-7v9m50-8v6m50-6v6m50-6v6m50-6v6m51-8v9" stroke="#dcc1a6" stroke-width="1.3"/>
<rect width="900" height="360" fill="url(#grain)"/>
</svg></figure>
<fieldset aria-describedby="hint"><legend>SAFE WIND BAND</legend>
<div><div class="read"><label for="low">Lower bound</label><output id="low-out" for="low">18%</output></div><input type="range" id="low" min="0" max="100" value="18"></div>
<div><div class="read"><label for="high">Upper bound</label><output id="high-out" for="high">65%</output></div><input type="range" id="high" min="0" max="100" value="65"></div>
</fieldset>
<p class="hint" id="hint">Set both limits. The bolts move with the bounds and the fabric stretches between them.</p>`;
export class SeamWindow extends Base{
  static observedAttributes=['low','high','disabled'];
  #patching=false;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    root.innerHTML=markup;
    for(const edge of ['low','high']){
      const control=root.getElementById(edge);
      control.addEventListener('input',()=>{
        const before=this.value;
        const next=normalizeSpan(edge==='low'?control.value:before.low,edge==='high'?control.value:before.high,edge);
        this.value=next;
        if(next.low===before.low&&next.high===before.high) return;
        const figure=root.querySelector('figure');
        figure.classList.remove('tap'); void figure.clientWidth; figure.classList.add('tap');
        this.dispatchEvent(new CustomEvent('kitewright-change',{detail:{value:this.value},bubbles:true,composed:true}));
      });
    }
  }
  connectedCallback(){this.paint();}
  attributeChangedCallback(){if(!this.#patching) this.paint();}
  get value(){return normalizeSpan(this.getAttribute('low'),this.getAttribute('high'));}
  set value(next){
    const {low,high}=normalizeSpan(next?.low,next?.high);
    this.#patching=true;
    this.setAttribute('low',String(low)); this.setAttribute('high',String(high));
    this.#patching=false;
    this.paint();
  }
  get low(){return this.value.low;}
  set low(next){this.value=normalizeSpan(next,this.high,'low');}
  get high(){return this.value.high;}
  set high(next){this.value=normalizeSpan(this.low,next,'high');}
  get disabled(){return this.hasAttribute('disabled');}
  set disabled(next){this.toggleAttribute('disabled',Boolean(next));}
  paint(){
    const root=this.shadowRoot;
    if (!root) return;
    const {low,high}=this.value;
    for (const [id,value] of [['low',low],['high',high]]){
      const control=root.getElementById(id);
      control.value=String(value); control.disabled=this.disabled;
      control.setAttribute('aria-valuetext',value+' percent');
      root.getElementById(id+'-out').textContent=value+'%';
    }
    root.querySelector('[data-caption]').textContent='SAFE BAND / '+low+'–'+high+'%';
    const span=high-low, midpoint=(low+high)/2;
    root.getElementById('lowJaw').style.transform='translateX('+((low-18)*.55)+'px)';
    root.getElementById('highJaw').style.transform='translateX('+((high-65)*.55)+'px)';
    for(const id of ['weave','topCloth','backCloth','strandTension']){
      root.getElementById(id).style.transform='translateX('+((midpoint-41.5)*.67)+'px) scale('+(.9+span*.0023)+','+(1.13-span*.0028)+')';
    }
    root.getElementById('inkArc').style.transform='translateX('+((midpoint-41.5)*.4)+'px) scaleY('+(1+span*.006)+')';
    root.getElementById('inkArc').style.opacity=String(.25+span*.005);
    root.getElementById('band').setAttribute('d','M'+(199+5.02*low)+' 321H'+(199+5.02*high));
  }
}
if (globalThis.customElements && !customElements.get('kw-seam-window'))
  customElements.define('kw-seam-window',SeamWindow);
