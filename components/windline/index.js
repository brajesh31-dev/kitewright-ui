/**
 * Windline: original rooftop artwork and native tension range.
 * Released as MIT, Copyright (c) 2026 Brajesh Kumar.
 */
export function normalize(value){
 const n=Number(value);return Number.isFinite(n)?Math.max(0,Math.min(100,Math.round(n))):18;
}
const style = ' :host{display:block;color:var(--kw-paper,#f6eedb);font-family:system-ui,sans-serif}*{box-sizing:border-box}.scene{position:relative;border:1px solid #58617b;border-radius:3px;overflow:hidden;background:#263450}.scene>svg{display:block;width:100%;height:auto}.heroTags{position:absolute;top:14px;left:17px;right:17px;display:flex;justify-content:space-between;pointer-events:none;color:#f4e5bf;font:600 10px monospace;letter-spacing:.14em;text-shadow:0 1px 2px #151925}.scene figcaption{position:absolute;bottom:12px;right:16px;color:#eddbad;letter-spacing:.12em;font:600 10px monospace}.controls{display:grid;grid-template-columns:1fr auto;gap:22px;align-items:center;padding:15px 0 12px;border-bottom:1px solid #f9eac331}.value{display:flex;align-items:center;justify-content:space-between;color:#ccb98c;font:600 11px monospace;letter-spacing:.12em} output{color:#fff5d4;font:700 13px monospace}.range{accent-color:#efaa67;width:100%;min-height:30px;margin:4px 0 0}.keys{display:flex;gap:7px;align-self:end;padding-bottom:4px}button{font:600 11px monospace;letter-spacing:.09em;padding:10px 12px;border:1px solid #746d67;border-radius:2px;background:#282a35;color:#fff0c9;cursor:pointer;min-height:38px}button:hover{background:#3b3b4b}button:focus-visible,input:focus-visible{outline:2px solid #f1d088;outline-offset:3px}.notes{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;padding-top:12px;color:#929fb9;font:500 10px monospace;letter-spacing:.11em}.notes strong{color:#dfb57f;font-weight:600}figure{margin:0}@media(max-width:580px){.sub{margin-top:10px;max-width:40ch;font-size:13px}.controls{grid-template-columns:1fr;gap:5px}.scene figcaption{display:none}.notes{font-size:8px}.heroTags{font-size:8px;top:7px;left:8px;right:8px}.keys{justify-content:flex-start}}\n';
const scene = `<figure class="scene"><div class="heroTags" aria-hidden="true"><span>FIG. 01 · ROOFTOP WIND STUDY</span><span id="read">WIND / 18%</span></div>
<svg viewBox="0 0 1000 414" role="img" aria-label="Paper kite, its taut line, and rooftops in the evening wind">
<defs>
 <linearGradient id="sky" x2=".1" y2="1"><stop stop-color="#192750"/><stop offset=".65" stop-color="#53688b"/><stop offset="1" stop-color="#d29683"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#e9b98f" stop-opacity=".72"/><stop offset="1" stop-color="#ebb391" stop-opacity="0"/></radialGradient>
 <linearGradient id="sail" x1="0" y1=".1" x2=".77" y2="1"><stop stop-color="#f0ae68"/><stop offset=".4" stop-color="#e37451"/><stop offset="1" stop-color="#953c44"/></linearGradient>
 <linearGradient id="amber" x2="1" y2="1"><stop stop-color="#ffe2a1"/><stop offset="1" stop-color="#daa866"/></linearGradient>
 <pattern id="rough" width="13" height="11" patternUnits="userSpaceOnUse"><path d="M2 3h3m7 3h1M6 9h4" stroke="#f1dca4" opacity=".34" stroke-width=".45"/><circle cx="9" cy="1" r=".35" fill="#df995b"/></pattern>
 <pattern id="papergrain" width="8" height="7" patternUnits="userSpaceOnUse"><path d="M0 2h8M0 6h8" stroke="#452539" opacity=".17" stroke-width=".3"/><circle cx="5" cy="1" r=".5" fill="#fff2b1" opacity=".45"/></pattern>
 <pattern id="tiles" width="25" height="13" patternUnits="userSpaceOnUse"><path d="M0 12L9 1H24" fill="none" stroke="#728298" opacity=".41" stroke-width=".9"/></pattern>
 <clipPath id="sclip"><path d="M0-63 Q33-26 79-5 Q42 30 0 79 Q-33 27-78-5 Q-36-24 0-63Z"/></clipPath>
 <g id="bird"><path d="M-11 1 Q-6-5 0 0 Q6-5 11 1" fill="none" stroke="#30354b" stroke-width="1.25" stroke-linecap="round"/></g>
 <g id="house"><path d="M0 0 38-24 78 1 72 2 72 43 6 43 6 3Z" fill="#514c68"/><path d="M6 3 38-17 72 2" fill="none" stroke="#a68c93" stroke-width="1"/><path d="M16 12h9v12h-9zM46 10h12v16H46z" fill="#c18766" opacity=".7"/><path d="M19 13v11m34-13v15" stroke="#7b5a65"/></g>
</defs>
<rect width="1000" height="414" fill="url(#sky)"/><ellipse cx="712" cy="146" rx="224" ry="157" fill="url(#halo)"/>
<g opacity=".76"><circle cx="747" cy="99" r="61" fill="#f0ba85"/><circle cx="747" cy="99" r="60" fill="url(#rough)"/><path d="M687 105h118m-109 24h104m-89 12h76" stroke="#e38f76" opacity=".5"/></g>
<g id="highCloud" fill="#eab58b" opacity=".36"><path d="M-40 107Q88 75 219 98T405 112Q256 120 181 113T-40 123ZM464 72q117-28 210-14l-38 10q-127-1-172 4M664 103q111-22 286-20l-44 7q-134 5-242 13M583 149q173-13 396-3l30 5q-247 0-426-2"/><path d="M35 164q89-10 205-4m142-90q32-8 81-9m366 132q53-8 124-7" fill="none" stroke="#ffe0a3" opacity=".62"/></g>
<g id="far"><path d="M0 292 65 239 98 244 123 219 179 257 251 193 285 222 316 221 383 255 458 217 474 223 524 187 576 239 639 210 697 238 722 235 760 257 810 240 851 206 904 231 977 176 1000 183V392H0Z" fill="#77768f"/><path d="M0 323 87 260 143 277 199 251 256 283 322 263 402 299 470 272 541 280 635 261 690 294 771 269 829 292 878 265 930 284 1000 255v152H0Z" fill="#5f6583"/><path d="M176 258l75-65 34 29 31-1 59 30m143-53 6-11 52 52m328-8 73-55 23 7" fill="none" stroke="#dbad9e" opacity=".52"/></g>
<g id="mid"><use href="#house" x="205" y="309"/><use href="#house" x="346" y="327"/><use href="#house" x="393" y="313"/><use href="#house" x="464" y="303"/><use href="#house" x="522" y="316"/><use href="#house" x="586" y="288"/><use href="#house" x="661" y="308"/><use href="#house" x="720" y="284"/><use href="#house" x="778" y="298"/><use href="#house" x="835" y="277"/><use href="#house" x="920" y="261"/><path d="M835 275v-53m-8 21 8-8 10 4m39 59v-71m-29 20 29-6 11 18M943 254v-30m22 30v-17" fill="none" stroke="#45435c" stroke-width="2"/><path d="M835 223Q868 245 884 227Q918 246 943 224" fill="none" stroke="#67617a" stroke-width="1.2"/><use href="#bird" x="331" y="136"/><use href="#bird" x="350" y="128" transform="rotate(-9 350 128)"/><use href="#bird" x="367" y="139" transform="rotate(10 367 139)"/></g>
<rect width="1000" height="414" fill="url(#rough)" opacity=".56"/>
<g id="foreground"><path d="M0 392l180-73 215 94H0Z" fill="#383951"/><path d="M0 394l179-77 213 96" fill="none" stroke="#b39079" stroke-width="2"/><path d="M0 414v-22l180-75 215 97z" fill="url(#tiles)"/><path d="M0 404l181-70 190 80M18 414l163-63 150 62M61 414l120-46 107 45" fill="none" stroke="#77718b" opacity=".6"/><path d="M639 414l163-93 198 42v51z" fill="#303449"/><path d="M639 414l163-93 198 42" fill="none" stroke="#8d7883" stroke-width="2"/><path d="M639 414l163-93 198 42v51z" fill="url(#tiles)"/><path d="M0 404h1000v10H0z" fill="#1b2238"/></g>
<g id="gusts" fill="none" stroke-linecap="round" aria-hidden="true"></g>
<path id="shadowline" fill="none" stroke="#21203c" stroke-width="3.7" opacity=".5"/>
<path id="line" fill="none" stroke="#ffe8b2" stroke-width="1.35"/>
<g id="reel" transform="translate(211 327)">
 <path d="M-48 54l12-30 33-12 35 4 24 35z" fill="#312a3d" stroke="#aa8269" stroke-width="2"/>
 <path d="M-40 46l17-20 54-2 15 22z" fill="#825a52"/>
 <g id="spool"><ellipse rx="30" ry="23" transform="rotate(-12)" fill="#4b3c53" stroke="#e9b77a" stroke-width="3"/><ellipse rx="19" ry="14" fill="#986a58" stroke="#edbd80" stroke-width="1"/><ellipse rx="10" ry="6" fill="#48374d"/><path d="M-22-10Q-7-1 19 9m-40-14Q-9 2 18 12m-42-17Q-12 5 12 13" fill="none" stroke="#e7a96f" stroke-width="1.25"/><path d="M0-16v6m17 13 7 2m-34 7-4 5" stroke="#f3c68c" stroke-width="2" stroke-linecap="round"/></g>
 <path d="M-60 56h110" stroke="#c49878" opacity=".65"/>
</g>
<g id="tail" fill="none" stroke-linecap="round"><path id="tailBase" stroke="#321d38" stroke-width="8" opacity=".75"/><path id="tailRib" stroke="#d48a61" stroke-width="3.4"/><g id="bows"></g></g>
<g id="kite" transform="translate(493 210)">
 <path d="M0-63 Q33-26 79-5 Q42 30 0 79 Q-33 27-78-5 Q-36-24 0-63Z" fill="url(#sail)" stroke="#331e35" stroke-width="3.3"/>
 <g clip-path="url(#sclip)"><path d="M0-64Q31-28 80-5Q33 6 0 2Q-31 2-79-6Q-31-25 0-64" fill="url(#amber)" opacity=".86"/><path d="M0 6Q19 16 64 2Q29 39 0 79Z" fill="#5b3248" opacity=".51"/>
 <path d="M-84-10q38 0 49 28t32 57m66-77Q25 15 16 48" fill="none" stroke="#6e3849" stroke-width="1.4" opacity=".68"/>
 <path d="M-70-9Q-26 0 0-13Q24-3 72-9" fill="none" stroke="#fff0ba" stroke-width="4"/>
 <path d="M-41-25l13-8 14 9-13 8zM19-22l14-9 15 11-15 8z" fill="#aa574c" stroke="#5b3e4e" stroke-width="1.05"/>
 <path d="M-3 15Q-16 25-6 34T0 48Q15 34 8 27Z" fill="#f3bb73" stroke="#65354a" stroke-width="1.3"/>
 <path d="M-17 56q7-8 14 3t18-2" fill="none" stroke="#f6bc77" stroke-width="2"/>
 <rect x="-86" y="-67" width="172" height="151" fill="url(#papergrain)"/>
 <path id="spar" d="M-77-5 Q-11 18 0-1 T77-5 M0-62Q9-4 0 78" stroke="#5c3a3d" opacity=".72" fill="none" stroke-width="2.1"/>
 <path d="M-69-7Q-34-24-2-57M7-54Q40-23 70-9" stroke="#ffe7af" stroke-width="1.1" fill="none" opacity=".8"/>
 </g>
 <ellipse rx="4.4" ry="3.2" fill="#51304a" stroke="#f6c37c" stroke-width="1.65"/><path d="M-7-1q-4 5 7 7m9-8q4 4-5 10" fill="none" stroke="#caa36d" stroke-width="1.4"/>
</g>
<g id="ink" opacity="0" aria-hidden="true"><path d="M-31 2-75 10-41 13-105 36-51 28-22 19zM28-9l63-17-30 17 62-10-31 16-57 5z" fill="#ffe2a4"/><path d="M-18-28Q-27-50-37-54L-31-35-56-50-32-26ZM33 28l42-7-32 15 25 5-38 1z" fill="#ecac76"/><path d="M-66-13l25-10M45-31l27-13m8 59 31-8M-89 34l18-8" fill="none" stroke="#fff5c5" stroke-width="2.1"/></g>
</svg><figcaption aria-hidden="true">PAPER · BAMBOO · COTTON LINE</figcaption></figure>
<div class="controls"><div><label class="value" for="tension">LINE TENSION <output id="value" for="tension">18%</output></label><input id="tension" class="range" type="range" min="0" max="100" value="18"></div><div class="keys"><button id="gust" type="button">Send a gust</button><button id="reset" type="button">Reset</button><button id="sound" type="button" aria-pressed="false">Sound off</button></div></div>
<div class="notes" aria-hidden="true"><span><strong>01</strong> &nbsp;LINE GOES TAUT</span><span><strong>02</strong> &nbsp;PAPER CATCHES WIND</span><span><strong>03</strong> &nbsp;TAIL SETTLES LAST</span></div>
`;
function setup(host,root,signal){

const el=id=>root.getElementById(id), range=el('tension'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
const NS='http://www.w3.org/2000/svg';
const bowData=['#f5c176','#b75450','#ffe0a1','#d77550'];
const bows=bowData.map((color,i)=>{const e=document.createElementNS(NS,'path');e.setAttribute('d','M0 0Q-16-12-21-6Q-25 2 0 0Q16 11 19 3Q17-4 0 0Z');e.setAttribute('fill',color);e.setAttribute('stroke','#4d3048');e.setAttribute('stroke-width','1.5');el('bows').append(e);return e});
const gusts=Array.from({length:12},(_,i)=>{const e=document.createElementNS(NS,'path');e.setAttribute('stroke',i%4===0?'#fff1b9':'#d6d4cf');el('gusts').append(e);return e});
let p=.18, v=0, tail=.18, target=.18, kick=0, job=0, previous=0;
let hold=0, springKick=0, ac=null, enabled=false;
async function tone(){
 if(!enabled||!ac)return;
 try{await ac.resume();const t=ac.currentTime, duration=.26, buffer=ac.createBuffer(1,Math.round(ac.sampleRate*duration),ac.sampleRate);
 const samples=buffer.getChannelData(0);let old=0;
 for(let i=0;i<samples.length;i++){const q=i/samples.length;old=.68*old+.32*(2*Math.random()-1);samples[i]=(old*.7+Math.sin(i*.26)*.08)*Math.exp(-5.6*q)*Math.min(1,q*80);}
 const src=ac.createBufferSource();src.buffer=buffer;const g=ac.createGain();g.gain.value=.17;src.connect(g).connect(ac.destination);src.start(t);}catch{}
}
el('sound').addEventListener('click',async()=>{if(!ac)try{ac=new AudioContext();}catch{return;}
 enabled=!enabled;el('sound').setAttribute('aria-pressed',String(enabled));el('sound').textContent=enabled?'Sound on':'Sound off';if(enabled)try{await ac.resume();}catch{};},{signal});

function render(t,position,lag,burst,velocity){
 const x=430+256*position, y=251-151*position, a=-22+31*position+velocity*2.3;
 const n=iframe=>iframe.toFixed(2), R=Math.PI/180;
 const bob=reduce.matches?0:Math.sin(t*.012)*Math.min(1,burst+Math.abs(velocity)*.14)*7;
 const scale=1.03+position*.38;
 const X=x, Y=y+bob;
 el('kite').setAttribute('transform',`translate(${n(X)} ${n(Y)}) rotate(${n(a)}) scale(${n(scale)})`);
 el('spar').setAttribute('d',`M-77-5 Q-11 ${n(13+10*burst)} 0-1 T77-5 M0-62 Q${n(8+8*burst)}-4 0 78`);
 const ang=a*R, ox=X-Math.sin(ang)*79*scale, oy=Y+Math.cos(ang)*79*scale;
 const slack=58*(1-position)+12;const path=`M211 325 Q${n((211+X)/2-34)} ${n((325+Y)/2+slack)} ${n(X)} ${n(Y)}`;
 el('line').setAttribute('d',path);el('shadowline').setAttribute('d',path);
 el('spool').setAttribute('transform',`rotate(${n(position*549)})`);
 const sx=(1-lag)*-18+57*lag, sy=28+29*lag;
 const tailCurve=`M${n(ox)} ${n(oy)} c${n(sx*.16)} ${n(30-burst*20)} ${n(sx*.67)} ${n(sy*.88)} ${n(sx)} ${n(sy)} s${n(sx*.72)} ${n(-sy*.46)} ${n(sx*1.37)} ${n(sy*.09)}`;
 el('tailBase').setAttribute('d',tailCurve);const tr=el('tailRib');tr.setAttribute('d',tailCurve);
 const plen=tr.getTotalLength(); bows.forEach((e,i)=>{const f=.17+i*.218, b=tr.getPointAtLength(plen*f),c=tr.getPointAtLength(Math.min(plen,plen*f+3));e.setAttribute('transform',`translate(${n(b.x)} ${n(b.y)}) rotate(${n(Math.atan2(c.y-b.y,c.x-b.x)/R+15)}) scale(${n(1-i*.08)})`);});
 el('highCloud').setAttribute('transform',`translate(${n(-11*position)} ${n(3*position)})`);
 el('far').setAttribute('transform',`translate(${n(-4*position)} 0)`);
 el('ink').setAttribute('transform',`translate(${n(X)} ${n(Y)}) rotate(${n(a-12)}) scale(${n(.82+burst*.48)})`);
 el('ink').setAttribute('opacity',reduce.matches?0:Math.max(0,burst-.52)*1.65);
 gusts.forEach((e,i)=>{const f=(i*137+51)%1060, yy=50+(i*47)%268;const z=22+i%5*18;
 e.setAttribute('d',`M${n(f+burst*56)} ${yy} q${z*.43} ${-5-i%5} ${z} ${-5-i%3}`);e.setAttribute('stroke-width',i%3===0?1.7:1);e.setAttribute('opacity',reduce.matches?0:.06+burst*(i%3===0?.57:.22));});
}
function frame(t){const dt=Math.min(.045,(previous?(t-previous)/1000:.016));previous=t;
 if(hold>0){hold-=dt;v-=1.8*dt;if(hold<=0){kick=springKick;v+=1.08;void tone();}}
 else v+=(target-p)*85*dt;
 v*=Math.exp(-11*dt);p+=v*dt;tail+=(p-tail)*Math.min(1,5.7*dt);kick*=Math.exp(-4.2*dt);render(t,p,tail,kick,v);
 if((hold>0||Math.abs(p-target)+Math.abs(tail-target)+Math.abs(v)+kick>.002))job=requestAnimationFrame(frame);else{job=0;previous=0;}}
function change(val,strong){range.value=val;el('value').value=val+'%';el('read').textContent='WIND / '+val+'%';let next=val/100;const impulse=Math.min(1,Math.abs(target-next)*1.2+(strong?.46:0));
 if(strong&&next>target&&!reduce.matches){hold=.105;springKick=impulse;kick=.07;}
 else{hold=0;kick=Math.max(kick,impulse);}
 target=next;
 if(reduce.matches){if(job)cancelAnimationFrame(job);job=0;previous=0;p=tail=target;v=kick=hold=0;render(0,p,tail,0,0);}
 else if(!job)job=requestAnimationFrame(frame);
}
const initial=normalize(host.getAttribute('value')??18);
p=tail=target=initial/100;change(initial,false); render(0,p,tail,0,0);
const input=(next,strong)=>{const value=normalize(next); if(host.getAttribute('value')!==String(value)){host._silentValue=true;host.setAttribute('value',value);host._silentValue=false;}change(value,strong);host.dispatchEvent(new CustomEvent('kitewright-change',{bubbles:true,composed:true,detail:{value:host.value}}));};
range.addEventListener('input',()=>input(range.value,false),{signal});
el('gust').addEventListener('click',()=>input(+range.value>82?56:89,true),{signal});
el('reset').addEventListener('click',()=>input(18,false),{signal});
reduce.addEventListener('change',()=>change(+range.value,false),{signal});
signal.addEventListener('abort',()=>{if(job)cancelAnimationFrame(job);if(ac?.state!=='closed')ac?.close()?.catch(()=>{});});
return (value)=>change(value,false);

}
const ElementBase=globalThis.HTMLElement??class {};
export class KWWindline extends ElementBase {
 static observedAttributes=['value'];
 connectedCallback(){
  if(this._lifetime)return;
  const root=this.shadowRoot??this.attachShadow({mode:'open'});
  root.innerHTML='<style>'+style+'</style>'+scene;
  this._lifetime=new AbortController();
  this._change=setup(this,root,this._lifetime.signal);
 }
 disconnectedCallback(){this._lifetime?.abort();this._lifetime=null;this._change=null;}
 attributeChangedCallback(name,oldValue,newValue){if(oldValue!==newValue&&!this._silentValue)this._change?.(newValue===null?18:normalize(newValue));}
 get value(){const v=this.getAttribute('value');return v===null?18:normalize(v);}
 set value(v){this.setAttribute('value',String(normalize(v)));}
}
if(globalThis.customElements&&!customElements.get('kw-windline'))customElements.define('kw-windline',KWWindline);
