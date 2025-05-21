
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Scene3D from './Scene3D';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import myImage from '/public/myimage.jpeg';
import { Link } from 'react-router-dom';


const Hero = () => {
  const textRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const textElement = textRef.current;
    const avatarElement = avatarRef.current;
    if (!textElement || !avatarElement) return;

    const addInViewClass = () => {
      const rect = textElement.getBoundingClientRect();
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        textElement.classList.add('opacity-100', 'translate-y-0');
        textElement.classList.remove('opacity-0', 'translate-y-10');
        
        // Add animation to avatar with delay
        setTimeout(() => {
          avatarElement.classList.add('scale-100', 'rotate-0');
          avatarElement.classList.remove('scale-0', 'rotate-12');
        }, 500);
      }
    };

    // Run once on load
    addInViewClass();

    // Set up scroll listener
    window.addEventListener('scroll', addInViewClass);
    return () => window.removeEventListener('scroll', addInViewClass);
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-12">
      {/* 3D Background Scene */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Scene3D />
      </div>
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2">
            <div 
              ref={textRef}
              className="transition-all duration-1000 delay-300 opacity-0 translate-y-10"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-sm mb-4 animate-pulse-slow">
                Full-Stack Developer & AI Specialist
              </span>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                BALU <span className="gradient-text">K</span>
              </h1>
              
              <p className="text-foreground/70 text-lg mb-8 max-w-lg">
                Building innovative web applications, mobile solutions, and data science projects 
                with AI-driven technologies and intuitive user interfaces.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="rounded-full px-6 py-6 text-base group transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
                  onClick={() => scrollToSection('projects')}
                >
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  className="glass rounded-full px-6 py-6 text-base hover:bg-primary/10 transition-all duration-300"
                  onClick={() => scrollToSection('contact')}
                >
                  Contact Me
                </Button>
              </div>

              <div className="mt-12 flex items-center gap-6">
                <div className="h-px flex-grow bg-foreground/10"></div>
                <div className="flex items-center gap-4">
                  <a
                    href="mailto:bbalub420@gmail.com"
                    className="flex items-center justify-center w-10 h-10 rounded-full glass border border-foreground/10 hover:border-primary/50 transition-all hover:scale-110 hover:shadow-glow"
                  >
                    <span className="text-xs">M</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/baluk88/"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-full glass border border-foreground/10 hover:border-primary/50 transition-all hover:scale-110 hover:shadow-glow"
                  >
                    <span className="text-xs">L</span>
                  </a>
                  <a
                    href="https://github.com/BaluK345"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-full glass border border-foreground/10 hover:border-primary/50 transition-all hover:scale-110 hover:shadow-glow"
                  >
                    <span className="text-xs">G</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 relative mt-12 md:mt-0">
            <div className="perspective relative w-full h-[400px] md:h-[500px]">
              <div className="preserve-3d absolute inset-0 animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 rounded-full 
                  bg-gradient-to-br from-primary to-secondary opacity-20 blur-2xl animate-pulse-slow"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-72 md:h-72 rounded-full border-2 
                  border-white/10 backdrop-blur-sm shadow-xl animate-rotate-slow"></div>
                
                <div 
                  ref={avatarRef} 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-60 md:h-60 rounded-full 
                  bg-gradient-to-b from-black to-background border border-white/10 flex items-center justify-center shadow-glow
                  scale-0 rotate-12 transition-all duration-700 ease-out overflow-hidden"
                >
                  <Avatar className="w-full h-full">
                    <AvatarImage
                      src={myImage}
                      alt="Balu K"
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <AvatarFallback className="text-4xl font-bold">BK</AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-foreground/50 mb-1">Scroll Down</span>
        <div className="w-1 h-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary to-transparent rounded-full animate-pulse-slow"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
