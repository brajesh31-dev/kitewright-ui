import test from 'node:test';
import assert from 'node:assert/strict';
import {reorder} from './index.js';
test('reorder moves one or several positions without changing input',()=>{
 const source=Object.freeze(['dawn','gull','ember']);
 assert.deepEqual(reorder(source,0,2),['gull','ember','dawn']);
 assert.deepEqual(reorder(source,2,0),['ember','dawn','gull']);
 assert.deepEqual(reorder(source,1,2),['dawn','ember','gull']);
 assert.deepEqual(source,['dawn','gull','ember']);
});
test('invalid or redundant moves leave order unchanged',()=>{
 const source=['dawn','gull','ember'];
 for(const args of [[-1,1],[0,3],[2,2],[0,1.5]])assert.equal(reorder(source,...args),source);
});
