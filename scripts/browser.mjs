import {spawn} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const ids=JSON.parse(await readFile('catalog.json','utf8')).map(x=>x.id);
const port=Number(process.env.KITEWRIGHT_PORT??4288);
const base=process.env.KITEWRIGHT_URL??`http://127.0.0.1:${port}/`;
const server=process.env.KITEWRIGHT_URL?null:spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:String(port)},stdio:'ignore'});
const fault=[];
let browser;
function observe(page){page.on('pageerror',e=>fault.push(String(e)));page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)fault.push(r.status()+' '+r.url());});}
try{
 for(let i=0;i<45;i++){try{const r=await fetch(base);if(r.ok)break;if(i===44)throw Error('Gallery did not start');}catch(e){if(i===44)throw e;}
 await new Promise(r=>setTimeout(r,75));}
 browser=await chromium.launch({executablePath:process.env.KITEWRIGHT_CHROMIUM||undefined,headless:true,args:['--no-sandbox']});
 const desktop=await browser.newPage({viewport:{width:1360,height:900}});observe(desktop);
 await desktop.goto(base);
 await desktop.waitForFunction(()=>!!customElements.get('kw-windline'));
 assert.equal(await desktop.evaluate(()=>!!customElements.get('kw-flight-ledger')),false);
 const kw=id=>desktop.locator('kw-'+id);
 const line=kw('windline').getByRole('slider');
 await line.focus();await line.press('End');assert.equal(await line.inputValue(),'100');
 await kw('windline').getByRole('button',{name:'Reset'}).click();assert.equal(await line.inputValue(),'18');
 await kw('windline').getByRole('button',{name:'Send a gust'}).click();assert.equal(await line.inputValue(),'89');
 assert.equal(await kw('windline').evaluate(node=>node.value),89);
 for(const id of ids){
  await desktop.locator('#'+id).scrollIntoViewIfNeeded();
  await desktop.waitForFunction(n=>!!customElements.get('kw-'+n),id);
  assert.equal(await kw(id).count(),1);
 }
 await kw('sail-swatch').getByRole('radio',{name:/indigo/i}).click();
 assert.equal(await kw('sail-swatch').evaluate(node=>node.value),'indigo');
 const band=kw('seam-window').getByRole('slider');await band.first().press('End');
 const span=await kw('seam-window').evaluate(node=>node.value);assert.equal(span.low,span.high);
 await kw('lantern-switch').getByRole('switch').press('Space');
 assert.equal(await kw('lantern-switch').evaluate(node=>node.checked),true);
 const tabs=kw('route-tabs').getByRole('tab');await tabs.first().focus();await tabs.first().press('End');
 await kw('route-tabs').getByRole('tab',{name:/orchard/i}).waitFor();
 assert.equal(await kw('route-tabs').evaluate(node=>node.value),'orchard');
 for(const x of await kw('preflight-checks').getByRole('checkbox').all())await x.check();
 assert.equal(await kw('preflight-checks').evaluate(node=>node.value.length),4);
 await kw('flight-log').locator('summary').click();
 await desktop.waitForFunction(()=>document.querySelector('kw-flight-log').open);
 assert.equal(await kw('flight-log').evaluate(node=>node.open),true);
 const previous=await kw('flight-queue').evaluate(node=>node.value);
 await kw('flight-queue').getByRole('button',{name:/reorder/i}).first().press('Alt+ArrowDown');
 assert.notDeepEqual(await kw('flight-queue').evaluate(node=>node.value),previous);
 await kw('flight-ledger').locator('input[type=date]').fill('2027-05-19');
 assert.equal(await kw('flight-ledger').evaluate(node=>node.value),'2027-05-19');
 await desktop.getByRole('slider',{name:'Retrieval sample'}).press('End');
 assert.equal(await kw('spool-progress').evaluate(node=>node.value),80);
 const narrow=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});observe(narrow);
 await narrow.goto(base+'#lantern-switch');
 assert.equal(await narrow.evaluate(()=>document.documentElement.scrollWidth),390);
 await narrow.locator('kw-lantern-switch').getByRole('switch').tap();
 assert.equal(await narrow.locator('kw-lantern-switch').evaluate(node=>node.checked),true);
 for(const id of ids){
  const r=await narrow.goto(base+'components/'+id+'/demo.html');
  assert.equal(r.status(),200,id);
  await narrow.waitForFunction(n=>!!customElements.get('kw-'+n),id);
  assert.equal(await narrow.evaluate(()=>document.documentElement.scrollWidth),390,id);
 }
 assert.deepEqual(fault,[]);
 console.log('10 live gallery cards; keyboard values, switches, tabs, checks, disclosure, reorder, date, progress; 10 narrow standalone demos, touch and reduced motion; no page or network errors.');
}finally{await browser?.close();server?.kill();}
