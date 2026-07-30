import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Code, Cpu, Github, Linkedin, Mail, FileText } from 'lucide-react';
import Scene3D from './Scene3D';
import Hero3DCanvas from './Hero3DCanvas';
import TypewriterText from './TypewriterText';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const myImage = '/myimage.jpeg';

const heroPhrases = [
  "Full-Stack Developer",
  "AI & Data Science Specialist",
  "Flutter Mobile Engineer",
  "Creative Problem Solver"
];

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
        
        setTimeout(() => {
          avatarElement.classList.add('scale-100', 'rotate-0');
          avatarElement.classList.remove('scale-0', 'rotate-12');
        }, 300);
      }
    };

    addInViewClass();
    window.addEventListener('scroll', addInViewClass);
    return () => window.removeEventListener('scroll', addInViewClass);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-12">
      {/* CSS 3D Scene Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <Scene3D />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Hero Left Content */}
          <div className="w-full lg:w-1/2">
            <div 
              ref={textRef}
              className="transition-all duration-1000 delay-200 opacity-0 translate-y-10"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/15 border border-primary/30 text-sm mb-6 backdrop-blur-md shadow-glow">
                <Sparkles className="w-4 h-4 text-primary animate-spin-slow" />
                <span className="text-primary-foreground font-medium">Hello, I'm Balu K</span>
              </div>
              
              {/* Name & Typewriter Title */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-4 tracking-tight">
                BALU <span className="gradient-text">K</span>
              </h1>
              
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyan-400 mb-6 h-10 flex items-center">
                <TypewriterText phrases={heroPhrases} typingSpeed={80} deletingSpeed={40} delayBetweenPhrases={2200} />
              </div>
              
              <p className="text-foreground/80 text-lg mb-8 max-w-xl leading-relaxed">
                Pursuing B.Tech in Artificial Intelligence & Data Science at Karunya. Building intelligent web apps, mobile software, and machine learning models with interactive 3D interfaces.
              </p>
              
              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <Button 
                  className="rounded-full px-8 py-7 text-base font-semibold group transition-all duration-300 shadow-glow hover:scale-105"
                  onClick={() => scrollToSection('projects')}
                >
                  Explore Work
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button 
                  variant="outline" 
                  className="glass-3d rounded-full px-8 py-7 text-base font-medium hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  onClick={() => scrollToSection('contact')}
                >
                  Contact Me
                </Button>
              </div>

              {/* Social Quick-Links & Resume */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <span className="text-xs uppercase tracking-wider font-bold text-foreground/50">Connect:</span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/BaluK345"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass-3d hover:border-primary/50 hover:bg-primary/20 transition-all hover:scale-110"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4 text-white" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/baluk88/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass-3d hover:border-primary/50 hover:bg-primary/20 transition-all hover:scale-110"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4 text-cyan-400" />
                  </a>
                  <a
                    href="mailto:bbalu0420@gmail.com"
                    className="p-3 rounded-full glass-3d hover:border-primary/50 hover:bg-primary/20 transition-all hover:scale-110"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4 text-purple-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Hero Right Interactive 3D Canvas & Spatial Avatar */}
          <div className="w-full lg:w-1/2 relative min-h-[450px] sm:min-h-[500px] flex items-center justify-center">
            {/* Interactive 3D WebGL Shapes Canvas */}
            <div className="absolute inset-0 z-0">
              <Hero3DCanvas />
            </div>

            {/* Spatial 3D Avatar Frame */}
            <div className="perspective relative z-10 w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
              <div 
                ref={avatarRef} 
                className="preserve-3d w-full h-full rounded-full bg-gradient-to-b from-primary/30 via-secondary/20 to-card border-2 border-primary/40 flex items-center justify-center shadow-glow avatar-pulse scale-0 rotate-12 transition-all duration-700 ease-out p-3 backdrop-blur-md"
              >
                <Avatar className="w-full h-full rounded-full overflow-hidden shadow-2xl">
                  <AvatarImage
                    src={myImage}
                    alt="Balu K"
                    className="object-cover hover:scale-110 transition-transform duration-700"
                  />
                  <AvatarFallback className="text-5xl font-bold bg-card">BK</AvatarFallback>
                </Avatar>

                {/* Floating 3D Micro-Badges */}
                <div 
                  className="absolute -top-3 -right-3 glass-3d p-2.5 rounded-full shadow-lg flex items-center gap-1.5 animate-float"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  <Code className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-bold text-white">Full Stack</span>
                </div>

                <div 
                  className="absolute -bottom-3 -left-3 glass-3d p-2.5 rounded-full shadow-lg flex items-center gap-1.5 animate-float"
                  style={{ animationDelay: '1.5s', transform: 'translateZ(50px)' }}
                >
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold text-white">AI / Data Science</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce z-10">
        <span className="text-xs text-foreground/50 mb-1 tracking-widest uppercase">Scroll Down</span>
        <div className="w-1 h-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-transparent rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
