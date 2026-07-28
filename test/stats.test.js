import { test } from 'node:test';
import assert from 'node:assert/strict';
import { range } from '../src/stats.js';
import { sum, mean, median } from '../src/stats.js';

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

test('range', () => {
  assert.equal(range([3, 1, 4]), 3);
  assert.equal(range([5]), 0);
  assert.equal(range([-2, -5, 10]), 15);
  assert.throws(() => range([]), RangeError);
});
