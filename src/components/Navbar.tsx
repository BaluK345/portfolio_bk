import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const myImage = '/myimage.jpeg';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stats', href: '#stats' },
  { label: 'Contact', href: '#contact' },
];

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

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Resume_bk.pdf';
    link.download = 'Balu_K_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8", 
        scrolled ? "bg-background/85 backdrop-blur-xl py-3 border-b border-white/10 shadow-2xl" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link 
          to="/"
          className="flex items-center gap-3 group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div 
            className={cn(
              "h-10 w-10 rounded-full overflow-hidden relative transition-all duration-500 border border-primary/40",
              isHovered ? "shadow-glow scale-110 border-primary" : ""
            )}
          >
            <img 
              src={myImage}
              alt="Balu K" 
              className={cn(
                "object-cover h-full w-full transition-all duration-700",
                isHovered ? "scale-110 rotate-3" : ""
              )}
            />
          </div>
          
          <div className="flex flex-col items-start">
            <span className={cn(
              "text-xl font-bold transition-all duration-300 tracking-tight",
              isHovered ? "gradient-text" : "text-white"
            )}>
              Balu K
            </span>
            <span className="text-[10px] uppercase font-bold text-primary tracking-widest">
              AI & Full-Stack
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 glass-3d py-2 px-6 rounded-full border border-white/10">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-xs font-semibold text-foreground/80 hover:text-white transition-colors relative group py-1"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300 rounded-full"></span>
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 mr-2">
            <a href="mailto:bbalu0420@gmail.com" className="p-2 rounded-full glass-3d hover:text-primary transition-all hover:scale-110">
              <Mail className="h-4 w-4" />
            </a>
            <a href="https://www.linkedin.com/in/baluk88/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full glass-3d hover:text-cyan-400 transition-all hover:scale-110">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="https://github.com/BaluK345" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full glass-3d hover:text-white transition-all hover:scale-110">
              <Github className="h-4 w-4" />
            </a>
          </div>

          <Button 
            onClick={handleDownloadCV}
            className="rounded-full text-xs font-semibold px-5 py-5 shadow-glow hover:scale-105 transition-all"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Resume
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
