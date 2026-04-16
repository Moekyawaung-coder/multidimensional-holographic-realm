'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function HolographicRepositoryStar({ name, size, color, orbitSpeed }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const time = useRef(0);

  useFrame((state) => {
    time.current += 0.008;
    if (meshRef.current) {
      meshRef.current.position.x = Math.cos(time.current * orbitSpeed) * 25;
      meshRef.current.position.z = Math.sin(time.current * orbitSpeed) * 25;
      meshRef.current.rotation.y = time.current * 2;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[size, 64, 64]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={3.5}
        toneMapped={false}
      />
      <Text position={[0, size + 3, 0]} fontSize={1.8} color="#00FF85">{name}</Text>
    </mesh>
  );
}

export default function EternalNeonUniverse() {
  const repoNames = ["Visionary Civilization", "Immortal AI", "Holographic Realm", "Leadership Pantheon", "Legacy Portfolio"];

  return (
    <Canvas camera={{ position: [0, 15, 80] }} style={{ background: '#000000' }}>
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 100, 0]} intensity={8} color="#00FF85" />
      
      {repoNames.map((name, i) => (
        <HolographicRepositoryStar 
          key={i}
          name={name}
          size={2.8 + i * 0.6}
          color={i % 2 === 0 ? "#00FF85" : "#C026D3"}
          orbitSpeed={0.3 + i * 0.1}
        />
      ))}
      
      <OrbitControls enablePan={true} enableZoom={true} autoRotate={true} autoRotateSpeed={0.2} />
    </Canvas>
 
);
}
