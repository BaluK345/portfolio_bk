
import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Scene3DProps {
  className?: string;
}

const Scene3D: React.FC<Scene3DProps> = ({ className }) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    
    let rotationX = 0;
    let rotationY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let animationFrameId: number;
    
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      // Calculate distance from center (normalized from -1 to 1)
      targetRotationX = ((e.clientY - centerY) / centerY) * 10;
      targetRotationY = ((e.clientX - centerX) / centerX) * 10;
    };
    
    const animate = () => {
      // Smoothly interpolate rotation
      rotationX += (targetRotationX - rotationX) * 0.05;
      rotationY += (targetRotationY - rotationY) * 0.05;
      
      if (scene) {
        scene.style.transform = `rotateX(${-rotationX}deg) rotateY(${rotationY}deg)`;
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    animate();
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  return (
    <div className={cn("perspective w-full h-full", className)}>
      <div 
        ref={sceneRef}
        className="preserve-3d w-full h-full transition-transform duration-300 ease-out"
      >
        {/* 3D Grid background */}
        <div className="absolute inset-0 grid-bg opacity-70"></div>
        
        {/* 3D floating elements */}
        <div className="preserve-3d absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">
          <div className="w-32 h-32 rounded-2xl bg-primary/20 backdrop-blur-md border border-primary/30 animate-float shadow-glow" 
            style={{ transform: 'translateZ(40px)' }}></div>
        </div>
        <div className="preserve-3d absolute bottom-1/4 right-1/4">
          <div className="w-24 h-24 rounded-full bg-secondary/20 backdrop-blur-md border border-secondary/30 animate-float shadow-glow" 
            style={{ animationDelay: '1s', transform: 'translateZ(80px)' }}></div>
        </div>
        <div className="preserve-3d absolute top-1/3 right-1/3">
          <div className="w-16 h-16 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 animate-float" 
            style={{ animationDelay: '1.5s', transform: 'translateZ(60px)' }}></div>
        </div>
        
        {/* Additional floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-white/20 animate-pulse-slow"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              transform: `translateZ(${Math.random() * 100}px)`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Scene3D;
