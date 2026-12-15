import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalize,KWWindline} from './index.js';
test('windline normalizes bounds and leaves malformed values at rest',()=>{
 for(const [v,s] of [[-4,0],[999,100],['36.2',36],['a',18],[Infinity,18]]) assert.equal(normalize(v),s);
});
test('windline exposes reflected value methods without browser on module import',()=>{
 assert.equal(typeof Object.getOwnPropertyDescriptor(KWWindline.prototype,'value').get,'function');
});
