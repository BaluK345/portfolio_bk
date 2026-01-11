
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import Scene3D from './Scene3D';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import myImage from '/public/myimage.jpeg';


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
              <span className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-primary/10 border border-primary/20 text-sm mb-6 animate-pulse-slow shadow-soft">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-foreground/80 font-medium">Full-Stack Developer & AI Specialist</span>
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 tracking-tight">
                <span className="text-foreground">BALU </span>
                <span className="gradient-text">K</span>
              </h1>

              <p className="text-foreground/60 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
                Building innovative web applications, mobile solutions, and data science projects
                with AI-driven technologies and intuitive user interfaces.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  className="rounded-full px-8 py-6 text-base font-medium group transition-all duration-300 
                    hover:shadow-glow hover:scale-105 btn-3d bg-gradient-to-r from-primary to-purple-600"
                  onClick={() => scrollToSection('projects')}
                >
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  className="glass rounded-full px-8 py-6 text-base font-medium hover:bg-primary/5 
                    transition-all duration-300 hover:border-primary/30 hover:scale-105 text-foreground"
                  onClick={() => scrollToSection('contact')}
                >
                  Contact Me
                </Button>
              </div>

              <div className="mt-14 flex items-center gap-6">
                <div className="h-px flex-grow bg-gradient-to-r from-transparent via-border to-transparent"></div>
                <div className="flex items-center gap-4">
                  <a
                    href="mailto:bbalub420@gmail.com"
                    className="flex items-center justify-center w-12 h-12 rounded-full glass-card 
                      hover:border-primary/30 transition-all hover:scale-110 hover:shadow-glow tilt-3d"
                  >
                    <span className="text-sm font-medium text-primary">M</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/baluk88/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full glass-card 
                      hover:border-primary/30 transition-all hover:scale-110 hover:shadow-glow tilt-3d"
                  >
                    <span className="text-sm font-medium text-primary">L</span>
                  </a>
                  <a
                    href="https://github.com/BaluK345"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full glass-card 
                      hover:border-primary/30 transition-all hover:scale-110 hover:shadow-glow tilt-3d"
                  >
                    <span className="text-sm font-medium text-primary">G</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 relative mt-12 md:mt-0">
            <div className="perspective-deep relative w-full h-[400px] md:h-[500px]">
              <div className="preserve-3d absolute inset-0 float-3d" style={{ animationDelay: '0.5s' }}>
                {/* Outer glow ring */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full 
                  bg-gradient-to-br from-primary/15 via-secondary/10 to-primary/15 blur-3xl animate-pulse-slow"></div>

                {/* Orbiting ring */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-80 md:h-80 rounded-full 
                  border-2 border-primary/15 animate-rotate-slow"
                  style={{
                    boxShadow: '0 0 40px rgba(147, 51, 234, 0.1), inset 0 0 40px rgba(147, 51, 234, 0.05)'
                  }}
                ></div>

                {/* Secondary orbiting ring */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-72 md:h-72 rounded-full 
                  border border-secondary/10 animate-rotate-reverse"></div>

                {/* Avatar container with 3D effect */}
                <div
                  ref={avatarRef}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-60 md:h-60 rounded-full 
                  flex items-center justify-center avatar-pulse
                  scale-0 rotate-12 transition-all duration-700 ease-out overflow-hidden"
                  style={{
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.8) 100%)',
                    border: '3px solid rgba(147, 51, 234, 0.2)',
                    boxShadow: '0 20px 60px rgba(147, 51, 234, 0.2), 0 40px 100px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <Avatar className="w-full h-full">
                    <AvatarImage
                      src={myImage}
                      alt="Balu K"
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <AvatarFallback className="text-4xl font-bold bg-gradient-to-br from-primary to-secondary text-white">BK</AvatarFallback>
                  </Avatar>
                </div>

                {/* Floating accent elements */}
                <div className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-secondary animate-float"
                  style={{ animationDelay: '0.5s', boxShadow: '0 4px 20px rgba(147, 51, 234, 0.4)' }}></div>
                <div className="absolute bottom-1/3 left-1/4 w-3 h-3 rounded-full bg-gradient-to-br from-secondary to-primary animate-float"
                  style={{ animationDelay: '1s', boxShadow: '0 4px 15px rgba(6, 182, 212, 0.4)' }}></div>
                <div className="absolute top-1/3 left-1/5 w-2 h-2 rounded-full bg-primary/60 animate-float"
                  style={{ animationDelay: '1.5s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <span className="text-sm text-foreground/40 mb-2 font-medium">Scroll Down</span>
        <div className="w-6 h-10 rounded-full border-2 border-foreground/20 flex items-start justify-center p-1">
          <div className="w-1.5 h-3 rounded-full bg-gradient-to-b from-primary to-secondary animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
