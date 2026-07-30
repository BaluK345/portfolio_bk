import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface Card3DProps {
  className?: string;
  children: React.ReactNode;
  depth?: number;
  maxAngle?: number;
  style?: React.CSSProperties;
}

const Card3D = ({ className, children, depth = 30, maxAngle = 15, style }: Card3DProps) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const percentX = (mouseX / rect.width) * 100;
    const percentY = (mouseY / rect.height) * 100;
    
    const rotateY = ((mouseX - rect.width / 2) / (rect.width / 2)) * maxAngle;
    const rotateX = ((mouseY - rect.height / 2) / (rect.height / 2)) * -maxAngle;
    
    setRotation({ x: rotateX, y: rotateY });
    setGlarePos({ x: percentX, y: percentY, opacity: 0.25 });
  };
  
  const handleMouseEnter = () => {
    setIsHovered(true);
  };
  
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
    setGlarePos(prev => ({ ...prev, opacity: 0 }));
  };
  
  return (
    <div 
      ref={cardRef}
      className={cn(
        "perspective relative rounded-2xl overflow-hidden bg-card/80 backdrop-blur-xl border border-white/10 transition-all duration-300",
        isHovered ? "shadow-glow border-primary/50" : "",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={style}
    >
      <div 
        className="preserve-3d w-full h-full transition-transform duration-200 ease-out p-1"
        style={{ 
          transform: isHovered 
            ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateZ(${depth / 2}px)` 
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
        }}
      >
        {/* Main content */}
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
        
        {/* 3D Glare & Specular Reflection Layer */}
        <div 
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-20"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 60%)`,
            opacity: glarePos.opacity,
          }}
        />

        {/* 3D Depth Highlight Lines */}
        {isHovered && (
          <>
            <div 
              className="pointer-events-none absolute inset-0 opacity-40 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"
              style={{ transform: `translateZ(${depth / 3}px)` }}
            />
            <div 
              className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/80 to-transparent"
              style={{ transform: `translateZ(${depth / 1.5}px)` }}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Card3D;
