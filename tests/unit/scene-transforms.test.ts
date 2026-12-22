import { expect, test } from 'vitest';
import { partPosition } from '../../src/features/vehicle-showcase/scene-transforms';

test('part position interpolates from immutable baseline to exact endpoint', () => {
  const baseline = [0.1, 0.2, -0.3] as const;
  const offset = [1, 0.4, -2] as const;
  expect(partPosition(baseline, offset, 0)).toEqual([0.1, 0.2, -0.3]);
  expect(partPosition(baseline, offset, 0.5)).toEqual([0.6, 0.4, -1.3]);
  expect(partPosition(baseline, offset, 1)).toEqual([1.1, 0.6000000000000001, -2.3]);
  expect(baseline).toEqual([0.1, 0.2, -0.3]);
});

test('ten reversal cycles always return to baseline without drift', () => {
  const baseline = [1, 2, 3] as const;
  for (let cycle = 0; cycle < 10; cycle++) {
    expect(partPosition(baseline, [1.05, 0.15, 0], 1)).toEqual([2.05, 2.15, 3]);
    const assembled = partPosition(baseline, [1.05, 0.15, 0], 0);
    expect(Math.max(...assembled.map((value, axis) => Math.abs(value - baseline[axis])))).toBeLessThanOrEqual(1e-5);
  }
});

test('invalid or out-of-range progress never produces NaN', () => {
  expect(partPosition([1, 2, 3], [1, 1, 1], NaN)).toEqual([1, 2, 3]);
  expect(partPosition([1, 2, 3], [1, 1, 1], -10)).toEqual([1, 2, 3]);
  expect(partPosition([1, 2, 3], [1, 1, 1], Infinity)).toEqual([1, 2, 3]);
  expect(partPosition([1, 2, 3], [1, 1, 1], 200)).toEqual([2, 3, 4]);
});
