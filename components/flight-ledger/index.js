export function parseDate(value){
 if(typeof value!=='string')return '';
 const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
 if(!match)return '';
 const [,yr,mo,da]=match,y=Number(yr),m=Number(mo),d=Number(da);
 if(y<1||m<1||m>12)return '';
 const feb=y%4===0&&(y%100!==0||y%400===0)?29:28;
 return d>=1&&d<=[31,feb,31,30,31,30,31,31,30,31,30,31][m-1]?value:'';
}
const month=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const css=`
:host{display:block;color:#fae0a7;font:600 11px/1.4 ui-monospace,monospace;color-scheme:dark;--paper:#f1cc91}
*{box-sizing:border-box}
.stage{overflow:hidden;border:1px solid #7b7381;border-radius:3px;background:#1d253b;position:relative}
.stage>svg{display:block;width:100%;height:auto}
.label{position:absolute;left:13px;top:10px;color:#f4d6a2;text-shadow:0 1px 5px #231e29;letter-spacing:.11em;}
.controls{margin-top:8px;display:flex;flex-wrap:wrap;align-items:end;gap:7px;justify-content:space-between}
label{display:grid;gap:3px;min-width:149px;color:#edcfa3}
input,button{min-height:40px;border:1px solid #806978;border-radius:2px;background:#252434;color:#ffefc8;font:600 13px ui-monospace,monospace;padding:7px 9px}
button{cursor:pointer}button:disabled{opacity:.5;cursor:not-allowed}input:focus-visible,button:focus-visible{outline:2px solid #ffdfac;outline-offset:2px}
#status{flex:1 1 100%;font:500 11px/1.4 system-ui,sans-serif;color:#c5c9dd;margin:3px 0 0;min-height:1.3em}
.press{transform-origin:383px 86px}.ink{transform-origin:286px 136px}.flare{opacity:0;transform-origin:286px 136px}
.stage.stamping .press{animation:press .58s cubic-bezier(.24,.77,.22,1)}
.stage.stamping .ink{animation:ink .6s ease-out}
.stage.stamping .flare{animation:flare .5s ease-out}
@keyframes press{0%{transform:translate(0,-25px) rotate(-7deg)}32%{transform:translate(-95px,52px) rotate(-13deg) scaleY(.87)}51%{transform:translate(-88px,34px) rotate(-12deg)}100%{transform:none}}
@keyframes ink{0%,28%{opacity:0;transform:scale(.87)}45%{opacity:.9;transform:scale(1.04)}100%{transform:scale(1)}}
@keyframes flare{29%{opacity:0;transform:scale(.78)}41%{opacity:1}100%{opacity:0;transform:scale(1.27)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
const art=`<svg viewBox="0 0 520 270" aria-hidden="true">
<defs>
 <linearGradient id="sky" x2=".04" y2="1"><stop stop-color="#232b4f"/><stop offset="1" stop-color="#aa7d76"/></linearGradient>
 <linearGradient id="desk" x2=".3" y2="1"><stop stop-color="#63556c"/><stop offset="1" stop-color="#382d43"/></linearGradient>
 <linearGradient id="paper" x2=".8" y2="1"><stop stop-color="#fae3ae"/><stop offset="1" stop-color="#d69f70"/></linearGradient>
 <linearGradient id="bronze" x2="1" y2=".1"><stop stop-color="#403148"/><stop offset=".31" stop-color="#82556b"/><stop offset=".56" stop-color="#e0a777"/><stop offset="1" stop-color="#5a3b4f"/></linearGradient>
 <pattern id="fiber" width="13" height="12" patternUnits="userSpaceOnUse"><path d="M1 2h5m1 5h5m-7 3h2" stroke="#624856" opacity=".42" stroke-width=".45"/></pattern>
