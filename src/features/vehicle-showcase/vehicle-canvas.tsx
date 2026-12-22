'use client';

import { Canvas } from '@react-three/fiber';
import { VehicleScene, homeCamera } from './vehicle-scene';
import type { PartBinding } from './types';

export default function VehicleCanvas({ onReady, onError, ...props }: {
  parts: readonly PartBinding[];
  progress: number;
  selected: string | null;
  viewRevision: number;
  onSelect: (id: string) => void;
  onExplore: () => void;
  onReady: () => void;
  onError: () => void;
}) {
  return <Canvas frameloop="demand" dpr={[1, 1.8]} shadows={false}
    camera={{ position: homeCamera(), fov: window.innerWidth < 768 ? 50 : 36, near: 0.1, far: 100 }}
    onCreated={({ gl, invalidate }) => {
      gl.domElement.setAttribute('role', 'img');
      gl.domElement.setAttribute('aria-label', 'Model 3D ilustratif MPV; putar dengan menyeret, gulir untuk memperbesar');
      gl.domElement.addEventListener('webglcontextlost', onError, { once: true });
      invalidate();
      onReady();
    }}>
    <VehicleScene {...props} />
  </Canvas>;
}
