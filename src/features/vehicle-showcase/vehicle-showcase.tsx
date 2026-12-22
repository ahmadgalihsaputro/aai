'use client';

import { useEffect, useReducer } from 'react';
import dynamic from 'next/dynamic';
import { initialVehicleState, vehicleReducer } from './vehicle-reducer';
import { useVehicleMotion } from './motion-controller';
import { ExploreControls } from './explore-controls';
import { PartList } from './part-list';
import { PartDetail } from './part-detail';
import { ViewerFallback } from './viewer-fallback';
import type { PartBinding, PartMeta } from './types';

const VehicleCanvas = dynamic(() => import('./vehicle-canvas'), { ssr: false });

export function VehicleShowcase({ parts, bindings, posterUrl }: {
  parts: readonly PartMeta[];
  bindings: readonly PartBinding[];
  posterUrl: string;
}) {
  const [state, dispatch] = useReducer(vehicleReducer, initialVehicleState);
  useVehicleMotion(state, dispatch);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => dispatch({ type: 'SET_MOTION', reduced: media.matches });
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    if (state.status !== 'loading') return;
    const timeout = window.setTimeout(() => dispatch({ type: 'ASSET_ERROR' }), 12000);
    return () => window.clearTimeout(timeout);
  }, [state.status, state.viewRevision]);
  const selected = parts.find(({ id }) => id === state.selectedPartId);
  return <section id="explore" className="showcase" aria-label="Eksplorasi kendaraan">
    <div className="showcase-head">
      <div><span className="eyebrow">EXPLODED VIEW / 01</span><h2>Di balik setiap bentuk, ada proses.</h2></div>
      <p>Jelajahi enam bagian ilustratif dalam satu model MPV konseptual.</p>
    </div>
    <div className="showcase-grid">
      <div className="showcase-visual">
        <div className="canvas-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="vehicle-poster" src={state.status === 'fallback' && state.progress > 0
            ? '/assets/vehicle/exploded.webp' : posterUrl} width={1280} height={800}
            alt={`Ilustrasi MPV konseptual ${state.progress > 0 ? 'terurai' : 'utuh'}`}
            hidden={state.status === 'ready'} />
          {state.status !== 'fallback' && <ViewerFallback
            onError={() => dispatch({ type: 'ASSET_ERROR' })}><VehicleCanvas
            parts={bindings} progress={state.progress} selected={state.selectedPartId}
            viewRevision={state.viewRevision} onSelect={(id) => dispatch({ type: 'SELECT_PART', id })}
            onExplore={() => dispatch({ type: 'EXPLORE' })}
            onReady={() => dispatch({ type: 'ASSET_READY' })}
            onError={() => dispatch({ type: 'ASSET_ERROR' })} /></ViewerFallback>}
          <span className="canvas-label">Ilustrasi MPV · bukan model OEM</span>
        </div>
        <p role="status" className="load-status">
          {state.status === 'fallback' ? 'Visual 3D tidak tersedia. Gunakan daftar komponen atau coba lagi.' :
            state.status === 'ready' ? 'Tampilan 3D siap. Seret untuk memutar kendaraan.' : 'Menyiapkan tampilan 3D…'}
        </p>
        {state.status === 'fallback' && <button type="button" className="button-secondary"
          onClick={() => dispatch({ type: 'RETRY' })}>Coba lagi tampilan 3D</button>}
        {state.status === 'ready' && <ExploreControls state={state} dispatch={dispatch} />}
      </div>
      <PartList parts={parts} selected={state.selectedPartId} dispatch={dispatch} />
      <PartDetail part={selected} />
    </div>
    <p className="showcase-note">Ilustrasi MPV. Pemetaan produk OEM belum terverifikasi.</p>
  </section>;
}
