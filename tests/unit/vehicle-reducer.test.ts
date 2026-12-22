import { expect, test } from 'vitest';
import { initialVehicleState, vehicleReducer } from '../../src/features/vehicle-showcase/vehicle-reducer';

test('ready and error statuses leave user intent available', () => {
  const requested = vehicleReducer(initialVehicleState, { type: 'EXPLORE' });
  expect(vehicleReducer(requested, { type: 'ASSET_READY' })).toMatchObject({ status: 'ready', target: 1 });
  expect(vehicleReducer(requested, { type: 'ASSET_ERROR' })).toMatchObject({ status: 'fallback', mode: 'exploded' });
});

test('explore and assemble ignore stale animation completion', () => {
  const exploding = vehicleReducer({ ...initialVehicleState, status: 'ready' }, { type: 'EXPLORE' });
  expect(exploding.mode).toBe('transitioning');
  const reversing = vehicleReducer(
    vehicleReducer(exploding, { type: 'ANIMATION_PROGRESS', progress: 0.4, transitionId: exploding.transitionId }),
    { type: 'ASSEMBLE' },
  );
  expect(reversing).toMatchObject({ target: 0, progress: 0.4, selectedPartId: null, mode: 'transitioning' });
  expect(vehicleReducer(reversing, { type: 'ANIMATION_DONE', transitionId: exploding.transitionId })).toEqual(reversing);
  expect(vehicleReducer(reversing, { type: 'ANIMATION_DONE', transitionId: reversing.transitionId })).toMatchObject({
    progress: 0, mode: 'assembled',
  });
});

test.each([[0, 'assembled'], [0.25, 'partial'], [0.5, 'partial'], [1, 'exploded']] as const)(
  'manual progress %s selects %s', (value, mode) => {
    const result = vehicleReducer(initialVehicleState, { type: 'SET_PROGRESS', progress: value });
    expect(result).toMatchObject({ progress: value, target: value, mode });
  },
);

test('manual slider clamps and clears selection at zero', () => {
  const selected = vehicleReducer(initialVehicleState, { type: 'SELECT_PART', id: 'roof-panel' });
  expect(vehicleReducer(selected, { type: 'SET_PROGRESS', progress: -3 })).toMatchObject({
    progress: 0, mode: 'assembled', selectedPartId: null,
  });
  expect(vehicleReducer(selected, { type: 'SET_PROGRESS', progress: 50 }).progress).toBe(1);
});

test('selection from assembled explores and unknown ids do not change state', () => {
  const selected = vehicleReducer(initialVehicleState, { type: 'SELECT_PART', id: 'roof-panel' });
  expect(selected).toMatchObject({ selectedPartId: 'roof-panel', target: 1 });
  expect(vehicleReducer(selected, { type: 'SELECT_PART', id: 'unknown' })).toEqual(selected);
  expect(vehicleReducer(selected, { type: 'DESELECT' })).toMatchObject({ selectedPartId: null, target: 1 });
});

test('camera reset does not assemble and retry clears previous choice', () => {
  const selected = vehicleReducer(initialVehicleState, { type: 'SELECT_PART', id: 'side-left' });
  const reset = vehicleReducer(selected, { type: 'RESET_VIEW' });
  expect(reset.viewRevision).toBe(selected.viewRevision + 1);
  expect(reset.target).toBe(1);
  expect(vehicleReducer(reset, { type: 'RETRY' })).toMatchObject({
    status: 'loading', selectedPartId: null, progress: 0, target: 0,
  });
});

test('turning motion off settles current target and ignores stale frames', () => {
  const exploding = vehicleReducer(initialVehicleState, { type: 'EXPLORE' });
  const stopped = vehicleReducer(exploding, { type: 'SET_MOTION', reduced: true });
  expect(stopped).toMatchObject({ progress: 1, mode: 'exploded', reducedMotion: true });
  expect(vehicleReducer(stopped, { type: 'ANIMATION_PROGRESS', progress: 0.2, transitionId: exploding.transitionId })).toEqual(stopped);
  expect(vehicleReducer(stopped, { type: 'SET_MOTION', reduced: false })).toMatchObject({ progress: 1, mode: 'exploded' });
});
