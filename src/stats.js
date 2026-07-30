/**
 * Tiny numeric-stats helpers. Deliberately small: this repo exists so factory
 * agents have something real to modify and the guardrail something to check.
 */

/**
 * @param {number[]} xs
 * @returns {number}
 */
export function sum(xs) {
  return xs.reduce((a, b) => a + b, 0);
}

/**
 * @param {number[]} xs
 * @returns {number}
 */
export function mean(xs) {
  if (xs.length === 0) throw new RangeError('mean of empty list');
  return sum(xs) / xs.length;
}

/**
 * @param {number[]} xs
 * @returns {number}
 */
export function median(xs) {
  if (xs.length === 0) throw new RangeError('median of empty list');
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

/**
 * @param {number[]} xs
 * @returns {number}
 */
export function stdev(xs) {
  if (xs.length < 2) throw new RangeError('stdev requires at least 2 elements');
  const m = mean(xs);
  const ss = xs.reduce((acc, x) => acc + (x - m) ** 2, 0);
  return Math.sqrt(ss / (xs.length - 1));
}