</defs>
<rect width="520" height="270" fill="url(#sky)"/>
<circle cx="465" cy="73" r="40" fill="#deb187" opacity=".69"/>
<path d="M0 104Q92 89 141 96L0 113Zm332 11q111-26 197-17v9l-76 0zM6 128l178-17" fill="#f3b784" opacity=".31"/>
<path d="M0 159l77-47 53 13 66-44 48 41 76-14 54 27 37-29 74 30 36-12v117H0Z" fill="#77708a"/>
<path d="M0 177l66-29 49 17 50-33 74 38 30-24 72 22 73-19 72 22 34-17v103H0Z" fill="#44475e"/>
<path d="M0 191h520v79H0z" fill="url(#desk)"/><path d="M0 193h520m-520 29q165-15 520 1m-520 27 520-3" fill="none" stroke="#d39879" opacity=".55"/>
<path d="M48 238l65-27 43 21-55 27z" fill="#312535" opacity=".42"/><path d="M48 225l58-26 47 23-57 26z" fill="#8a6368" stroke="#d79470"/><path d="M63 226l46-20 32 17-44 22z" fill="#c99576" stroke="#704759"/>
<path d="M22 239q15 7 33-4m-31 12q13 1 23-4" fill="none" stroke="#b08a7d" opacity=".6"/>
<path d="M139 200l42-99 184-32 53 133-241 60z" fill="#221f32" opacity=".75"/>
<path d="M135 198l45-109 185-31 51 135-237 60z" fill="#6f485e" stroke="#d6a575" stroke-width="2"/>
<path d="M144 192l44-96 172-28 46 117-219 54z" fill="url(#paper)" stroke="#9d6259"/>
<path d="M144 192l44-96 172-28 46 117-219 54z" fill="url(#fiber)" opacity=".65"/>
<path d="M190 99q9 68 1 126m27-31 163-40m-156 55 161-40m-152 52 156-39m-179-4 163-40" fill="none" stroke="#9b615d" stroke-width=".95" opacity=".75"/>
<path d="M209 112l83-14 3 10-89 16z" fill="#aa6d63" opacity=".82"/><path d="M222 127l64-11m-69 19 53-11m-60 22 51-12" fill="none" stroke="#7d5260" opacity=".7"/>
<path d="M183 109v95m-8-87 16-3m-17 20 15-4m-16 22 15-5m-15 23 14-4m-14 20 14-4" fill="none" stroke="#522c4b" stroke-width="2" opacity=".61"/>
<path d="M423 193q21 2 32 17l-15 31-26-16z" fill="#835a62" stroke="#d0a17b" stroke-width="2"/><path d="M426 195l22 15-13 21-17-12z" fill="#302641" opacity=".7"/>
<g class="ink" fill="#813c51" stroke="#8e4053" aria-hidden="true">
 <ellipse cx="287" cy="145" rx="53" ry="30" fill="#ad5467" fill-opacity=".1" transform="rotate(-13 287 145)" stroke-width="2.6" stroke-dasharray="76 4 64 3 44 1 108"/>
 <ellipse cx="287" cy="145" rx="47" ry="25" fill="none" transform="rotate(-13 287 145)" stroke-width="1" opacity=".64" stroke-dasharray="6 .6"/>
 <text id="stamp-date" x="287" y="145" text-anchor="middle" transform="rotate(-13 287 145)" stroke="none" font-family="Georgia,serif" font-size="17" font-weight="700">—</text>
 <text x="287" y="159" text-anchor="middle" transform="rotate(-13 287 145)" stroke="none" letter-spacing="3" font-family="monospace" font-size="7">ROOFTOP DISPATCH</text>
