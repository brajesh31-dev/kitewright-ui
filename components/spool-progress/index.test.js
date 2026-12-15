import test from 'node:test';
import assert from 'node:assert/strict';
import {progressState} from './index.js';
test('accepts independently controlled value and upper bound',()=>{
 assert.deepEqual(progressState('26','80'),{value:26,max:80,ratio:.325});
 assert.deepEqual(progressState(1.25,2),{value:1.25,max:2,ratio:.625});
});
test('bounds readings to known percentages and supplies robust defaults',()=>{
 assert.deepEqual(progressState(220,120),{value:120,max:120,ratio:1});
 assert.deepEqual(progressState(-1,20),{value:0,max:20,ratio:0});
 assert.deepEqual(progressState('x',0),{value:0,max:100,ratio:0});
 assert.deepEqual(progressState(null,null),{value:0,max:100,ratio:0});
 assert.deepEqual(progressState(Infinity,-5),{value:0,max:100,ratio:0});
});
