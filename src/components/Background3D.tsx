import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import CanvasErrorBoundary from './CanvasErrorBoundary';

function FloatingParticles({ count = 60 }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = React.useMemo(() => new THREE.Object3D(), []);

  const particles = React.useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() / 100;
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 30;
      const scale = 0.05 + Math.random() * 0.15;
      temp.push({ time, factor, speed, x, y, z, scale });
    }
    return temp;
  }, [count]);

  useFrame(() => {
    if (!mesh.current) return;
    particles.forEach((particle, i) => {
      particle.time += particle.speed;
      const t = particle.time;
      const factor = particle.factor;
      const s = Math.cos(t);

      dummy.position.set(
        particle.x + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        particle.y + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        particle.z + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );

      dummy.scale.set(particle.scale, particle.scale, particle.scale);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial
        color="#a78bfa"
        emissive="#6d28d9"
        emissiveIntensity={0.6}
        roughness={0.2}
        wireframe
      />
    </instancedMesh>
  );
}

function SceneContent() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const pointer = state.pointer || state.mouse || { x: 0, y: 0 };
    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, (pointer.y || 0) * 0.1, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (pointer.x || 0) * 0.1, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      <Stars radius={50} depth={50} count={2500} factor={4} saturation={0.5} fade speed={1.5} />
      <FloatingParticles count={60} />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#3b82f6" />
    </group>
  );
}

const Background3D: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
      <CanvasErrorBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 15], fov: 60 }}
          gl={{ alpha: true, antialias: true }}
          style={{ width: '100vw', height: '100vh' }}
        >
          <SceneContent />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

export default Background3D;
