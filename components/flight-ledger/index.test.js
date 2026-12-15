import test from 'node:test';
import assert from 'node:assert/strict';
import {parseDate} from './index.js';
test('civil leap days are validated without a timezone or ISO round trip',()=>{
 for(const valid of ['2000-02-29','2024-02-29','2026-01-01','0001-12-31'])assert.equal(parseDate(valid),valid);
 for(const invalid of ['1900-02-29','2100-02-29','2026-02-29','2026-04-31','2026-13-01','2026-01-00','0000-01-01'])assert.equal(parseDate(invalid),'');
});
test('only canonical date-only strings are accepted',()=>{
 for(const invalid of [null,undefined,42,'2026-5-06','2026-05-6','2026-05-06Z','2026-05-06T00:00:00+05:30',' 2026-05-06'])assert.equal(parseDate(invalid),'');
});
