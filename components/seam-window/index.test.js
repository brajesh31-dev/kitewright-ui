import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeSpan} from './index.js';
test('two absent endpoints use the documented interval',()=>{
  assert.deepEqual(normalizeSpan(null,null),{low:18,high:65});
});
test('bulk updates clamp, round and sort',()=>{
  assert.deepEqual(normalizeSpan(120.1,-4),{low:0,high:100});
  assert.deepEqual(normalizeSpan('68.1','15.56'),{low:16,high:68});
});
test('editing either edge leaves the other edge unchanged',()=>{
  assert.deepEqual(normalizeSpan(78,65,'low'),{low:65,high:65});
  assert.deepEqual(normalizeSpan(18,11,'high'),{low:18,high:18});
});
test('invalid endpoints use appropriate defaults',()=>{
  assert.deepEqual(normalizeSpan(Infinity,'nope'),{low:18,high:65});
});
