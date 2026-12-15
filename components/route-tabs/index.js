const routes = [
 {id:'ridge', name:'West Ridge', bearing:'275°', note:'Open above the chimneys; steady crosswind along the ridge.', d:'M95 270C147 229 166 239 190 192S258 125 325 91', target:[325,91], color:'#f5b980'},
 {id:'canal', name:'Canal Bend', bearing:'110°', note:'Lower approach, then a turn across the stone bridge.', d:'M95 270C211 288 250 223 320 224s97-29 138-75', target:[458,149], color:'#f6d693'},
 {id:'orchard', name:'Orchard Gap', bearing:'023°', note:'A sheltered lee route through the gap between orchards.', d:'M95 270C199 232 188 173 249 163s119 34 171-49s96-33 124-55', target:[544,59], color:'#c7e4d0'}
];
export function routeId(value){return routes.some(x=>x.id===value)?value:routes[0].id;}
const art = `<svg viewBox="0 0 640 324" aria-hidden="true">
<defs><pattern id="graph" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" stroke="#ddbb86" opacity=".19" fill="none"/></pattern>
<pattern id="shave" width="11" height="8" patternUnits="userSpaceOnUse"><path d="M1 2h3m4 4h2" stroke="#f4c98e" opacity=".25" stroke-width=".55"/></pattern>
<radialGradient id="glow"><stop stop-color="#ffe4a2" stop-opacity=".52"/><stop offset="1" stop-color="#f8c888" stop-opacity="0"/></radialGradient>
<linearGradient id="map" x2="1" y2="1"><stop stop-color="#403952"/><stop offset=".58" stop-color="#2f3653"/><stop offset="1" stop-color="#222b43"/></linearGradient>
<g id="tree"><path d="M0 10V-7m-7 5L0-13 7-2m-9 5L0-8 9 3" fill="none" stroke="#acb8a1" stroke-width="1.5"/></g>
<g id="roof"><path d="M0 0l10-7L21 0v11H0z" fill="#563e53" stroke="#cca58c" stroke-width="1"/><path d="M6 5h3m6 0h3" stroke="#edb175"/></g></defs>
<rect width="640" height="324" rx="4" fill="#1c2233"/><path d="M29 31H601v262H29z" fill="url(#map)" stroke="#986e67" stroke-width="1.4"/>
<path d="M29 31H601v262H29z" fill="url(#graph)"/><path d="M29 31H601v262H29z" fill="url(#shave)" opacity=".65"/>
<path d="M30 202Q138 202 181 135T327 31H30Z" fill="#75607c" opacity=".65"/>
<path d="M31 187q109 3 145-65T308 34M31 172q107 2 140-65T281 34M31 155q89 5 132-64T239 34M31 138q84-2 130-64T204 34M31 121q86-4 116-64M31 99q61-5 97-57" fill="none" stroke="#df9d8a" stroke-width="1" opacity=".51"/>
<path d="M33 284C122 294 198 251 266 256S365 259 411 211 496 191 552 174 573 153 602 134" fill="none" stroke="#4d526d" stroke-width="34"/>
<path d="M33 284C122 294 198 251 266 256S365 259 411 211 496 191 552 174 573 153 602 134" fill="none" stroke="#718da5" stroke-width="8"/>
<path d="M33 283C122 293 198 250 266 255S365 258 411 210 496 190 552 173 573 152 602 133" fill="none" stroke="#c9b1a1" stroke-width="1" stroke-dasharray="2 14" opacity=".7"/>
<path d="M303 250l9-21h13l-9 23m-8-10h17" stroke="#ddbe88" fill="#6e5b6f" stroke-width="2"/>
<path d="M396 84q36-52 127-45t62 65q-23 23-74 11t-79 30q-40 10-36-61z" fill="#536875" opacity=".7" stroke="#829183"/>
<path d="M432 136q49-48 91-28t68-11M421 128q57-50 108-33t70-11" fill="none" stroke="#a2b19f" opacity=".4"/>
<g opacity=".75"><use href="#tree" x="454" y="87"/><use href="#tree" x="471" y="73"/><use href="#tree" x="480" y="96"/><use href="#tree" x="491" y="79"/><use href="#tree" x="515" y="85"/><use href="#tree" x="532" y="101"/><use href="#tree" x="551" y="83"/><use href="#tree" x="569" y="93"/><use href="#tree" x="414" y="110"/></g>
<g><use href="#roof" x="64" y="227"/><use href="#roof" x="90" y="222"/><use href="#roof" x="120" y="228"/><use href="#roof" x="76" y="247"/><use href="#roof" x="104" y="247"/><use href="#roof" x="132" y="244"/></g>
<g fill="#eed4b3" font-size="9" font-family="monospace" letter-spacing="1.2"><text x="81" y="65">WEST RIDGE</text><text x="419" y="278">STONE CANAL</text><text x="479" y="132">ORCHARD GAP</text><text x="47" y="312">FIELD SHEET / 04.2</text><text x="541" y="312">K.W. SURVEY</text></g>
<g transform="translate(563 241)" stroke="#dfb981" fill="none"><circle r="26"/><circle r="19" opacity=".6"/><path d="M0-20 4-3l16 3L4 3 0 20l-4-17-16-3 16-3Z" fill="#6c5265"/><path d="M0-15L5 5 0 3 -5 5Z" fill="#f5c98f"/><path d="M0-26v-4m26 30h4m-30 26v4m-26-30h-4"/></g>
<circle id="light" cx="325" cy="91" r="82" fill="url(#glow)"/>
<path id="routeShadow" fill="none" stroke="#211a37" stroke-width="5" stroke-linecap="round"/>
<path id="route" fill="none" stroke="#f5b980" stroke-width="2.8" stroke-linecap="round"/>
<circle cx="95" cy="270" r="4" fill="#25243a" stroke="#efbf8b" stroke-width="2"/>
<g id="target" stroke="#ffedbe" fill="none"><circle r="9" opacity=".28"/><circle r="5" fill="#563c55" stroke-width="1.6"/><path d="M-15 0h5m20 0h5M0-15v5m0 20v5" opacity=".65"/></g>
</svg>`;
const html = `<style>
:host{display:block;color:#f3dec0;font:14px system-ui}:host([hidden]){display:none}*{box-sizing:border-box}
figure{margin:0}svg{width:100%;display:block;max-width:100%;aspect-ratio:640/324}
[role="tablist"]{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 7px}
button{border:1px solid #635873;background:#2a2f44;color:#f7dbb5;padding:10px 11px;font:600 12px monospace;cursor:pointer}
button[aria-selected="true"]{background:#edbf93;color:#352238;border-color:#edbf93}
button:focus-visible,[role=tabpanel]:focus-visible{outline:2px solid #fae8aa;outline-offset:3px}
[role=tabpanel]{background:#25283d;border-left:2px solid #bd8274;padding:8px 10px;min-height:40px;font-size:13px}
b{font:700 11px monospace;color:#edbb92;margin-right:.7em}
</style><figure>${art}</figure><div role="tablist" aria-label="Flight routes">${routes.map(r=>`<button type="button" role="tab" id="tab-${r.id}" data-route="${r.id}" aria-controls="panel-${r.id}">${r.name}</button>`).join('')}</div>
${routes.map(r=>`<div role="tabpanel" id="panel-${r.id}" aria-labelledby="tab-${r.id}" tabindex="0"><b>${r.bearing}</b>${r.note}</div>`).join('')}`;
const ElementBase=globalThis.HTMLElement??class {};

