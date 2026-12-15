const Base = globalThis.HTMLElement ?? class {};
export const sails = Object.freeze([
  Object.freeze({id:'persimmon', name:'Persimmon', paper:'#e19668', light:'#ffd496', shadow:'#894a59', thread:'#f4c382', room:'#b97161'}),
  Object.freeze({id:'indigo', name:'Indigo', paper:'#526f9e', light:'#abcae6', shadow:'#38466e', thread:'#cfab8c', room:'#687ca5'}),
  Object.freeze({id:'mulberry', name:'Mulberry', paper:'#e3c8ab', light:'#fff1c7', shadow:'#a18087', thread:'#b46052', room:'#c5a582'}),
  Object.freeze({id:'pine', name:'Pine', paper:'#799487', light:'#c8d8a6', shadow:'#415d5a', thread:'#dbc896', room:'#689084'}),
]);
export const validSail = value => sails.some(item=>item.id===value) ? value : sails[0].id;
const markup = `
<style>
:host{display:block;color:#f4e7c9;font:15px/1.5 system-ui,sans-serif;--paper:#e19668;--paper-light:#ffd496;--paper-shadow:#894a59;--thread:#f4c382;--room:#b97161}
*{box-sizing:border-box}.plate{margin:0;position:relative;overflow:hidden;border:1px solid #59627b;border-radius:3px;background:#263450;isolation:isolate}
svg{display:block;width:100%;height:auto}.label{position:absolute;inset:10px 14px auto;display:flex;justify-content:space-between;gap:10px;color:#f2dcad;font:600 10px ui-monospace,monospace;letter-spacing:.1em;text-shadow:0 1px 2px #151925;pointer-events:none}
fieldset{border:0;padding:10px 0 0;margin:0;min-width:0}legend{padding-top:10px;color:#f7c48c;font:600 .79em ui-monospace,monospace;letter-spacing:.1em}.choices{display:flex;gap:7px;flex-wrap:wrap}label{display:flex;min-height:44px;gap:7px;align-items:center;padding:5px 9px 5px 7px;border:1px solid #746d67;border-radius:2px;background:#282a35;cursor:pointer}label:has(:checked){color:#fff1c9;border-color:#ddaa7e;background:#393548}.choices i{width:13px;height:13px;border:1px solid #f1dfb4;border-radius:2px;background:var(--chip);flex:none}input{accent-color:#efaa67;min-width:15px;width:15px;margin:0}input:focus-visible{outline:2px solid #fff1b6;outline-offset:3px}output{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}.help{color:#bcc8e0;margin:9px 0 0;font-size:.84em}
#paperLight{stop-color:var(--paper-light)}#paperMain{stop-color:var(--paper)}#paperShadow{stop-color:var(--paper-shadow)}#ambientTint{stop-color:var(--room)}#stitch{stroke:var(--thread)}
#paperLight,#paperMain,#paperShadow,#ambientTint,#stitch{transition:stop-color .31s ease,stroke .31s ease}
#sail,#glint,#lines{transform-box:view-box;transform-origin:446px 179px}.turn #sail{animation:turn .69s cubic-bezier(.19,.72,.28,1) both}.turn #glint{animation:sweep .56s ease-out both}.turn #lines{animation:flecks .58s ease-out both}
@keyframes turn{0%{transform:scaleX(1)}12%{transform:rotate(-4deg) scaleX(.96)}37%{transform:rotate(3deg) scaleX(.87)}63%{transform:rotate(-1deg) scaleX(1.04)}100%{transform:scaleX(1)}}@keyframes sweep{0%,100%{opacity:0}30%{opacity:.54;transform:translateX(-54px)}75%{opacity:.2;transform:translateX(54px)}}@keyframes flecks{0%,100%{opacity:0}43%{opacity:.63;transform:scale(1.06)}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
<figure class="plate"><span class="label" aria-hidden="true"><span>FIG. 02 · PAPER LAYUP</span><span data-plate>01 / PERSIMMON</span></span>
<svg viewBox="0 0 900 360" role="img" aria-label="A paper sail and bamboo ribs on a rooftop design table">
<defs>
<linearGradient id="sky" x2=".37" y2="1"><stop stop-color="#232946"/><stop offset="1" stop-color="#8c7491"/></linearGradient>
<linearGradient id="desk" x2=".8" y2="1"><stop stop-color="#473c58"/><stop offset="1" stop-color="#342a42"/></linearGradient>
<linearGradient id="paper" x1=".15" y1=".1" x2=".8" y2="1"><stop id="paperLight"/><stop id="paperMain" offset=".52"/><stop id="paperShadow" offset="1"/></linearGradient>
<radialGradient id="halo"><stop id="ambientTint" stop-opacity=".64"/><stop offset="1" stop-color="#9290a3" stop-opacity="0"/></radialGradient>
<pattern id="fibers" width="16" height="11" patternUnits="userSpaceOnUse"><path d="M0 7q5-3 10 0m0-5h6m-4 7h3" fill="none" opacity=".42" stroke="#fff0c2" stroke-width=".46"/><path d="M2 2h3m8 6h1" stroke="#704856" opacity=".44" stroke-width=".6"/></pattern>
<pattern id="tablecloth" width="37" height="23" patternUnits="userSpaceOnUse"><path d="M0 23 37 0M0 0l37 23" fill="none" stroke="#d18a78" stroke-width=".42" opacity=".49"/><circle cx="18.5" cy="11.5" r="2.2" fill="none" stroke="#e5a98c" stroke-width=".37"/></pattern>
<pattern id="quiet" width="22" height="19" patternUnits="userSpaceOnUse"><path d="M1 2h7m9 10h4m-12 5h2" stroke="#f6c9a1" stroke-width=".52" opacity=".2"/></pattern>
<clipPath id="sailCut"><path d="M426 56q113 32 197 77l-68 98-106 83-142-94-69-76Q348 98 426 56Z"/></clipPath>
</defs>
<path d="M0 0h900v360H0z" fill="url(#sky)"/>
<circle cx="706" cy="80" r="29" fill="#eac295" opacity=".7"/><path d="M12 86q116-20 198-5t156 3q-65 15-163 8t-191-6m532-21q124-25 275-11l-19 5q-175-3-256 6" fill="#d6a3a2" opacity=".29"/>
<path d="M0 228 97 164 153 198 210 160 283 183 345 148 414 183 479 142 537 190 606 151 691 178 751 144 809 182 900 145v215H0Z" fill="#555473"/><path d="M0 234 158 203l67 23 97-21 103 23 134-32 117 24 81-24 143 9v155H0Z" fill="#3f455f"/>
<path d="M14 217l33-22 42 18v16H14Zm110 4 35-16 50 19v15h-85zm583-4 37-29 37 20v19h-74zm96-7 35-21 34 16v22h-69z" fill="#564d65" stroke="#8e7281" stroke-width="1.2"/>
<path d="M0 263 195 211 705 210l195 28v122H0Z" fill="url(#desk)" stroke="#9d7980" stroke-width="2"/><path d="M0 263 195 211 705 210l195 28v122H0Z" fill="url(#tablecloth)"/>
<ellipse cx="448" cy="222" rx="270" ry="134" fill="url(#halo)"/><ellipse cx="454" cy="255" rx="216" ry="62" fill="#262039" opacity=".51"/>
<g stroke="#372b47" stroke-width="2"><path d="M132 235l50-19 61 21-22 46-58 15z" fill="#c09081"/><path d="M130 227l52-18 61 20-22 44-60 16z" fill="#ad7683"/><path d="M130 219l51-20 62 23-22 43-61 17z" fill="#cea987"/><path d="M143 225l38-13 49 12-12 29-54 16z" fill="url(#fibers)" stroke="#e7c69d" stroke-width="1"/></g>
<g transform="translate(732 254) rotate(-13)" fill="none"><ellipse rx="31" ry="18" fill="#806070" stroke="#d8a182" stroke-width="3"/><ellipse cy="12" rx="31" ry="18" fill="#8d6974" stroke="#c49b88" stroke-width="2"/><path d="M-31 0v13m62-14v13M-15 3l30 22m-38-17 32 21m-23-30 32 22m-9-24 19 18" stroke="#f7be98" stroke-width="1.3"/><path d="M19 28q42-1 62 18t-5 26" stroke="#e1ac8b" stroke-width="2"/></g>
<g id="sail">
<path d="M425 64q117 32 203 77l-66 99-111 84-145-96-71-79Q346 109 425 64Z" fill="#2e263d" opacity=".7" transform="translate(5 8)"/>
<path d="M426 56q113 32 197 77l-68 98-106 83-142-94-69-76Q348 98 426 56Z" fill="url(#paper)" stroke="#382940" stroke-width="4"/>
<g clip-path="url(#sailCut)">
<path d="M428 42q89 36 195 91-83 14-156 42L425 149q-111 4-196 0z" fill="var(--paper-light)" opacity=".58"/>
<path d="M445 159q34-12 105-22l75-8-60 113-118 79Z" fill="var(--paper-shadow)" opacity=".55"/>
<path d="M302 210q50-40 123-56l1 57-58 59m112-100q67-1 107 33l-52 42-41-34-19 11" stroke="#fff6cf" stroke-width="1.4" opacity=".56" fill="none"/>
<path d="M388 177q19-8 43-19t46 15q-24-2-36 13t-27 11zm44 32q23-11 44-8-19 13-30 29-9-2-14-21z" fill="var(--paper-light)" opacity=".53"/>
<path d="M238 144q85 23 186-13 71 27 199 2M426 56Q408 144 449 314" fill="none" stroke="#503446" stroke-width="4" opacity=".62"/>
<path d="M245 147q125 9 177-10m5-75q-3 99 19 240m-12-162q77 17 181-3" fill="none" stroke="#ffe3a2" stroke-width="1.2" opacity=".8"/>
<path id="stitch" d="M421 67q91 29 188 69l-61 88-98 79-137-91-62-66q107-45 170-79z" fill="none" stroke-width="2.1" stroke-dasharray="4 5"/>
<path d="M232 48h407v279H232z" fill="url(#fibers)"/>
<path id="glint" d="M450 4l37-5-66 340-40 5Z" fill="#fff6ce" opacity="0"/>
</g><circle cx="425" cy="132" r="5.5" fill="#5b3547" stroke="#f4c597" stroke-width="2"/>
</g>
<g id="lines" fill="none" stroke="#f7c18d" opacity="0" stroke-width="1.8"><path d="M240 98l-31-15m37 10-15-15m-17 64-35-3m445-42 24-22m-5 48 28-9m-24 29 32-3m-326 137-11 14m181-20 16 7"/></g>
<rect width="900" height="360" fill="url(#quiet)"/>
</svg></figure>
<fieldset><legend>Sail paper</legend><div class="choices"></div></fieldset>
<output aria-live="polite"></output>
<p class="help">Choose a finish to change the sail, stitch contrast, and reflected light.</p>`;
export class SailSwatch extends Base {
  static observedAttributes = ['value','disabled'];
  constructor(){
    super();
    const root = this.attachShadow({mode:'open'});
    root.innerHTML = markup;
    for (const item of sails) {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type='radio'; radio.name='sail'; radio.value=item.id;
      const sample = document.createElement('i');
      sample.setAttribute('aria-hidden','true'); sample.style.setProperty('--chip',item.paper);
      label.append(radio,sample,document.createTextNode(item.name));
      root.querySelector('.choices').append(label);
      radio.addEventListener('change',()=>{
        if (!radio.checked) return;
        this.value=radio.value;
        root.querySelector('.plate').classList.remove('turn');
        // Reset only on user input so the same sequence can restart rapidly without an idle loop.
        void root.querySelector('.plate').clientWidth;
        root.querySelector('.plate').classList.add('turn');
        this.dispatchEvent(new CustomEvent('kitewright-change',{detail:{value:this.value},bubbles:true,composed:true}));
      });
    }
  }
  connectedCallback() { this.paint(); }
  attributeChangedCallback() { this.paint(); }
  get value() { return validSail(this.getAttribute('value')); }
  set value(next) { this.setAttribute('value',validSail(next)); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(next) { this.toggleAttribute('disabled',Boolean(next)); }
  paint() {
    if (!this.shadowRoot) return;
    const index=sails.findIndex(item=>item.id===this.value);
    const item=sails[index];
    const plate=this.shadowRoot.querySelector('.plate');
    Object.entries({'paper':item.paper,'paper-light':item.light,'paper-shadow':item.shadow,'thread':item.thread,'room':item.room})
      .forEach(([key,value])=>plate.style.setProperty('--'+key,value));
    plate.querySelector('[data-plate]').textContent=String(index+1).padStart(2,'0')+' / '+item.name.toUpperCase();
    this.shadowRoot.querySelector('output').textContent=item.name;
    for(const radio of this.shadowRoot.querySelectorAll('input')){
      radio.checked=radio.value===item.id;
      radio.disabled=this.disabled;
    }
  }
}
if (globalThis.customElements && !customElements.get('kw-sail-swatch'))
  customElements.define('kw-sail-swatch',SailSwatch);
