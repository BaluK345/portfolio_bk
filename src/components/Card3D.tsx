
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Card3DProps {
  className?: string;
  children: React.ReactNode;
  depth?: number;
  style?: React.CSSProperties;
}

const Card3D = ({ className, children, depth = 20, style }: Card3DProps) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // Calculate rotation based on mouse position relative to center
    const rotateY = ((mouseX - centerX) / (rect.width / 2)) * 10;
    const rotateX = ((mouseY - centerY) / (rect.height / 2)) * -10;
    
    setRotation({ x: rotateX, y: rotateY });
  };
  
  const handleMouseEnter = () => {
    setIsHovered(true);
  };
  
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };
  
  return (
    <div 
      ref={cardRef}
      className={cn(
        "perspective relative rounded-xl overflow-hidden bg-card border border-border/50",
        isHovered ? "shadow-glow" : "",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={style}
    >
      <div 
        className="preserve-3d w-full h-full transition-transform duration-200"
        style={{ 
          transform: isHovered 
            ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` 
            : 'rotateX(0) rotateY(0)',
        }}
      >
        {/* Main content */}
        <div className="relative z-10">
          {children}
        </div>
        
        {/* 3D Effect layers */}
        {isHovered && (
          <>
            <div 
              className="absolute inset-0 opacity-50 bg-gradient-to-br from-primary/10 to-secondary/10"
              style={{ transform: `translateZ(${depth/4}px)` }}
            ></div>
            <div 
              className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              style={{ transform: `translateZ(${depth/2}px)` }}
            ></div>
            <div 
              className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent"
              style={{ transform: `translateZ(${depth/2}px)` }}
            ></div>
          </>
        )}
      </div>
    </div>
  );
};

export default Card3D;
