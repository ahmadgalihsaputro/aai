import type { Vec3 } from './types';

export function clampProgress(progress: number): number {
  return Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
}

export function partPosition(baseline: Vec3, offset: Vec3, progress: number): Vec3 {
  const p = clampProgress(progress);
  return [
    baseline[0] + p * offset[0],
    baseline[1] + p * offset[1],
    baseline[2] + p * offset[2],
  ];
}
