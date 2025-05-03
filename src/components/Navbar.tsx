
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8", 
        scrolled ? "bg-background/80 backdrop-blur-md py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link 
          to="/"
          className="flex items-center gap-2 group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div 
            className={cn(
              "h-10 w-10 rounded-full overflow-hidden relative transition-all duration-500",
              isHovered ? "shadow-glow scale-110" : ""
            )}
          >
            {/* Profile image with pulsing border */}
            <div className={cn(
              "absolute inset-0 rounded-full border-2 transition-all duration-500",
              isHovered ? "border-primary animate-pulse-slow" : "border-primary/50"
            )}></div>
            
            {/* Profile image */}
            <img 
              src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3" 
              alt="Balu K" 
              className={cn(
                "object-cover h-full w-full transition-all duration-700",
                isHovered ? "scale-110 rotate-3" : ""
              )}
            />
            
            {/* Animated gradient overlay */}
            <div className={cn(
              "absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 mix-blend-overlay transition-opacity duration-500",
              isHovered ? "opacity-100" : "opacity-0"
            )}></div>
          </div>
          
          <div className="flex flex-col items-start">
            <span className={cn(
              "text-xl font-bold transition-all duration-300",
              isHovered ? "text-primary" : "text-foreground"
            )}>
              Balu K
            </span>
            <span className={cn(
              "text-xs opacity-0 -translate-y-2 transition-all duration-500",
              isHovered ? "opacity-70 translate-y-0" : ""
            )}>
              Portfolio
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="mailto:bbalub420@gmail.com" className="text-foreground/70 hover:text-foreground transition-colors hover:scale-110 duration-300">
            <Mail className="h-5 w-5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-foreground transition-colors hover:scale-110 duration-300">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-foreground transition-colors hover:scale-110 duration-300">
            <Github className="h-5 w-5" />
          </a>
          <Button variant="outline" className="glass border-primary/20 hover:border-primary/40 text-sm ml-2 hover:shadow-glow transition-all duration-300">
            Download CV
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
