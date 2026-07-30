import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import CanvasErrorBoundary from './CanvasErrorBoundary';

function AnimatedHeroShapes() {
  const torusRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const { clock } = state;
    const pointer = state.pointer || state.mouse || { x: 0, y: 0 };
    const t = clock.getElapsedTime();

    if (torusRef.current?.rotation) {
      torusRef.current.rotation.x = t * 0.3;
      torusRef.current.rotation.y = t * 0.4;
    }

    if (ringRef.current?.rotation) {
      ringRef.current.rotation.x = t * 0.2;
      ringRef.current.rotation.z = t * 0.1;
    }

    if (ring2Ref.current?.rotation) {
      ring2Ref.current.rotation.y = -t * 0.25;
      ring2Ref.current.rotation.z = t * 0.15;
    }

    if (groupRef.current?.rotation) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (pointer.x || 0) * 0.4, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -(pointer.y || 0) * 0.4, 0.05);
    }

  });

  return (
    <group ref={groupRef}>
      {/* Central Floating Torus Knot */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh ref={torusRef} position={[2, 0, 0]} scale={1.2}>
          <torusKnotGeometry args={[1, 0.3, 128, 32]} />
          <meshStandardMaterial
            color="#8b5cf6"
            roughness={0.1}
            metalness={0.8}
            emissive="#4c1d95"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>

      {/* Distorted Morphing Glowing Sphere */}
      <Float speed={3} rotationIntensity={1} floatIntensity={2.5}>
        <Sphere args={[1.2, 64, 64]} position={[-2.5, 0.5, -1]}>
          <MeshDistortMaterial
            color="#3b82f6"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.1}
            metalness={0.6}
            emissive="#1e3a8a"
            emissiveIntensity={0.4}
          />
        </Sphere>
      </Float>

      {/* Orbit Rings */}
      <mesh ref={ringRef} position={[2, 0, 0]} scale={1.8}>
        <ringGeometry args={[1.4, 1.45, 64]} />
        <meshBasicMaterial color="#a78bfa" side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>

      <mesh ref={ring2Ref} position={[-2.5, 0.5, -1]} scale={1.9}>
        <ringGeometry args={[1.3, 1.34, 64]} />
        <meshBasicMaterial color="#60a5fa" side={THREE.DoubleSide} transparent opacity={0.5} />
      </mesh>

      {/* Small floating accent shapes */}
      <Float speed={4} rotationIntensity={2} floatIntensity={3}>
        <mesh position={[0.5, 2.2, 1]} scale={0.4}>
          <octahedronGeometry args={[1]} />
          <meshStandardMaterial color="#ec4899" emissive="#9d174d" emissiveIntensity={0.8} wireframe />
        </mesh>
      </Float>

      <Float speed={3} rotationIntensity={2} floatIntensity={2}>
        <mesh position={[-1, -2, 0.5]} scale={0.5}>
          <icosahedronGeometry args={[1]} />
          <meshStandardMaterial color="#06b6d4" emissive="#155e75" emissiveIntensity={0.8} wireframe />
        </mesh>
      </Float>
    </group>
  );
}

const Hero3DCanvas: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`w-full h-full ${className || ''}`}>
      <CanvasErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
          <pointLight position={[-10, -5, -5]} intensity={1} color="#8b5cf6" />
          <pointLight position={[5, -5, 5]} intensity={1.2} color="#3b82f6" />
          <AnimatedHeroShapes />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

export default Hero3DCanvas;
