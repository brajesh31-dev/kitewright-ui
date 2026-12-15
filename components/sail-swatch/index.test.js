import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sails,validSail} from './index.js';
test('sail options have unique IDs and distinct paper colors',()=>{
  assert.equal(sails.length,4);
  assert.equal(new Set(sails.map(s=>s.id)).size,4);
  assert.equal(new Set(sails.map(s=>s.paper)).size,4);
  assert.ok(sails.every(s=>Object.isFrozen(s)));
});
test('known finishes are canonical and unknown values fall back',()=>{
  assert.equal(validSail('indigo'),'indigo');
  for(const v of [null, undefined, 1, 'INDIGO','']) assert.equal(validSail(v),'persimmon');
});
