import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sum, mean, median, stdev } from '../src/stats.js';

test('sum', () => {
  assert.equal(sum([]), 0);
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(sum([-1, 1]), 0);
});

test('mean', () => {
  assert.equal(mean([2, 4]), 3);
  assert.equal(mean([5]), 5);
  assert.throws(() => mean([]), RangeError);
});

test('median odd/even', () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 3, 2]), 2.5);
  assert.equal(median([7]), 7);
  assert.throws(() => median([]), RangeError);
});

test('stdev', () => {
  assert.equal(stdev([1, 2, 3, 4, 5]), Math.sqrt(2.5));
  assert.equal(stdev([2, 4]), Math.sqrt(2));
  assert.throws(() => stdev([1]), RangeError);
  assert.throws(() => stdev([]), RangeError);
});
