
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import myImage from '/public/myimage.jpeg';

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

  // Function to handle CV download
  const handleDownloadCV = () => {
    // Create a link element
    const link = document.createElement('a');

    // Set the download path (using a placeholder CV path - replace with your actual CV file)
    link.href = '/Resume_bk.pdf';

    // Set the download attribute with filename
    link.download = 'Balu_K_Resume.pdf';

    // Append link to body, click it, and remove it
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8",
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-soft py-3 border-b border-primary/5"
          : "bg-transparent py-5"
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
              isHovered ? "shadow-glow scale-110" : "shadow-soft"
            )}
          >
            {/* Profile image with pulsing border */}
            <div className={cn(
              "absolute inset-0 rounded-full border-2 transition-all duration-500",
              isHovered ? "border-primary animate-pulse-slow" : "border-primary/30"
            )}></div>

            {/* Profile image */}
            <img
              src={myImage}
              alt="Balu K"
              className={cn(
                "object-cover h-full w-full transition-all duration-700",
                isHovered ? "scale-110 rotate-3" : ""
              )}
            />

            {/* Animated gradient overlay */}
            <div className={cn(
              "absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 mix-blend-overlay transition-opacity duration-500",
              isHovered ? "opacity-100" : "opacity-0"
            )}></div>
          </div>

          <div className="flex flex-col items-start">
            <span className={cn(
              "text-xl font-bold transition-all duration-300",
              isHovered ? "gradient-text" : "text-foreground"
            )}>
              Balu K
            </span>
            <span className={cn(
              "text-xs opacity-0 -translate-y-2 transition-all duration-500 text-foreground/60",
              isHovered ? "opacity-100 translate-y-0" : ""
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
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300 rounded-full"></span>
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="mailto:bbalub420@gmail.com" className="text-foreground/60 hover:text-primary transition-colors hover:scale-110 duration-300">
            <Mail className="h-5 w-5" />
          </a>
          <a href="https://www.linkedin.com/in/baluk88/" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors hover:scale-110 duration-300">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="https://github.com/BaluK345" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors hover:scale-110 duration-300">
            <Github className="h-5 w-5" />
          </a>
          <Button
            variant="outline"
            onClick={handleDownloadCV}
            className="glass border-primary/20 hover:border-primary/40 text-sm ml-2 hover:shadow-glow transition-all duration-300 text-foreground hover:text-primary"
          >
            Download CV
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
