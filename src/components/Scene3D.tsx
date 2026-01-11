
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
      targetRotationX = ((e.clientY - centerY) / centerY) * 12;
      targetRotationY = ((e.clientX - centerX) / centerX) * 12;
    };
    
    const animate = () => {
      // Smoothly interpolate rotation
      rotationX += (targetRotationX - rotationX) * 0.04;
      rotationY += (targetRotationY - rotationY) * 0.04;
      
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
    <div className={cn("perspective-deep w-full h-full", className)}>
      <div 
        ref={sceneRef}
        className="preserve-3d w-full h-full transition-transform duration-500 ease-out"
      >
        {/* Enhanced 3D Grid background */}
        <div className="absolute inset-0 grid-bg opacity-60"></div>
        
        {/* Floating 3D Geometric Shapes */}
        {/* Main large cube-like shape */}
        <div className="preserve-3d absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2">
          <div 
            className="w-36 h-36 rounded-3xl float-3d glass-card" 
            style={{ 
              transform: 'translateZ(60px) rotateX(15deg) rotateY(-15deg)',
              background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%)',
              boxShadow: '0 20px 60px rgba(147, 51, 234, 0.15), inset 0 2px 0 rgba(255,255,255,0.8)'
            }}
          >
            <div className="absolute inset-0 rounded-3xl shimmer"></div>
          </div>
        </div>

        {/* Secondary sphere */}
        <div className="preserve-3d absolute bottom-1/4 right-1/4">
          <div 
            className="w-28 h-28 rounded-full float-3d" 
            style={{ 
              animationDelay: '1.5s',
              transform: 'translateZ(100px)',
              background: 'linear-gradient(145deg, rgba(6, 182, 212, 0.2) 0%, rgba(147, 51, 234, 0.15) 100%)',
              boxShadow: '0 25px 50px rgba(6, 182, 212, 0.2), inset 0 -10px 30px rgba(6, 182, 212, 0.1), inset 0 10px 30px rgba(255,255,255,0.6)',
              border: '1px solid rgba(255,255,255,0.7)'
            }}
          ></div>
        </div>

        {/* Tertiary diamond shape */}
        <div className="preserve-3d absolute top-1/4 right-1/3">
          <div 
            className="w-20 h-20 float-3d" 
            style={{ 
              animationDelay: '2s',
              transform: 'translateZ(80px) rotate(45deg)',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(147, 51, 234, 0.1) 100%)',
              borderRadius: '8px',
              boxShadow: '0 15px 40px rgba(147, 51, 234, 0.15)',
              border: '1px solid rgba(147, 51, 234, 0.15)'
            }}
          ></div>
        </div>

        {/* 3D Ring/Torus-like element */}
        <div className="preserve-3d absolute top-2/3 left-1/3">
          <div 
            className="w-32 h-32 rounded-full border-4 float-3d"
            style={{
              animationDelay: '0.5s',
              transform: 'translateZ(50px) rotateX(60deg)',
              borderColor: 'rgba(147, 51, 234, 0.2)',
              background: 'transparent',
              boxShadow: '0 10px 30px rgba(147, 51, 234, 0.1), inset 0 0 20px rgba(147, 51, 234, 0.05)'
            }}
          ></div>
        </div>

        {/* Additional floating prism */}
        <div className="preserve-3d absolute top-1/5 left-2/3">
          <div 
            className="w-24 h-24 float-3d"
            style={{
              animationDelay: '3s',
              transform: 'translateZ(90px) rotateX(20deg) rotateY(30deg)',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(6, 182, 212, 0.1) 100%)',
              borderRadius: '16px',
              boxShadow: '0 20px 50px rgba(6, 182, 212, 0.15), inset 0 2px 0 rgba(255,255,255,0.9)',
              border: '1px solid rgba(6, 182, 212, 0.2)'
            }}
          ></div>
        </div>

        {/* Orbiting elements */}
        <div className="preserve-3d absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="orbit-3d" style={{ animationDuration: '25s' }}>
            <div 
              className="w-4 h-4 rounded-full absolute"
              style={{
                transform: 'translateX(150px) translateZ(30px)',
                background: 'linear-gradient(135deg, hsl(262, 83%, 58%) 0%, hsl(195, 85%, 50%) 100%)',
                boxShadow: '0 4px 20px rgba(147, 51, 234, 0.4)'
              }}
            ></div>
          </div>
          <div className="orbit-3d" style={{ animationDuration: '30s', animationDirection: 'reverse' }}>
            <div 
              className="w-3 h-3 rounded-full absolute"
              style={{
                transform: 'translateX(200px) translateZ(50px)',
                background: 'linear-gradient(135deg, hsl(195, 85%, 50%) 0%, hsl(262, 83%, 58%) 100%)',
                boxShadow: '0 4px 15px rgba(6, 182, 212, 0.4)'
              }}
            ></div>
          </div>
        </div>

        {/* Morphing blob element */}
        <div className="preserve-3d absolute bottom-1/3 right-1/5">
          <div 
            className="w-40 h-40 morph-blob"
            style={{
              background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.08) 0%, rgba(6, 182, 212, 0.08) 50%, rgba(147, 51, 234, 0.06) 100%)',
              boxShadow: '0 30px 60px rgba(147, 51, 234, 0.1)',
              border: '1px solid rgba(147, 51, 234, 0.1)'
            }}
          ></div>
        </div>
        
        {/* Floating particles with 3D depth */}
        {Array.from({ length: 35 }).map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full animate-pulse-slow"
            style={{
              width: `${Math.random() * 10 + 3}px`,
              height: `${Math.random() * 10 + 3}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              transform: `translateZ(${Math.random() * 150}px)`,
              animationDuration: `${Math.random() * 4 + 3}s`,
              background: Math.random() > 0.5 
                ? 'linear-gradient(135deg, rgba(147, 51, 234, 0.4) 0%, rgba(147, 51, 234, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(6, 182, 212, 0.4) 0%, rgba(6, 182, 212, 0.1) 100%)',
              boxShadow: `0 2px 8px ${Math.random() > 0.5 ? 'rgba(147, 51, 234, 0.3)' : 'rgba(6, 182, 212, 0.3)'}`
            }}
          ></div>
        ))}

        {/* Light rays effect */}
        <div 
          className="absolute -top-20 left-1/4 w-1 h-80 opacity-20"
          style={{
            background: 'linear-gradient(180deg, rgba(147, 51, 234, 0.5) 0%, transparent 100%)',
            transform: 'translateZ(20px) rotate(15deg)',
            filter: 'blur(20px)'
          }}
        ></div>
        <div 
          className="absolute -top-10 right-1/3 w-1 h-60 opacity-15"
          style={{
            background: 'linear-gradient(180deg, rgba(6, 182, 212, 0.5) 0%, transparent 100%)',
            transform: 'translateZ(30px) rotate(-10deg)',
            filter: 'blur(15px)'
          }}
        ></div>
      </div>
    </div>
  );
};

export default Scene3D;
