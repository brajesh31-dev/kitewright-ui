const Base = globalThis.HTMLElement ?? class {};
const markup = `
<style>
:host{display:block;color:#f4e7c9;font:15px/1.5 system-ui,sans-serif;--kw-glow:#f0ab69}
*{box-sizing:border-box}.plate{position:relative;isolation:isolate;overflow:hidden;border:1px solid #59627b;border-radius:3px;background:#182542}
svg{display:block;width:100%;height:auto} .eyebrow{position:absolute;inset:10px 14px auto;display:flex;justify-content:space-between;gap:10px;color:#f2dcad;font:600 10px ui-monospace,monospace;letter-spacing:.1em;text-shadow:0 1px 2px #151925;pointer-events:none}
fieldset{min-width:0;margin:0;padding:12px 0 0;border:0;display:flex;align-items:center;justify-content:space-between;gap:8px 16px;flex-wrap:wrap}label{display:flex;align-items:center;gap:10px;cursor:pointer;min-height:44px}input{accent-color:var(--kw-glow);width:21px;height:21px;margin:0}input:focus-visible{outline:2px solid #fff1b6;outline-offset:4px}output{color:#f7c48c;font:600 .85em ui-monospace,monospace}.help{color:#bcc8e0;margin:0;font-size:.84em}
#light,#warm,#flame,#beacon{opacity:0;transition:opacity .45s ease 80ms}#shutter{transform-origin:497px 120px;transition:transform .48s cubic-bezier(.2,.77,.27,1.14)}.plate.on #light{opacity:.87}.plate.on #warm{opacity:1}.plate.on #flame{opacity:1}.plate.on #beacon{opacity:.48}.plate.on #shutter{transform:rotate(-25deg) translate(-5px,-5px)}.plate:has(input:focus-visible){outline:none}
@media(prefers-reduced-motion:reduce){#light,#warm,#flame,#beacon,#shutter{transition:none!important}}
</style>
<figure class="plate" style="margin:0">
<div class="eyebrow" aria-hidden="true"><span>FIG. 04 · ROOFTOP SIGNAL</span><span data-caption>SHUTTER / CLOSED</span></div>
<svg viewBox="0 0 900 360" role="img" aria-label="A rooftop signal lamp with a swinging brass shutter">
<defs>
<linearGradient id="night" x1=".2" x2=".65" y2="1"><stop stop-color="#141c3b"/><stop offset="1" stop-color="#625975"/></linearGradient>
<linearGradient id="metal" x2="1" y2=".7"><stop stop-color="#4e3a46"/><stop offset=".4" stop-color="#bc8d69"/><stop offset=".7" stop-color="#6d4b53"/><stop offset="1" stop-color="#362e45"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#ffcf79" stop-opacity=".78"/><stop offset=".42" stop-color="#f9a858" stop-opacity=".36"/><stop offset="1" stop-color="#f5814c" stop-opacity="0"/></radialGradient>
<radialGradient id="glass" cx=".48" cy=".73"><stop stop-color="#fff2ae"/><stop offset=".36" stop-color="#f3ad68"/><stop offset="1" stop-color="#aa5752"/></radialGradient>
<pattern id="grain" width="15" height="9" patternUnits="userSpaceOnUse"><path d="M1 3h5m4 5h4" stroke="#e7b99a" stroke-width=".43" opacity=".26"/><circle cx="13" cy="1" r=".5" fill="#edc8a3" opacity=".32"/></pattern>
<pattern id="tiles" width="32" height="14" patternUnits="userSpaceOnUse"><path d="M0 13h31M0 14 12 0m7 14L30 0" fill="none" stroke="#a58b8d" stroke-width=".65" opacity=".56"/></pattern>
</defs>
<path d="M0 0H900V360H0Z" fill="url(#night)"/>
<circle cx="713" cy="86" r="33" fill="#d2a38e" opacity=".75"/><circle cx="725" cy="79" r="29" fill="#242c4a"/>
<path d="M0 178Q145 124 235 174T449 175Q537 138 660 145Q511 174 464 191T255 204Q106 162 0 197ZM585 130q112-25 288-13l-60 5q-145 0-228 8" fill="#ad88a4" opacity=".29"/>
<g fill="#eed5aa" opacity=".71"><circle cx="145" cy="56" r="1.3"/><circle cx="306" cy="100" r="1.45"/><circle cx="838" cy="63" r="1.6"/><circle cx="631" cy="106" r="1.05"/><path d="M781 100h8m-4-4v8M226 80h6m-3-3v6" stroke="#eed5aa" stroke-width=".65"/></g>
<path d="M0 264 67 216 113 237 179 205 223 236 283 207 324 218 383 203 426 249 491 208 537 237 576 210 611 213 657 184 726 216 794 181 843 229 900 189v171H0Z" fill="#494660"/>
<g stroke="#8e798b" stroke-width="1" fill="#33384f"><path d="M22 310v-49l43-30 47 34v45zM118 315v-44l35-24 38 16v50ZM679 323v-74l42-24 48 29v62ZM774 316v-51l37-31 62 29v52ZM631 323v-51l24-11 23 11v54Z"/><path d="M55 238v-26m-13 9 13-5 12 4m772 24v-52m-17 17 16-6 16 6" fill="none"/></g>
<path d="M60 268h8v13h-8zm91 4h7v11h-7zm564-21h9v16h-9zm88 13h9v15h-9zM817 265h7v14h-7z" fill="#d7967a" opacity=".73"/>
<path d="M0 300 198 269 391 295 606 267l294 42v51H0Z" fill="#30354e" stroke="#b0898a" stroke-width="2"/>
<path d="M0 300 198 269 391 295 606 267l294 42v51H0Z" fill="url(#tiles)"/>
<path d="M0 342h900v18H0z" fill="#232741"/><path d="M0 346H900" stroke="#6a5d73" stroke-width="2"/>
<ellipse id="light" cx="455" cy="191" rx="249" ry="166" fill="url(#halo)"/>
<g id="beacon" fill="none" stroke="#f1af75" stroke-linecap="round"><path d="M604 136l100-21m-83 46 119-8m-117 27 75 2m-385-49-93-23m102 49-124-9m119 30-71 5" stroke-width="1.6"/><path d="M710 114l31-6m10 44h25m-568-46-29-8m27 89-44 4" stroke-width=".8"/></g>
<path d="M359 331l31-83 119-1 39 83z" fill="#352e47" stroke="#aa7869" stroke-width="3"/>
<path d="M378 324l21-61 106-.7 27 60z" fill="#73525d"/><path d="M373 325h154m-138-28 130-3m-12 9-114 5m82 12h39" stroke="#d29979" stroke-width="1.1" opacity=".63"/>
<path d="M350 257h199l-15 15H366z" fill="url(#metal)" stroke="#2e283d" stroke-width="3"/>
<path d="M380 111 359 251h183L519 111Z" fill="url(#metal)" stroke="#312438" stroke-width="4"/>
<path d="M392 122 375 242h153L507 122Z" fill="#372d43" stroke="#e1a17b" stroke-width="2"/>
<path id="warm" d="M393 126 378 239h145l-19-113z" fill="url(#glass)"/>
<path d="M415 136 406 236m68-101 7 98m-99-29h141M389 166h125" stroke="#312d46" opacity=".66" stroke-width="2.3"/>
<g id="flame"><path d="M426 228q-10-14-4-27 1 7 9 10l4-16q12-10 14-31 18 27 12 43 11-4 9-18 17 20 4 39z" fill="#ec783f" stroke="#ffe48f" stroke-width="3"/><path d="M444 226q-3-12 7-28 9 14 7 28z" fill="#fff3ad"/><path d="M405 146l8-11m74 9 9-8m-110 91h118" stroke="#fff3ad" stroke-linecap="round" stroke-width="1.5" opacity=".73"/></g>
<g id="shutter"><path d="M502 118l20 5 22 127-29 2-19-126z" fill="url(#metal)" stroke="#372537" stroke-width="3"/><path d="M506 131l16 107m-8-109 20 108" stroke="#edb581" opacity=".59" stroke-width="1.2"/><circle cx="503" cy="123" r="5" fill="#4b334b" stroke="#d59e76" stroke-width="2"/></g>
<path d="M363 113l14-15 41-17 8-32h43l12 32 38 13 22 19z" fill="url(#metal)" stroke="#33283c" stroke-width="4"/>
<path d="M367 113h170m-148-4 43-21h43l41 20m-83-43h27M450 47V29" fill="none" stroke="#e8b284" stroke-width="1.8"/>
<path d="M365 116h173" stroke="#362841" stroke-width="5"/>
<circle cx="450" cy="27" r="7" fill="#51374e" stroke="#d6a77d" stroke-width="2"/>
<rect width="900" height="360" fill="url(#grain)" pointer-events="none"/>
</svg></figure>
<fieldset aria-label="Rooftop signal lamp">
<label><input type="checkbox" role="switch" aria-describedby="hint"> Light the lantern</label><output>Dark</output>
<p class="help" id="hint">The shutter opens and a warm signal appears across the rooftops.</p>
</fieldset>`;
/** Interpret the presence of a native-style boolean attribute. */
export const isCheckedAttribute = attribute => attribute !== null;
export class LanternSwitch extends Base {
  static observedAttributes = ['checked', 'disabled'];
  constructor() {
    super();
    const root = this.attachShadow({mode:'open'});
    root.innerHTML = markup;
    this.control = root.querySelector('input');
    this.control.addEventListener('change', () => {
      this.checked = this.control.checked;
      this.dispatchEvent(new CustomEvent('kitewright-change', {detail:{value:this.checked}, bubbles:true, composed:true}));
    });
  }
  connectedCallback() { this.paint(); }
  attributeChangedCallback() { this.paint(); }
  get checked() { return this.hasAttribute('checked'); }
  set checked(next) { this.toggleAttribute('checked', Boolean(next)); }
  get value() { return this.checked; }
  set value(next) { this.checked = next; }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(next) { this.toggleAttribute('disabled', Boolean(next)); }
  paint() {
    if (!this.control) return;
    const checked = isCheckedAttribute(this.getAttribute('checked'));
    this.control.checked = checked;
    this.control.disabled = this.disabled;
    this.shadowRoot.querySelector('.plate').classList.toggle('on', checked);
    this.shadowRoot.querySelector('output').textContent = checked ? 'Lit' : 'Dark';
    this.shadowRoot.querySelector('[data-caption]').textContent = checked ? 'SHUTTER / OPEN' : 'SHUTTER / CLOSED';
  }
}
if (globalThis.customElements && !customElements.get('kw-lantern-switch'))
  customElements.define('kw-lantern-switch', LanternSwitch);
