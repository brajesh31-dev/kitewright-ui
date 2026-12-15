import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeLogLabel,KitewrightFlightLog} from './index.js';
test('empty summary labels get a readable fallback',()=>{
 assert.equal(normalizeLogLabel('  '),'Flight notes');
 assert.equal(normalizeLogLabel('  Route note  '),'Route note');
 assert.equal(normalizeLogLabel('A'.repeat(500)).length,96);
 assert.deepEqual(KitewrightFlightLog.observedAttributes,['open','label']);
});