</g>
<g class="flare" fill="#ffdb9c" aria-hidden="true"><path d="M226 142l-20 2 16-7-28-2 28-3zm115-7 21-6-13 1 20-14-26 11zm-79 32-9 10 9-4-5 15 12-17zm53-61 8-14-3 10 12-8-10 15z"/></g>
<g class="press"><path d="M372 80l-21-22q-3-5 2-8l10-7q7-5 11 2l20 22-8 17z" fill="url(#bronze)" stroke="#362b3e" stroke-width="2"/>
<path d="M357 58l10-10m-6 14 8-6" stroke="#f1c687" opacity=".62"/>
<path d="M359 85q13-20 35-19l11 14q-17 19-33 19z" fill="url(#bronze)" stroke="#53334b" stroke-width="2"/><path d="M371 93q16 0 30-16" stroke="#efb083" fill="none"/>
<path d="M374 98q18-5 31-18l8 10q-14 16-33 19z" fill="#ac6672" stroke="#583650"/>
<path d="M381 105q15-2 29-15" fill="none" stroke="#ebae7c" stroke-width="1.1"/>
</g>
<rect width="520" height="270" fill="url(#fiber)" opacity=".42"/>
</svg>`;
const Base=globalThis.HTMLElement??class {};
export class KwFlightLedger extends Base{
 static formAssociated=true;
 static get observedAttributes(){return ['value','min','max','required','disabled'];}
 #current='';#changed=false;#formDisabled=false;#internals;#field;#status;#stage;#stamp;#clear;
 constructor(){
  super();this.#internals=this.attachInternals?.();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${css}</style><div class="stage">${art}<span class="label" aria-hidden="true">FIG. 09 · DISPATCH DATE</span></div><div class="controls"><label for="day">Flight date<input id="day" type="date" aria-describedby="status"></label><button type="button">Clear date</button><p id="status" role="status"></p></div>`;
  this.#field=root.querySelector('input');this.#status=root.getElementById('status');this.#stage=root.querySelector('.stage');this.#stamp=root.getElementById('stamp-date');this.#clear=root.querySelector('button');
  this.#field.addEventListener('input',()=>this.#set(this.#field.value,false,true));
  this.#field.addEventListener('change',()=>this.#set(this.#field.value,true,true));
  this.#clear.addEventListener('click',()=>{if(!this.#current)return;this.#set('',true,true);this.#field.focus();});
 }
 connectedCallback(){if(!this.#changed)this.#current=parseDate(this.getAttribute('value'));this.#sync();}
 attributeChangedCallback(name){if(!this.#field)return;if(name==='value'&&!this.#changed)this.#current=parseDate(this.getAttribute('value'));this.#sync();}
 get value(){return this.#current;}
 set value(v){this.#set(parseDate(v),false,false);}
 get min(){return parseDate(this.getAttribute('min'));}
 set min(v){this.setAttribute('min',parseDate(v));}
 get max(){return parseDate(this.getAttribute('max'));}
 set max(v){this.setAttribute('max',parseDate(v));}
 get disabled(){return this.#formDisabled||this.hasAttribute('disabled');}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 get required(){return this.hasAttribute('required');}
 set required(v){this.toggleAttribute('required',Boolean(v));}
 get validity(){return this.#field.validity;}
 get validationMessage(){return this.#field.validationMessage;}
 checkValidity(){return this.#internals?.checkValidity()??this.#field.checkValidity();}
 reportValidity(){return this.#internals?.reportValidity()??this.#field.reportValidity();}
 formResetCallback(){this.#changed=false;this.#current=parseDate(this.getAttribute('value'));this.#sync();}
 formDisabledCallback(disabled){this.#formDisabled=disabled;this.#sync();}
 formStateRestoreCallback(state){if(typeof state==='string')this.#set(state,false,false);}
 #set(v,commit,input){
  if(input&&this.disabled)return;
  this.#changed=true;this.#current=parseDate(v);this.#sync();
  if(!commit||!this.#field.validity.valid)return;
  if(this.#current){this.#stage.classList.remove('stamping');void this.#stage.offsetWidth;this.#stage.classList.add('stamping');}
  this.dispatchEvent(new CustomEvent('kitewright-change',{bubbles:true,composed:true,detail:{value:this.#current}}));
 }
 #sync(){
  const field=this.#field;
  field.min=this.min;field.max=this.max;field.disabled=this.disabled;field.required=this.required;
  if(field.value!==this.#current)field.value=this.#current;
  const state=field.validity,ok=state.valid;
  this.#clear.disabled=this.disabled||!this.#current;
  const flags={};if(!ok){for(const key of ['badInput','valueMissing','rangeUnderflow','rangeOverflow'])if(state[key])flags[key]=true;}
  this.#internals?.setValidity(flags,ok?'':(field.validationMessage||'Invalid date.'),field);
  this.#internals?.setFormValue(this.disabled||!ok?null:this.#current,this.#current);
  const [y,m,d]=this.#current.split('-');
  this.#stamp.textContent=ok&&y?`${d} ${month[Number(m)-1]} ${y}`:'—';
  this.#status.textContent=!ok?field.validationMessage:y?`Dispatch dated ${d} ${month[Number(m)-1]} ${y}.`:'No dispatch date selected.';
 }
}
if(globalThis.customElements&&!customElements.get('kw-flight-ledger'))customElements.define('kw-flight-ledger',KwFlightLedger);
