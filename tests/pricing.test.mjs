import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../src/content.js';
import { planDisplayOrder, isRecommended, planPrice } from '../src/pricing.mjs';

test('anchor and recommendation use existing plans without changing the catalog', () => {
  for (const input of Object.values(catalog)) {
    const snapshot = JSON.stringify(input);
    const result = planDisplayOrder(input);
    assert.equal(result.length, input.length);
    assert.equal(result[0].amount, Math.max(...input.map(x => x.amount)));
    assert.ok(isRecommended(result[1]));
    assert.deepEqual(new Set(result), new Set(input));
    assert.equal(JSON.stringify(input), snapshot);
  }
});
test('monthly, annual discount and daily equivalents preserve approved prices', () => {
  assert.deepEqual(planPrice({amount:70}, false), {total:70,monthly:70,daily:2.33});
  assert.deepEqual(planPrice({amount:70}, true), {total:756,monthly:63,daily:2.07});
  assert.deepEqual(planPrice({amount:10}, true), {total:108,monthly:9,daily:.30});
  assert.deepEqual(planPrice({amount:130, quote:true}, true), {total:null,monthly:null,daily:null});
  assert.equal(planPrice({amount:130,quote:true},false).total,130);
});
