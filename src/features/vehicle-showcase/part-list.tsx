import type { Dispatch } from 'react';
import type { PartMeta, VehicleEvent } from './types';

export function PartList({ parts, selected, dispatch }: {
  parts: readonly PartMeta[];
  selected: string | null;
  dispatch: Dispatch<VehicleEvent>;
}) {
  return <div className="part-list" aria-label="Kategori komponen">
    <h2>Enam kelompok komponen</h2>
    <div className="part-buttons">
      {parts.map(({ id, name }, index) => <button type="button" className="part-button" key={id}
        aria-pressed={selected === id}
        onClick={() => dispatch({ type: 'SELECT_PART', id })}>
        <span className="part-index">{String(index + 1).padStart(2, '0')}</span>{name}
      </button>)}
    </div>
  </div>;
}
