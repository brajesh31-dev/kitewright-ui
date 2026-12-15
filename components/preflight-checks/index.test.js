import test from 'node:test';
import assert from 'node:assert/strict';
import {checkIds,normalizeChecks} from './index.js';
test('checks normalize known keys in stable printed order',()=>{
 assert.deepEqual(normalizeChecks(['retrieval','x','bridle','bridle']),['bridle','retrieval']);
 assert.deepEqual(normalizeChecks('  clearance   sail\nbridle '),['sail','bridle','clearance']);
 assert.deepEqual(normalizeChecks(null),[]);
 assert.equal(checkIds.length,4);
});
