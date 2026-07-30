import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import CanvasErrorBoundary from './CanvasErrorBoundary';

function DigitalGlobe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const { clock } = state;
    const pointer = state.pointer || state.mouse || { x: 0, y: 0 };
    const t = clock.getElapsedTime();

    if (meshRef.current?.rotation) {
      meshRef.current.rotation.y = t * 0.2;
      meshRef.current.rotation.x = Math.sin(t * 0.1) * 0.2;
    }

    if (outerRingRef.current?.rotation) {
      outerRingRef.current.rotation.z = t * 0.15;
      outerRingRef.current.rotation.x = t * 0.1;
    }

    if (groupRef.current?.rotation) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (pointer.x || 0) * 0.3, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -(pointer.y || 0) * 0.3, 0.05);
    }

  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
        {/* Core glowing sphere */}
        <Sphere ref={meshRef} args={[1.8, 24, 24]}>
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#4c1d95"
            emissiveIntensity={0.8}
            wireframe
            roughness={0.1}
          />
        </Sphere>

        {/* Inner solid sphere glow */}
        <Sphere args={[1.3, 32, 32]}>
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#1d4ed8"
            emissiveIntensity={0.6}
            transparent
            opacity={0.6}
          />
        </Sphere>

        {/* Outer connection ring */}
        <mesh ref={outerRingRef} scale={2.4}>
          <torusGeometry args={[1, 0.03, 16, 100]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.7} />
        </mesh>
      </Float>
    </group>
  );
}

const Contact3DCanvas: React.FC = () => {
  return (
    <div className="w-full h-[350px] md:h-[400px]">
      <CanvasErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#8b5cf6" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#06b6d4" />
          <DigitalGlobe />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

export default Contact3DCanvas;
