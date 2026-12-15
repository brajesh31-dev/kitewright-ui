const tags=['dawn','gull','ember'];
const names={dawn:'Dawn Fold',gull:'Harbor Gull',ember:'Ember Eye'};
const colors={dawn:'#e6b471',gull:'#91b6bd',ember:'#dd8068'};
export function reorder(value,from,to){
 if(!Array.isArray(value)||!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=value.length||to>=value.length||from===to)return value;
 const next=[...value];const [entry]=next.splice(from,1);next.splice(to,0,entry);return next;
}
function parse(value){
 const next=Array.isArray(value)?value.map(x=>String(x).trim()):String(value??'').split(',').map(x=>x.trim());
 return next.length===3&&new Set(next).size===3&&next.every(x=>tags.includes(x))?next:[...tags];
}
const style=`
 :host{display:block;color:#f5e4be;font:600 11px/1.4 ui-monospace,monospace;color-scheme:dark;--ink:#181b2a}
 *{box-sizing:border-box}
 .stage{position:relative;isolation:isolate;min-height:310px;overflow:hidden;border:1px solid #7c7b84;border-radius:3px;background:#22263c}
 .world{position:absolute;width:100%;height:100%;inset:0;object-fit:cover;z-index:-1}
 .label{padding:12px 15px 0;letter-spacing:.13em;color:#f6d79b;text-shadow:0 1px 6px #252135}
 ol{display:grid;gap:6px;list-style:none;padding:5px 13px 20px;margin:12px auto 0;width:min(100%,510px);position:relative}
 li{display:grid;grid-template-columns:82px 1fr 40px;min-height:66px;align-items:center;gap:6px;padding:3px 5px 3px 0;border:1px solid #eed09b64;border-radius:2px;background:linear-gradient(94deg,#3b3041f0,#302932ef 71%,#201e2de8);box-shadow:0 6px 12px #19162688,inset 0 0 0 3px #c5986b1d;position:relative;transform-origin:left center;transition:border .14s,box-shadow .14s,background .16s}
 li::after{content:"";position:absolute;inset:2px 42px 2px 2px;background:repeating-linear-gradient(163deg,transparent 0 5px,#d99a6e16 6px 7px,transparent 8px 11px);pointer-events:none;mix-blend-mode:lighten}
 li[draggable=false]{cursor:auto}
 li[data-over]{border-color:#ffe9ac;background:#564053;box-shadow:0 -3px 0 #f3c67c,0 6px 12px #19162688}
 li[data-drag] .sail{transform:translate(9px,var(--travel,-5px)) rotate(-8deg);filter:drop-shadow(-3px 6px 3px #0c0d17)}
 li[data-hit]{animation:settle .52s cubic-bezier(.15,.87,.18,1)}
 @keyframes settle{0%{transform:translateX(11px) rotate(-.9deg);box-shadow:-13px 0 0 #f3c67c,0 -1px 10px #f1c58d8a}35%{transform:translateX(-2px) rotate(.18deg)}100%{transform:translateX(0) rotate(0)}}
 .sail{width:76px;height:58px;transition:transform .25s cubic-bezier(.29,1.6,.39,1),filter .2s}
 strong{display:block;font:500 clamp(15px,3.9vw,22px)/1.1 Georgia,serif;letter-spacing:-.02em;color:#fbe8ba}
 .manifest{color:#d49f7d;font:600 8px/1.2 ui-monospace,monospace;letter-spacing:.09em}
 .moves{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:0 auto 10px;width:max-content}
 .move,.grip{min-height:32px;border:1px solid #9b837194;border-radius:2px;color:#f5d3a3;background:#201c2a;font:600 10px/1 ui-monospace,monospace;cursor:pointer}
 .move{padding:6px 10px;margin:0 1px}
 .grip{min-width:34px;min-height:38px;touch-action:none;cursor:grab;display:grid;place-items:center}
 .grip[aria-pressed=true]{cursor:grabbing;background:#684b4d}
 .grip svg{width:19px;height:19px}
 button:focus-visible{outline:2px solid #f7d99d;outline-offset:2px;z-index:2}
 button:disabled{opacity:.5;cursor:not-allowed}
 #help{margin:7px 1px;color:#bbc7de;font:500 11px/1.5 system-ui,sans-serif}
 #status{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
 @media(prefers-reduced-motion:reduce){*,*::after{animation:none!important;transition:none!important}}
 @media(max-width:358px){li{grid-template-columns:54px 1fr 35px}.sail{width:51px}.manifest{font-size:7px}}
`;
const world=`<svg class="world" viewBox="0 0 520 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#252948"/><stop offset="1" stop-color="#ad7d77"/></linearGradient>
<pattern id="grain" width="13" height="11" patternUnits="userSpaceOnUse"><path d="M1 3h6m1 5h4m-8 2h2" stroke="#f0c98a" stroke-width=".4" opacity=".25"/></pattern></defs>
<rect width="520" height="310" fill="url(#sky)"/><circle cx="427" cy="66" r="38" fill="#d49a77" opacity=".7"/>
<path d="M0 122q55-18 95-22l53 8-64 7zm286-25q116-31 220-19l16 3-137 4zm25 14q87-17 200-7" fill="#f5ba85" opacity=".4"/>
<path d="M0 180l31-32 46 9 63-43 72 42 38-20 46 12 26-26 63 44 51-24 49 12 35-29v157H0Z" fill="#737087"/>
<path d="M0 237 82 181l66 8 40-27 55 25 32-19 53 26 67-31 61 20 64-24v151H0Z" fill="#42485f"/>
<path d="M0 271l84-45 69 31 97-46 100 47l89-44 81 54v42H0Z" fill="#312f42" stroke="#c19579" stroke-width="2"/>
<path d="M17 310l119-55m-92 55 108-48m165 48 113-60m-91 60 108-56m-83 56 99-49" stroke="#8c787e" opacity=".62"/>
<path d="M12 48l486 0m-477-5-9 222M498 41l13 219M14 273l495-4" stroke="#bf986f" stroke-width="4" fill="none"/>
<path d="M14 45h484M14 49h484m-471-6-12 221M502 47l9 207M13 269l492-3" stroke="#332638" stroke-width="1.1" fill="none"/>
<circle cx="25" cy="48" r="4" fill="#f4bd7d"/><circle cx="489" cy="48" r="4" fill="#f4bd7d"/>
<rect width="520" height="310" fill="url(#grain)"/></svg>`;
const grip=`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4h12M4 10h12M4 16h12" fill="none" stroke="#e9bc84" stroke-width="1.4" stroke-linecap="round"/><path d="M7 2v4m5 2v4m-3 2v4" stroke="#92675d"/></svg>`;
const kite=(id,i)=>`<svg class="sail" viewBox="0 0 82 60" aria-hidden="true">
 <path d="M5 47L66 39l13 9-65 10Z" fill="#151627" opacity=".75"/>
 <path d="M41 6q13 10 32 19Q52 34 39 52 30 34 9 26 28 19 41 6Z" fill="${colors[id]}" stroke="#241c2a" stroke-width="2"/>
 <path d="M41 7q9 8 27 17l-28 4-25-4Z" fill="#ffe7af" opacity=".6"/>
 <path d="M41 27q14-2 28-3Q53 32 40 49Z" fill="#6d3f57" opacity=".6"/>
 <path d="M15 26q20 5 26 0 10 3 27-1M41 8q3 14-2 42" fill="none" stroke="#713e45" stroke-width="1.1"/>
 <path d="M41 17l6 6-6 4-6-4zM31 30l4 2-1 4-5-3zM47 33l5-3 2 3-4 4z" fill="#fff1bd" opacity=".82"/>
 <path d="M39 51q4 4 13 3l5 2" fill="none" stroke="#e89d71"/>
 <path d="M17 22l14-7m-5 10 7-3m17-1 7 3M26 33l7 6m32-12-5 3" fill="none" stroke="#865455" opacity=".72" stroke-width=".8"/>
 <path d="M9 52h12m-8-2 5 5" stroke="#c0957c" opacity=".57"/>
 <text x="4" y="15" fill="#e7be91" font-size="8" font-family="monospace">${String(i+1).padStart(2,'0')}</text>
</svg>`;
const Base=globalThis.HTMLElement??class {};
export class KwFlightQueue extends Base{
 static get observedAttributes(){return ['value','disabled'];}
 #order=[...tags];#selected='';#drag;#live;#list;#up;#down;
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><div class="stage">${world}<div class="label" aria-hidden="true">FIG. 08 · ROOFTOP LAUNCH RACK</div><ol aria-label="Launch order"></ol><div class="moves"><button class="move" type="button" data-step="-1">Move earlier</button><button class="move" type="button" data-step="1">Move later</button></div></div><p id="help">Drag a handle or select one and use the move buttons. On a focused handle, Alt + Up or Down reorders.</p><span id="status" role="status" aria-live="polite"></span>`;
  this.#list=root.querySelector('ol');this.#live=root.getElementById('status');this.#up=root.querySelector('[data-step="-1"]');this.#down=root.querySelector('[data-step="1"]');
  this.#list.addEventListener('focusin',e=>{const id=e.target.dataset.id;if(id)this.#select(id);});
  this.#list.addEventListener('click',e=>{const id=e.target.closest('.grip')?.dataset.id;if(id)this.#select(id);});
  this.#list.addEventListener('keydown',e=>{
   const id=e.target.dataset.id;
   if(!id||!e.altKey||!['ArrowUp','ArrowDown'].includes(e.key)||this.disabled)return;
   e.preventDefault();this.#move(id,this.#order.indexOf(id)+(e.key==='ArrowDown'?1:-1));
  });
  this.#list.addEventListener('pointerdown',e=>this.#start(e));
  this.#list.addEventListener('pointermove',e=>this.#track(e));
  this.#list.addEventListener('pointerup',e=>this.#release(e));
  this.#list.addEventListener('pointercancel',()=>this.#cancel());
  this.#list.addEventListener('lostpointercapture',()=>this.#cancel());
  root.querySelector('.moves').addEventListener('click',e=>{const step=Number(e.target.dataset.step);if(step&&this.#selected)this.#move(this.#selected,this.#order.indexOf(this.#selected)+step);});
 }
 connectedCallback(){if(!this.#list.children.length)this.#draw();}
 disconnectedCallback(){this.#cancel();}
 attributeChangedCallback(name,old,value){if(old===value)return;if(name==='value')this.#order=parse(value);this.#cancel();this.#draw();}
 get value(){return [...this.#order];} set value(value){this.setAttribute('value',parse(value).join(','));}
 get disabled(){return this.hasAttribute('disabled');} set disabled(value){this.toggleAttribute('disabled',Boolean(value));}
 #draw(hit=''){
  this.#list.innerHTML=this.#order.map((id,i)=>`<li ${id===hit?'data-hit':''}>${kite(id,i)}<span><span class="manifest">MANIFEST / ${id.toUpperCase()}</span><strong>${names[id]}</strong></span><button class="grip" type="button" aria-label="Reorder ${names[id]}" aria-describedby="help" aria-pressed="${id===this.#selected}" data-id="${id}" ${this.disabled?'disabled':''}>${grip}</button></li>`).join('');
  this.#updateButtons();
 }
 #select(id){this.#selected=id;for(const b of this.#list.querySelectorAll('.grip'))b.setAttribute('aria-pressed',String(b.dataset.id===id));this.#updateButtons();}
 #updateButtons(){const i=this.#order.indexOf(this.#selected);this.#up.disabled=this.disabled||i<=0;this.#down.disabled=this.disabled||i<0||i>=2;}
 #move(id,to){
  const from=this.#order.indexOf(id),next=reorder(this.#order,from,to);
  if(this.disabled||next===this.#order)return;
  this.#order=next;this.#selected=id;this.#draw(id);
  this.#list.children[to].querySelector('button').focus();
  this.#live.textContent=`${names[id]} moved to position ${to+1} of ${next.length}.`;
  this.dispatchEvent(new CustomEvent('kitewright-change',{bubbles:true,composed:true,detail:{value:this.value}}));
 }
 #start(event){
  const button=event.target.closest('.grip');
  if(!button||this.disabled||!event.isPrimary||event.button!==0||this.#drag)return;
  this.#select(button.dataset.id);
  button.setPointerCapture(event.pointerId);
  this.#drag={button,row:button.closest('li'),id:button.dataset.id,pointer:event.pointerId,y:event.clientY,target:-1};
 }
 #track(event){
  const d=this.#drag;if(!d||event.pointerId!==d.pointer||Math.abs(event.clientY-d.y)<4&&d.target===-1)return;
  d.row.dataset.drag='';d.row.style.setProperty('--travel',`${Math.max(-29,Math.min(29,(event.clientY-d.y)*.55))}px`);
  const rects=[...this.#list.children].map(row=>row.getBoundingClientRect()),y=event.clientY;
  d.target=rects.findIndex(r=>y<=r.top+r.height/2);
  if(d.target<0)d.target=rects.length-1;
  [...this.#list.children].forEach((r,i)=>r.toggleAttribute('data-over',i===d.target));
 }
 #release(event){const d=this.#drag;if(!d||event.pointerId!==d.pointer)return;this.#track(event);this.#cancel();if(d.target>=0)this.#move(d.id,d.target);}
 #cancel(){const d=this.#drag;this.#drag=undefined;if(!d)return;for(const over of this.#list.querySelectorAll('[data-over],[data-drag]')){over.removeAttribute('data-over');over.removeAttribute('data-drag');over.style.removeProperty('--travel');}if(d.button.hasPointerCapture(d.pointer))d.button.releasePointerCapture(d.pointer);}
}
if(globalThis.customElements&&!customElements.get('kw-flight-queue'))customElements.define('kw-flight-queue',KwFlightQueue);
