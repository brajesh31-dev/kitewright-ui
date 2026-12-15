const nav=document.querySelector('#contents'), grid=document.querySelector('#controls');
const entries=await (await fetch(new URL('./catalog.json',import.meta.url))).json();
const node=(tag,text,cls)=>Object.assign(document.createElement(tag),{className:cls??'',textContent:text??''});
const mounted=new Map();
const sections=new Map();
function mount(entry,element){
 if(mounted.has(entry.id))return mounted.get(entry.id);
 const result=import(`./components/${entry.id}/index.js`).then(()=>{
  const widget=document.createElement(`kw-${entry.id}`);
  if(entry.id==='flight-ledger'){
   widget.setAttribute('value','2026-12-16');widget.setAttribute('min','2026-01-01');widget.setAttribute('max','2027-12-31');
  }
  element.replaceChildren(widget);
  if(entry.id==='spool-progress'){
   widget.max=80;widget.value=26;
   const controls=node('label',null,'meter-demo');
   controls.append('Retrieval sample ');
   const input=document.createElement('input');
   input.type='range';input.min='0';input.max='80';input.value='26';
   input.setAttribute('aria-label','Retrieval sample');
   const status=node('output','26 / 80');
   input.addEventListener('input',()=>{widget.value=Number(input.value);status.value=input.value+' / 80';});
   controls.append(input,status);element.append(controls);
  }
  element.dataset.ready='';
  return widget;
 }).catch(error=>{
  mounted.delete(entry.id);
  const message=node('p','Could not open this control. Try the standalone demo or reload.');
  message.setAttribute('role','status'); element.replaceChildren(message);
  console.error('Control did not mount:',entry.id,error);
 });
 mounted.set(entry.id,result);return result;
}
const observer=globalThis.IntersectionObserver?new IntersectionObserver(items=>{
 for(const item of items)if(item.isIntersecting){observer.unobserve(item.target);const {entry,slot}=sections.get(item.target.id);void mount(entry,slot);}
},{rootMargin:'20px 0px'}):null;
for(const [i,entry] of entries.entries()){
 const no=String(i+1).padStart(2,'0');
 const link=node('a');link.href='#'+entry.id;
 link.append(node('span',no),entry.title);nav.append(link);
 const article=node('section',null,'card');article.id=entry.id;
 article.setAttribute('aria-labelledby',`${entry.id}-title`);
 const header=node('header'), heading=node('div');
 heading.append(node('div',`FIG. ${no} · ${entry.act.toUpperCase()}`,'card-no'));
 const title=node('h2',entry.title);title.id=`${entry.id}-title`;
 heading.append(title,node('p',entry.description));header.append(heading,node('span',entry.kind,'tag'));
 const slot=node('div',null,'slot');slot.append(node('p','Loads when you reach this scene.'));
 const beats=node('div',null,'beats');entry.beats.forEach((text,j)=>{const a=node('span');a.append(node('b','0'+(j+1)),text);beats.append(a);});
 const footer=node('footer');const demo=node('a','Open standalone demo ↗'),docs=node('a','Component guide');
 demo.href=`./components/${entry.id}/demo.html`;docs.href=`./components/${entry.id}/README.md`;
 footer.append(demo,docs);article.append(header,slot,beats,footer);grid.append(article);
 sections.set(entry.id,{entry,slot});
 if(i===0||!observer)void mount(entry,slot);
 else observer.observe(article);
}
function hash(){const pair=sections.get(location.hash.slice(1));if(pair)void mount(pair.entry,pair.slot);}
window.addEventListener('hashchange',hash);hash();
