import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import type { PartBinding } from './types';
import { ProxyVehicle } from './proxy-vehicle';

type Props = {
  parts: readonly PartBinding[];
  progress: number;
  selected: string | null;
  viewRevision: number;
  onSelect: (id: string) => void;
  onExplore: () => void;
};

export function homeCamera(): [number, number, number] {
  return window.innerWidth < 768 ? [5, 3.3, 8] : [3.2, 2.5, 5.4];
}

export function VehicleScene({ viewRevision, ...props }: Props) {
  const { camera, invalidate } = useThree();
  useEffect(() => {
    camera.position.set(...homeCamera());
    camera.lookAt(0, 0.22, 0);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, invalidate, viewRevision]);
  return <>
    <color attach="background" args={['#0b111b']} />
    <ambientLight intensity={1.8} />
    <directionalLight position={[5, 9, 7]} intensity={3.3} color="#e6f1ff" />
    <directionalLight position={[-6, 3, -5]} intensity={1.8} color="#82b5ff" />
    <spotLight position={[0, 8, -2]} intensity={65} angle={0.6} penumbra={0.8} />
    <ProxyVehicle {...props} />
    <ContactShadows position={[0, -0.8, 0]} opacity={0.28} scale={10} blur={3.5} far={4} />
    <OrbitControls key={viewRevision} target={[0, 0.22, 0]}
      enablePan={false} minDistance={6} maxDistance={15} minPolarAngle={0.3}
      maxPolarAngle={Math.PI / 2.05} enableDamping dampingFactor={0.09} />
  </>;
}
