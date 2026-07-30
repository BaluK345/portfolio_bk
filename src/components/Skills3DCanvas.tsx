import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import CanvasErrorBoundary from './CanvasErrorBoundary';

interface SkillNodeProps {
  name: string;
  position: [number, number, number];
  color: string;
  shape?: 'sphere' | 'box' | 'octahedron';
}

function SkillNode({ name, position, color, shape = 'sphere' }: SkillNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current?.rotation) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });


  return (
    <Float speed={2.5} rotationIntensity={1} floatIntensity={2} position={position}>
      <group>
        <mesh ref={meshRef}>
          {shape === 'sphere' && <sphereGeometry args={[0.55, 32, 32]} />}
          {shape === 'box' && <boxGeometry args={[0.9, 0.9, 0.9]} />}
          {shape === 'octahedron' && <octahedronGeometry args={[0.7, 0]} />}
          <meshStandardMaterial
            color={color}
            roughness={0.2}
            metalness={0.7}
            emissive={color}
            emissiveIntensity={0.3}
          />
        </mesh>

        <Text
          position={[0, -0.9, 0]}
          fontSize={0.35}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          {name}
        </Text>
      </group>
    </Float>
  );
}

function SkillCloud() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const pointer = state.pointer || state.mouse || { x: 0, y: 0 };
    if (groupRef.current?.rotation) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (pointer.x || 0) * 0.3, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -(pointer.y || 0) * 0.3, 0.05);
    }
  });


  const skillsData: SkillNodeProps[] = [
    { name: 'React', position: [-3, 1.8, 0], color: '#38bdf8', shape: 'sphere' },
    { name: 'Python', position: [3, 1.5, -1], color: '#facc15', shape: 'octahedron' },
    { name: 'Node.js', position: [0, 2.2, 1], color: '#22c55e', shape: 'box' },
    { name: 'TensorFlow', position: [-2.5, -1.5, 0.5], color: '#f97316', shape: 'octahedron' },
    { name: 'Flutter', position: [2.5, -1.8, 0], color: '#06b6d4', shape: 'sphere' },
    { name: 'C++', position: [-1.2, 0.2, -1.5], color: '#3b82f6', shape: 'box' },
    { name: 'Java', position: [1.2, 0, 1.2], color: '#ef4444', shape: 'sphere' },
    { name: 'Data Science', position: [0, -2, -1], color: '#a855f7', shape: 'octahedron' },
  ];

  return (
    <group ref={groupRef}>
      {skillsData.map((skill, i) => (
        <SkillNode key={i} {...skill} />
      ))}
    </group>
  );
}

const Skills3DCanvas: React.FC = () => {
  return (
    <div className="w-full h-[400px] md:h-[450px]">
      <CanvasErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 7], fov: 50 }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#8b5cf6" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />
          <SkillCloud />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

export default Skills3DCanvas;
