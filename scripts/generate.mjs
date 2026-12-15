import {readFile,writeFile} from 'node:fs/promises';
const read=p=>readFile(p,'utf8');
const data=JSON.parse(await read('catalog.json'));
const check=process.argv.includes('--check');
const force=process.argv.includes('--replace-demo');
const write=async(p,s,{optional=false}={})=>{
 if(check){if(optional)return;const old=await read(p);if(old!==s)throw Error('Out of date: '+p);return;}
 if(optional&&!force){try{await read(p);return;}catch(e){if(e.code!=='ENOENT')throw e;}}
 await writeFile(p,s);
};
const name='@brajesh31-dev/kitewright-ui';
const sub=entries=>Object.fromEntries(entries.map(x=>['./'+x.id,{types:`./components/${x.id}/index.d.ts`,import:`./components/${x.id}/index.js`,default:`./components/${x.id}/index.js`}]));
const manifest={name,version:'1.0.0',description:'Ten illustrated web controls with self-contained artwork and input-driven choreography.',type:'module',license:'MIT',author:'Brajesh Kumar',engines:{node:'>=22'},repository:{type:'git',url:'git+https://github.com/brajesh31-dev/kitewright-ui.git'},homepage:'https://brajesh31-dev.github.io/kitewright-ui/',bugs:{url:'https://github.com/brajesh31-dev/kitewright-ui/issues'},keywords:['web-components','custom-elements','animation','motion-design','illustration','accessibility','ui-components','brajesh31-dev'],exports:{'.':{types:'./index.d.ts',import:'./index.js',default:'./index.js'},...sub(data),'./package.json':'./package.json'},files:['index.js','index.d.ts','components/**/index.js','components/**/index.d.ts','components/**/assets/**/*','components/**/README.md','LICENSE','CHANGELOG.md','assets/banner.svg'],publishConfig:{registry:'https://npm.pkg.github.com'},scripts:{generate:'node scripts/generate.mjs',start:'node scripts/serve.mjs',test:'node --test',check:'node scripts/verify.mjs',build:'node scripts/stage.mjs','test:browser':'node scripts/browser.mjs'},devDependencies:{playwright:'1.66.0'}};
await write('package.json',JSON.stringify(manifest,null,2)+'\n');
for(const [ext,ending] of [['js','js'],['d.ts','js']]){
 const source=data.map(x=>`export * as ${x.id.replace(/-([a-z])/g,(_,c)=>c.toUpperCase())} from './components/${x.id}/index.${ending}';`).join('\n');
 await write('index.'+ext,'// Generated from catalog.json by scripts/generate.mjs.\n'+source+'\n');
}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
for(const x of data){
 const title=esc(x.title);
 await write(`components/${x.id}/demo.html`,`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Kitewright UI</title><link rel="stylesheet" href="../../gallery.css">
<script type="module" src="./index.js"></script></head>
<body><main class="solo"><header><a href="../../index.html#${x.id}">← Field Notes</a><p class="eyebrow">KITEWRIGHT UI · ${esc(x.kind.toUpperCase())}</p><h1>${title}</h1><p class="note">${esc(x.description)}</p></header>
<kw-${x.id}></kw-${x.id}><p><a href="./README.md">Component guide</a></p></main></body></html>
`,{optional:true});
}
