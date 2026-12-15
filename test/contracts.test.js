import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {spawnSync} from 'node:child_process';
const entries=JSON.parse(await readFile(new URL('../catalog.json',import.meta.url),'utf8'));
test('all ten catalog items provide unique tags and distinct jobs',()=>{
 assert.equal(entries.length,10);assert.equal(new Set(entries.map(x=>x.id)).size,10);
 assert.equal(new Set(entries.map(x=>x.kind)).size,10);
 for(const x of entries)assert.equal(x.beats.length,3);
});
test('each isolated ESM entry registers only its own custom element',()=>{
 for(const {id} of entries){
 const source=`globalThis.HTMLElement=class {};const keys=[];globalThis.customElements={get:()=>undefined,define:k=>keys.push(k)};await import('./components/${id}/index.js');console.log(JSON.stringify(keys));`;
 const r=spawnSync(process.execPath,['--input-type=module','-e',source],{encoding:'utf8'});
 assert.equal(r.status,0,`${id} ${r.stderr}`);
 assert.deepEqual(JSON.parse(r.stdout),['kw-'+id],id);
 }
});
