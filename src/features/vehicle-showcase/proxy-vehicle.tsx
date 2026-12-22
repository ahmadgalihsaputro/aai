import { useRef } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import type { Group } from 'three';
import { partPosition } from './scene-transforms';
import type { PartBinding } from './types';

type Props = {
  parts: readonly PartBinding[];
  progress: number;
  selected: string | null;
  onSelect: (id: string) => void;
  onExplore: () => void;
};

const metal = '#afc0c9';
const shade = '#566a78';
const glass = '#182d3e';

function Shell({ color = metal, selected = false }: { color?: string; selected?: boolean }) {
  return <meshStandardMaterial color={selected ? '#82b5ff' : color} metalness={0.7} roughness={0.3} emissive={selected ? '#2459dc' : '#000000'} emissiveIntensity={selected ? 0.25 : 0} side={2} />;
}

function Panel({ id, children, parts, progress, selected, onSelect }: Props & { id: string; children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  const part = parts.find((entry) => entry.id === id);
  if (!part) return null;
  const position = partPosition([0, 0, 0], part.offset, progress);
  return (
    <group ref={ref} name={part.nodeNames[0]} position={[...position]}
      onClick={(event: ThreeEvent<MouseEvent>) => {
        event.stopPropagation();
        if (event.delta > 5) return;
        onSelect(id);
      }}>
      {children}
      {selected === id && <pointLight intensity={1} distance={3} color="#82b5ff" />}
    </group>
  );
}

export function ProxyVehicle(props: Props) {
  const highlight = (id: string) => props.selected === id;
  return (
    <group rotation={[0, -0.32, 0]} onClick={(event) => {
      if (event.delta > 5 || props.progress > 0) return;
      event.stopPropagation();
      props.onExplore();
    }}>
      <group name="VEHICLE_CORE">
        <mesh position={[0, 0.65, 0]} castShadow><boxGeometry args={[1.35, 0.85, 2.05]} /><Shell color={glass} /></mesh>
        <mesh position={[0, 0.04, 0]} castShadow><boxGeometry args={[1.48, 0.24, 3.18]} /><Shell color="#394d5a" /></mesh>
        {[-1, 1].flatMap((x) => [-1, 1].map((z) => (
          <group key={`${x}-${z}`} position={[x * 0.78, -0.23, z * 1.03]} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow><cylinderGeometry args={[0.33, 0.33, 0.2, 24]} /><meshStandardMaterial color="#101922" roughness={0.88} /></mesh>
            <mesh position={[0, x * 0.105, 0]}><cylinderGeometry args={[0.17, 0.17, 0.008, 24]} /><meshStandardMaterial color="#b3c5cd" metalness={0.8} roughness={0.25} /></mesh>
          </group>
        )))}
        <mesh position={[0, 0.56, 1.05]} rotation={[-0.37, 0, 0]}><planeGeometry args={[1.27, 0.74]} /><meshStandardMaterial color="#91aeba" metalness={0.25} roughness={0.24} side={2} /></mesh>
      </group>
      <Panel {...props} id="front-panel">
        <mesh position={[0, 0.05, 1.35]} castShadow><boxGeometry args={[1.64, 0.42, 0.64]} /><Shell selected={highlight('front-panel')} /></mesh>
        <mesh position={[0, 0.3, 1.51]} rotation={[-0.16, 0, 0]} castShadow><boxGeometry args={[1.42, 0.08, 0.55]} /><Shell color={shade} selected={highlight('front-panel')} /></mesh>
        {[-1, 1].map((side) => <mesh key={side} position={[side * 0.58, 0.11, 1.688]}><boxGeometry args={[0.31, 0.11, 0.025]} /><meshStandardMaterial color="#e0e8dd" emissive="#8092a0" emissiveIntensity={0.27} /></mesh>)}
        <mesh position={[0, -0.03, 1.69]}><boxGeometry args={[0.74, 0.1, 0.025]} /><Shell color="#243645" /></mesh>
      </Panel>
      {(['side-left', 'side-right'] as const).map((id, index) => {
        const side = index ? -1 : 1;
        return <Panel {...props} id={id} key={id}>
          <mesh position={[side * 0.77, 0.06, 0]} castShadow><boxGeometry args={[0.08, 0.48, 2.2]} /><Shell selected={highlight(id)} /></mesh>
          <mesh position={[side * 0.71, 0.71, -0.06]} castShadow><boxGeometry args={[0.06, 0.43, 1.86]} /><Shell color={glass} selected={highlight(id)} /></mesh>
          <mesh position={[side * 0.76, 0.52, 0.13]}><boxGeometry args={[0.09, 0.9, 0.07]} /><Shell selected={highlight(id)} /></mesh>
          <mesh position={[side * 0.77, 0.17, -0.28]}><boxGeometry args={[0.02, 0.03, 0.23]} /><Shell color="#243645" /></mesh>
        </Panel>;
      })}
      <Panel {...props} id="roof-panel">
        <mesh position={[0, 1.04, -0.14]} castShadow><boxGeometry args={[1.45, 0.1, 2.14]} /><Shell selected={highlight('roof-panel')} /></mesh>
        {[-1, 1].map((side) => <mesh key={side} position={[side * 0.62, 1.1, -0.14]}><boxGeometry args={[0.05, 0.035, 1.64]} /><Shell color={shade} /></mesh>)}
      </Panel>
      <Panel {...props} id="rear-panel">
        <mesh position={[0, 0.08, -1.43]} castShadow><boxGeometry args={[1.62, 0.46, 0.54]} /><Shell selected={highlight('rear-panel')} /></mesh>
        <mesh position={[0, 0.51, -1.68]} rotation={[0.23, 0, 0]}><boxGeometry args={[1.27, 0.73, 0.06]} /><Shell color={glass} selected={highlight('rear-panel')} /></mesh>
        {[-1, 1].map((side) => <mesh key={side} position={[side * 0.62, 0.16, -1.71]}><boxGeometry args={[0.18, 0.2, 0.025]} /><meshStandardMaterial color="#a94e48" /></mesh>)}
      </Panel>
      <Panel {...props} id="floor-assy">
        <mesh position={[0, -0.17, 0]} castShadow><boxGeometry args={[1.36, 0.11, 2.86]} /><Shell color={shade} selected={highlight('floor-assy')} /></mesh>
        {[-1, 1].map((z) => <mesh key={z} position={[0, -0.22, z * 0.83]}><boxGeometry args={[1.38, 0.14, 0.13]} /><Shell color="#8499a4" selected={highlight('floor-assy')} /></mesh>)}
      </Panel>
    </group>
  );
}
