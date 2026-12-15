import {cp,mkdir,rm,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const target=resolve(process.argv[2]??'dist');
if(![resolve('dist'),resolve('release-site')].includes(target))throw Error('Use dist or release-site');
const head=process.env.GITHUB_SHA??'local';
if(!/^(local|[a-f0-9]{40})$/.test(head))throw Error('Invalid source revision');
await rm(target,{recursive:true,force:true});
await mkdir(target,{recursive:true});
for(const name of ['index.html','gallery.css','gallery.js','index.js','catalog.json','llms.txt','LICENSE','README.md','CONTRIBUTING.md','CODE_OF_CONDUCT.md','SECURITY.md','THIRD_PARTY_NOTICES.md','AUTHORS.md','CHANGELOG.md','ROADMAP.md','SUPPORT.md','assets','components','docs']){
 await cp(name,`${target}/${name}`,{recursive:true,filter:path=>!/\.(test\.js|test\.mjs|d\.ts|py)$/.test(path)});
}
await writeFile(`${target}/.nojekyll`,'');
await writeFile(`${target}/revision.txt`,head+'\n');
