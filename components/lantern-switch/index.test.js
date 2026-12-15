import {test} from 'node:test';
import assert from 'node:assert/strict';
import {isCheckedAttribute} from './index.js';
test('binary switch follows native boolean-attribute presence',()=>{
  assert.equal(isCheckedAttribute(null),false);
  assert.equal(isCheckedAttribute(''),true);
  assert.equal(isCheckedAttribute('false'),true);
});
