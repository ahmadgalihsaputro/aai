import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { Dispatch } from 'react';
import type { VehicleEvent, VehicleState } from './types';

export function useVehicleMotion(state: VehicleState, dispatch: Dispatch<VehicleEvent>) {
  const current = useRef(state.progress);
  const tween = useRef<gsap.core.Tween | null>(null);
  useEffect(() => {
    current.current = state.progress;
  }, [state.progress]);

  useEffect(() => {
    tween.current?.kill();
    if (state.mode !== 'transitioning' || state.status !== 'ready' || state.reducedMotion) return;
    const value = { progress: current.current };
    const id = state.transitionId;
    tween.current = gsap.to(value, {
      progress: state.target,
      duration: 0.9 * Math.abs(state.target - value.progress),
      ease: 'power2.inOut',
      onUpdate: () => dispatch({ type: 'ANIMATION_PROGRESS', progress: value.progress, transitionId: id }),
      onComplete: () => dispatch({ type: 'ANIMATION_DONE', transitionId: id }),
    });
    return () => { tween.current?.kill(); };
  }, [state.transitionId, state.mode, state.target, state.status, state.reducedMotion, dispatch]);
}
