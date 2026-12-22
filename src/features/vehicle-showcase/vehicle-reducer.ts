import { demoParts } from '../../content/demo-parts';
import { clampProgress } from './scene-transforms';
import type { VehicleEvent, VehicleMode, VehicleState } from './types';

const partIds = new Set(demoParts.map(({ id }) => id));

export const initialVehicleState: VehicleState = {
  status: 'loading',
  mode: 'assembled',
  progress: 0,
  target: 0,
  selectedPartId: null,
  reducedMotion: false,
  transitionId: 0,
  viewRevision: 0,
};

function modeFor(progress: number): VehicleMode {
  return progress === 0 ? 'assembled' : progress === 1 ? 'exploded' : 'partial';
}

function moveTo(state: VehicleState, target: 0 | 1): VehicleState {
  const settle = state.reducedMotion || state.status === 'fallback' || state.progress === target;
  return {
    ...state,
    target,
    transitionId: state.transitionId + 1,
    progress: settle ? target : state.progress,
    mode: settle ? modeFor(target) : 'transitioning',
    selectedPartId: target === 0 ? null : state.selectedPartId,
  };
}

export function vehicleReducer(state: VehicleState, event: VehicleEvent): VehicleState {
  switch (event.type) {
    case 'ASSET_READY':
      return { ...state, status: 'ready' };
    case 'ASSET_ERROR':
      return { ...state, status: 'fallback', progress: state.target, mode: modeFor(state.target), transitionId: state.transitionId + 1 };
    case 'EXPLORE':
      return moveTo(state, 1);
    case 'ASSEMBLE':
      return moveTo(state, 0);
    case 'SET_PROGRESS': {
      const progress = clampProgress(event.progress);
      return {
        ...state, progress, target: progress, transitionId: state.transitionId + 1,
        mode: modeFor(progress), selectedPartId: progress === 0 ? null : state.selectedPartId,
      };
    }
    case 'SELECT_PART':
      if (!partIds.has(event.id)) return state;
      return state.mode === 'assembled'
        ? { ...moveTo(state, 1), selectedPartId: event.id }
        : { ...state, selectedPartId: event.id };
    case 'DESELECT':
      return { ...state, selectedPartId: null };
    case 'RESET_VIEW':
      return { ...state, viewRevision: state.viewRevision + 1 };
    case 'SET_MOTION':
      if (state.reducedMotion === event.reduced) return state;
      return event.reduced && state.mode === 'transitioning'
        ? { ...state, reducedMotion: true, transitionId: state.transitionId + 1, progress: state.target, mode: modeFor(state.target) }
        : { ...state, reducedMotion: event.reduced };
    case 'ANIMATION_PROGRESS':
      return event.transitionId === state.transitionId && state.mode === 'transitioning'
        ? { ...state, progress: clampProgress(event.progress) }
        : state;
    case 'ANIMATION_DONE':
      return event.transitionId === state.transitionId && state.mode === 'transitioning'
        ? { ...state, progress: state.target, mode: modeFor(state.target) }
        : state;
    case 'RETRY':
      return { ...initialVehicleState, reducedMotion: state.reducedMotion, transitionId: state.transitionId + 1, viewRevision: state.viewRevision + 1 };
  }
}
