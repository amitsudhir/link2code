import test from 'node:test';
import assert from 'node:assert/strict';
import { extract } from '../public/extract.mjs';

test('extracts an explicit referral code', () => {
  assert.deepEqual(extract('https://example.com/?referral_code=ABC123'), [
    { key: 'referral_code', code: 'ABC123', confidence: 'Explicit code parameter' }
  ]);
});

test('extracts a percent-encoded referral parameter', () => {
  assert.equal(extract('referral_code%3DABC123')[0]?.code, 'ABC123');
});

test('deduplicates repeated parameters', () => {
  assert.equal(extract('?ref=ABC123&ref=ABC123').length, 1);
});

test('ignores unrelated parameters and malformed codes', () => {
  assert.deepEqual(extract('?other=ABC123&ref=AB'), []);
});

test('recognizes BHIM-format identifiers without claiming verification', () => {
  assert.equal(extract('https://bhim.onelink.me/?af_sub1=ABC123')[0]?.confidence, 'BHIM format match');
});
