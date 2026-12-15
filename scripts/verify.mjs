import assert from 'node:assert/strict';
import {access,readFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const read=async path=>readFile(path,'utf8');
const catalog=JSON.parse(await read('catalog.json'));
const pkg=JSON.parse(await read('package.json'));
assert.equal(catalog.length,10);
assert.equal(new Set(catalog.map(x=>x.kind)).size,10);
assert.equal(new Set(catalog.map(x=>x.id)).size,10);
assert.deepEqual((await readdir('components')).sort(),catalog.map(x=>x.id).sort());
assert(!('dependencies' in pkg));
assert.equal(pkg.publishConfig.registry,'https://npm.pkg.github.com');
execFileSync(process.execPath,['scripts/generate.mjs','--check'],{stdio:'inherit'});
for(const item of catalog){
 assert.match(item.id,/^[a-z][a-z-]+$/);
 for(const file of ['index.js','index.d.ts','demo.html','README.md'])await access(`components/${item.id}/${file}`);
 assert.equal(pkg.exports['./'+item.id].import,`./components/${item.id}/index.js`);
 assert.match(await read(`components/${item.id}/README.md`),/\b(Keyboard|Accessibility|Interaction|reduced[- ]motion)\b/i);
}
const [pack]=JSON.parse(execFileSync('npm',['pack','--dry-run','--json'],{encoding:'utf8'}));
const files=new Set(pack.files.map(f=>f.path));
assert(pack.size<2_000_000,'keep the package under the 2 MB compressed budget');
for(const item of catalog)for(const f of ['index.js','index.d.ts','README.md'])assert(files.has(`components/${item.id}/${f}`));
assert(!pack.files.some(x=>/node_modules|\.github|\.test\.|private/i.test(x.path)));
console.log(`${catalog.length} component exports, all standalone docs and demos, ${pack.size} bytes packed`);
