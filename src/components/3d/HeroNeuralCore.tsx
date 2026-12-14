import { useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { HERO_HOTSPOTS, type HeroHotspot } from '../../data/hotspots';

function OrbitalRingSystem({
  activeHotspotId,
  onSelectHotspot,
  scrollProgressRef,
}: {
  activeHotspotId: string | null;
  onSelectHotspot: (spot: HeroHotspot) => void;
  scrollProgressRef: MutableRefObject<number>;
}) {
  const outerGroupRef = useRef<THREE.Group>(null);
  const ringCyanRef = useRef<THREE.Mesh>(null);
  const ringAmberRef = useRef<THREE.Mesh>(null);
  const ringTiltRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const { nodes, edges, particlePositions } = useMemo(() => {
    const nodeCoords: [number, number, number][] = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.05 + (i % 3) * 0.22;
      const zOffset = Math.sin(i * 1.3) * 0.45;
      nodeCoords.push([Math.cos(angle) * radius, Math.sin(angle) * radius, zOffset]);
    }

    const edgePairs: [[number, number, number], [number, number, number]][] = [];
    for (let i = 0; i < nodeCoords.length; i++) {
      const next = (i + 1) % nodeCoords.length;
      edgePairs.push([nodeCoords[i], nodeCoords[next]]);
      if (i % 2 === 0) {
        const opp = (i + 4) % nodeCoords.length;
        edgePairs.push([nodeCoords[i], nodeCoords[opp]]);
      }
    }

    const pCount = 260;
    const positions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const angle = i * 2.39996;
      const r = 1.65 + ((i * 29) % 100) / 55;
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = Math.sin(angle) * r;
      positions[i * 3 + 2] = (((i * 17) % 100) / 50 - 1) * 1.1;
    }

    return { nodes: nodeCoords, edges: edgePairs, particlePositions: positions };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollP = scrollProgressRef.current;
    const pointerX = state.pointer.y * 0.22;
    const pointerY = state.pointer.x * 0.28;

    if (outerGroupRef.current) {
      outerGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.x,
        pointerX + scrollP * 0.35,
        0.06
      );
      outerGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.y,
        pointerY + Math.sin(t * 0.4) * 0.14 + scrollP * 0.9,
        0.06
      );
      const scale = 1 + scrollP * 0.1;
      outerGroupRef.current.scale.setScalar(scale);
    }

    if (ringCyanRef.current) {
      ringCyanRef.current.rotation.z += delta * (0.28 + scrollP * 0.5);
    }

    if (ringAmberRef.current) {
      ringAmberRef.current.rotation.z -= delta * (0.22 + scrollP * 0.4);
      ringAmberRef.current.rotation.x = 0.42 + Math.sin(t * 0.6) * 0.1;
    }

    if (ringTiltRef.current) {
      ringTiltRef.current.rotation.y += delta * 0.25;
      ringTiltRef.current.rotation.x = -0.55 + Math.cos(t * 0.45) * 0.08;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.z -= delta * 0.06;
    }
  });

  // Position the 4 AR hotspots in a clean ring around the central portrait
  const orbitalSpots = useMemo(() => {
    const coords: [number, number, number][] = [
      [1.82, 1.18, 0.35],
      [-1.82, 1.12, 0.35],
      [-1.82, -1.12, 0.35],
      [1.82, -1.12, 0.35],
    ];
    return HERO_HOTSPOTS.map((spot, idx) => ({
      ...spot,
      ringPosition: coords[idx % coords.length],
    }));
  }, []);

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3.5, 2.5, 4]} intensity={2.4} color="#ff6b2c" />
      <pointLight position={[-3.5, -2.5, 4]} intensity={2.4} color="#22d3ee" />

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color="#67e8f9"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>

      <group ref={outerGroupRef}>
        {/* Outer Geodesic AR Field Shell (hollow center keeps portrait crystal clear) */}
        <mesh>
          <icosahedronGeometry args={[2.35, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.14} />
        </mesh>

        {/* Primary Cyan Arc Ring */}
        <mesh ref={ringCyanRef}>
          <torusGeometry args={[1.92, 0.014, 12, 110]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Secondary Fiery Orange Dual-Tone Ring */}
        <mesh ref={ringAmberRef}>
          <torusGeometry args={[2.18, 0.01, 12, 110]} />
          <meshStandardMaterial
            color="#ff6b2c"
            emissive="#ff6b2c"
            emissiveIntensity={0.75}
          />
        </mesh>

        {/* Gyroscopic Violet Orbit Ring */}
        <mesh ref={ringTiltRef}>
          <torusGeometry args={[2.06, 0.008, 12, 96]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.45} />
        </mesh>

        {/* Orbital Vector Mesh */}
        {edges.map(([start, end], idx) => (
          <Line
            key={idx}
            points={[start, end]}
            color={idx % 3 === 0 ? '#ff6b2c' : '#22d3ee'}
            lineWidth={0.75}
            transparent
            opacity={0.22}
          />
        ))}

        {/* Orbital Nodes */}
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.048 : 0.028, 10, 10]} />
            <meshBasicMaterial color={idx % 3 === 0 ? '#ff6b2c' : '#22d3ee'} />
          </mesh>
        ))}

        {/* 4 Interactive AR Spatial Target Nodes */}
        {orbitalSpots.map((spot) => {
          const isSelected = activeHotspotId === spot.id;
          const isHovered = hoveredId === spot.id;
          return (
            <group key={spot.id} position={spot.ringPosition}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectHotspot(spot);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredId(spot.id);
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  setHoveredId(null);
                  document.body.style.cursor = 'auto';
                }}
              >
                <sphereGeometry args={[isSelected || isHovered ? 0.14 : 0.1, 16, 16]} />
                <meshStandardMaterial
                  color={spot.color}
                  emissive={spot.color}
                  emissiveIntensity={isSelected ? 2.4 : 1.2}
                />
              </mesh>
              <mesh>
                <ringGeometry args={[0.17, 0.22, 24]} />
                <meshBasicMaterial
                  color={spot.color}
                  side={THREE.DoubleSide}
                  transparent
                  opacity={isSelected ? 0.9 : 0.35}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
}

export default function HeroNeuralCore({
  isVisible,
  activeHotspotId,
  onSelectHotspot,
  scrollProgressRef,
}: {
  isVisible: boolean;
  activeHotspotId: string | null;
  onSelectHotspot: (spot: HeroHotspot) => void;
  scrollProgressRef: MutableRefObject<number>;
}) {
  return (
    <div className="h-full w-full" aria-label="Interactive 3D AR telemetry core surrounding portrait">
      <Canvas
        camera={{ position: [0, 0, 5.9], fov: 44 }}
        dpr={[1, 1.75]}
        frameloop={isVisible ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <OrbitalRingSystem
          activeHotspotId={activeHotspotId}
          onSelectHotspot={onSelectHotspot}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </div>
  );
}