export class KitewrightRouteTabs extends ElementBase {
 static observedAttributes=['value'];
 #ready=false;
 #animations=[];
 constructor(){super();if(this.attachShadow)this.attachShadow({mode:'open'});}
 connectedCallback(){
  if(this.#ready){this.#sync();return;}
  this.shadowRoot.innerHTML=html;this.#ready=true;
  this.shadowRoot.querySelector('[role=tablist]').addEventListener('click',e=>{const id=e.target.closest('button')?.dataset.route;if(id)this.#select(id,true);});
  this.shadowRoot.querySelector('[role=tablist]').addEventListener('keydown',e=>{
   const tabs=[...this.shadowRoot.querySelectorAll('[role=tab]')],i=tabs.indexOf(e.target);if(i<0)return;
   const keys={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2};
   if(!Object.hasOwn(keys,e.key))return;e.preventDefault();const next=tabs[keys[e.key]];next.focus();this.#select(next.dataset.route,true);
  });
  this.#sync();
 }
 disconnectedCallback(){for(const a of this.#animations)a.cancel();this.#animations=[];}
 attributeChangedCallback(){if(this.#ready)this.#sync(true);}
 get value(){return routeId(this.getAttribute('value'));}
 set value(value){this.setAttribute('value',routeId(value));}
 #select(id,notify){if(id===this.value)return;this.value=id;if(notify)this.dispatchEvent(new CustomEvent('kitewright-change',{bubbles:true,composed:true,detail:{value:this.value}}));}
 #sync(animated=false){
  const root=this.shadowRoot, selection=routes.find(x=>x.id===this.value);
  for(const btn of root.querySelectorAll('[role=tab]')){const current=btn.dataset.route===selection.id;btn.setAttribute('aria-selected',String(current));btn.tabIndex=current?0:-1;root.getElementById(btn.getAttribute('aria-controls')).hidden=!current;}
  for(const a of this.#animations)a.cancel();this.#animations=[];
  const route=root.getElementById('route'), shadow=root.getElementById('routeShadow'), t=root.getElementById('target'), light=root.getElementById('light');
  route.setAttribute('d',selection.d);shadow.setAttribute('d',selection.d);route.setAttribute('stroke',selection.color);
  const [x,y]=selection.target;t.setAttribute('transform',`translate(${x} ${y})`);light.setAttribute('cx',x);light.setAttribute('cy',y);
  if(animated&&typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&route.animate){
   const length=route.getTotalLength();
   this.#animations=[route.animate([{strokeDasharray:String(length),strokeDashoffset:String(length)},{strokeDasharray:String(length),strokeDashoffset:'0'}],{duration:470,easing:'cubic-bezier(.19,.8,.26,1)'}),shadow.animate([{opacity:0},{opacity:0,offset:.35},{opacity:1}],520),t.animate([{opacity:0},{opacity:0,offset:.6},{opacity:1,offset:.82},{opacity:.64,offset:.89},{opacity:1}],600),light.animate([{opacity:.12},{opacity:.23,offset:.35},{opacity:1}],530)];
  }
 }
}
if(globalThis.customElements&&!customElements.get('kw-route-tabs'))customElements.define('kw-route-tabs',KitewrightRouteTabs);
