
import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface Card3DProps {
  className?: string;
  children: React.ReactNode;
  depth?: number;
  style?: React.CSSProperties;
  glowColor?: 'primary' | 'secondary' | 'neutral';
}

const Card3D = ({ className, children, depth = 25, style, glowColor = 'primary' }: Card3DProps) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const glowColors = {
    primary: {
      gradient: 'from-primary/10 to-secondary/10',
      border: 'rgba(147, 51, 234, 0.3)',
      shadow: 'rgba(147, 51, 234, 0.2)',
      shimmer: 'rgba(147, 51, 234, 0.1)'
    },
    secondary: {
      gradient: 'from-secondary/10 to-primary/10',
      border: 'rgba(6, 182, 212, 0.3)',
      shadow: 'rgba(6, 182, 212, 0.2)',
      shimmer: 'rgba(6, 182, 212, 0.1)'
    },
    neutral: {
      gradient: 'from-gray-200/30 to-gray-100/30',
      border: 'rgba(0, 0, 0, 0.1)',
      shadow: 'rgba(0, 0, 0, 0.1)',
      shimmer: 'rgba(255, 255, 255, 0.5)'
    }
  };

  const colors = glowColors[glowColor];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // Calculate rotation based on mouse position relative to center
    const rotateY = ((mouseX - centerX) / (rect.width / 2)) * 12;
    const rotateX = ((mouseY - centerY) / (rect.height / 2)) * -12;

    // Calculate mouse position for light effect
    const x = ((mouseX - rect.left) / rect.width) * 100;
    const y = ((mouseY - rect.top) / rect.height) * 100;

    setRotation({ x: rotateX, y: rotateY });
    setMousePosition({ x, y });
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
        "perspective relative rounded-2xl overflow-hidden transition-all duration-500",
        "bg-white/90 backdrop-blur-xl",
        isHovered ? "shadow-3d-hover" : "shadow-3d",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        border: `1px solid ${isHovered ? colors.border : 'rgba(147, 51, 234, 0.08)'}`,
      }}
    >
      <div
        className="preserve-3d w-full h-full transition-transform duration-300 ease-out"
        style={{
          transform: isHovered
            ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateZ(10px)`
            : 'rotateX(0) rotateY(0) translateZ(0)',
        }}
      >
        {/* Main content */}
        <div className="relative z-10">
          {children}
        </div>

        {/* 3D Effect layers */}
        {isHovered && (
          <>
            {/* Gradient overlay based on mouse position */}
            <div
              className={cn("absolute inset-0 opacity-60 bg-gradient-to-br", colors.gradient)}
              style={{
                transform: `translateZ(${depth / 4}px)`,
                background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, ${colors.shimmer} 0%, transparent 60%)`
              }}
            ></div>

            {/* Top highlight line */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                transform: `translateZ(${depth / 2}px)`,
                background: `linear-gradient(90deg, transparent 0%, ${colors.border} 50%, transparent 100%)`
              }}
            ></div>

            {/* Bottom highlight line */}
            <div
              className="absolute bottom-0 left-0 right-0 h-px"
              style={{
                transform: `translateZ(${depth / 2}px)`,
                background: `linear-gradient(90deg, transparent 0%, ${colors.border} 50%, transparent 100%)`
              }}
            ></div>

            {/* Left edge highlight */}
            <div
              className="absolute top-0 bottom-0 left-0 w-px"
              style={{
                transform: `translateZ(${depth / 3}px)`,
                background: `linear-gradient(180deg, transparent 0%, ${colors.border} 50%, transparent 100%)`
              }}
            ></div>

            {/* Right edge highlight */}
            <div
              className="absolute top-0 bottom-0 right-0 w-px"
              style={{
                transform: `translateZ(${depth / 3}px)`,
                background: `linear-gradient(180deg, transparent 0%, ${colors.border} 50%, transparent 100%)`
              }}
            ></div>

            {/* Inner glow effect */}
            <div
              className="absolute inset-0 opacity-40 rounded-2xl"
              style={{
                transform: `translateZ(${depth / 5}px)`,
                boxShadow: `inset 0 0 60px ${colors.shadow}`
              }}
            ></div>

            {/* 3D depth shadow */}
            <div
              className="absolute -bottom-2 left-4 right-4 h-4 rounded-full blur-xl"
              style={{
                transform: `translateZ(-${depth}px)`,
                background: colors.shadow,
                opacity: 0.5
              }}
            ></div>
          </>
        )}
      </div>
    </div>
  );
};

export default Card3D;
