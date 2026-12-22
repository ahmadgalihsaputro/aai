export type Vec3 = readonly [number, number, number];
export type AssetStatus = 'loading' | 'ready' | 'fallback';
export type VehicleMode = 'assembled' | 'transitioning' | 'exploded' | 'partial';

export interface PartMeta {
  id: string;
  name: string;
  description: string;
  processHint: string;
  imagePath: string;
  verification: 'illustrative' | 'publicly-listed' | 'verified-internal';
  assetStatus: 'pending' | 'ready';
}

export interface PartBinding {
  id: string;
  nodeNames: readonly string[];
  offset: Vec3;
}

export interface VehicleState {
  status: AssetStatus;
  mode: VehicleMode;
  progress: number;
  target: number;
  selectedPartId: string | null;
  reducedMotion: boolean;
  transitionId: number;
  viewRevision: number;
}

export type VehicleEvent =
  | { type: 'ASSET_READY' | 'ASSET_ERROR' | 'EXPLORE' | 'ASSEMBLE' | 'DESELECT' | 'RESET_VIEW' | 'RETRY' }
  | { type: 'SET_PROGRESS'; progress: number }
  | { type: 'SELECT_PART'; id: string }
  | { type: 'SET_MOTION'; reduced: boolean }
  | { type: 'ANIMATION_PROGRESS'; progress: number; transitionId: number }
  | { type: 'ANIMATION_DONE'; transitionId: number };
