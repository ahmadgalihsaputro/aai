import type { Dispatch } from 'react';
import type { VehicleEvent, VehicleState } from './types';

export function ExploreControls({ state, dispatch }: { state: VehicleState; dispatch: Dispatch<VehicleEvent> }) {
  return <div className="explore-controls">
    <div className="explore-actions">
      <button type="button" className="button-primary" onClick={() => dispatch({ type: 'EXPLORE' })}>Eksplorasi komponen</button>
      <button type="button" className="button-secondary" onClick={() => dispatch({ type: 'ASSEMBLE' })}>Satukan kembali</button>
      <button type="button" className="button-secondary" onClick={() => dispatch({ type: 'RESET_VIEW' })}>Reset tampilan</button>
    </div>
    <label className="slider-label" htmlFor="explosion-range">
      Tingkat pemisahan <output>{Math.round(state.progress * 100)}%</output>
    </label>
    <input id="explosion-range" aria-label="Tingkat pemisahan" type="range" min={0} max={100}
      value={Math.round(state.progress * 100)}
      onChange={(event) => dispatch({ type: 'SET_PROGRESS', progress: Number(event.target.value) / 100 })} />
    <label className="motion-toggle">
      <input type="checkbox" checked={state.reducedMotion}
        onChange={(event) => dispatch({ type: 'SET_MOTION', reduced: event.target.checked })} />
      Matikan animasi
    </label>
  </div>;
}
