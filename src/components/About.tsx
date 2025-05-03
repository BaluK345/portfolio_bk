
import { useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Card3D from './Card3D';

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const elements = section.querySelectorAll('[data-animate]');
        
        if (entry.isIntersecting) {
          elements.forEach((el, index) => {
            setTimeout(() => {
              el.classList.remove('opacity-0', 'translate-y-10');
              el.classList.add('opacity-100', 'translate-y-0');
            }, 100 * index);
          });
        }
      });
    }, observerOptions);
    
    observer.observe(section);
    
    return () => {
      observer.disconnect();
    };
  }, []);
  
  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-primary/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-sm mb-4 opacity-0 translate-y-10 transition-all duration-700">
            About Me
          </span>
          
          <h2 data-animate className="text-3xl md:text-4xl font-bold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Transforming Ideas Into <span className="gradient-text">Digital Reality</span>
          </h2>
          
          <p data-animate className="text-foreground/70 mb-8 opacity-0 translate-y-10 transition-all duration-700 delay-200">
            I'm a passionate developer focused on creating immersive digital experiences
            that combine stunning design with cutting-edge technology.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card3D className="p-6 md:p-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-300">
              <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center mb-6">
                <span className="text-xl">🧠</span>
              </div>
              
              <h3 className="text-xl font-bold mb-3">Creative Problem Solver</h3>
              <p className="text-foreground/70 mb-6">
                I approach each project as a unique challenge, finding innovative solutions
                to complex problems.
              </p>
              
              <a href="#projects" className="flex items-center text-primary hover:text-primary/80 transition-colors font-medium">
                See My Approach
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </Card3D>
          
          <Card3D className="p-6 md:p-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-400">
              <div className="h-12 w-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-6">
                <span className="text-xl">⚙️</span>
              </div>
              
              <h3 className="text-xl font-bold mb-3">Technical Expertise</h3>
              <p className="text-foreground/70 mb-6">
                Proficient in modern web technologies including React, Three.js, and advanced CSS animations.
              </p>
              
              <a href="#skills" className="flex items-center text-secondary hover:text-secondary/80 transition-colors font-medium">
                View My Skills
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </Card3D>
          
          <Card3D className="p-6 md:p-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-500">
              <div className="h-12 w-12 rounded-lg bg-foreground/10 flex items-center justify-center mb-6">
                <span className="text-xl">🚀</span>
              </div>
              
              <h3 className="text-xl font-bold mb-3">User-Centric Design</h3>
              <p className="text-foreground/70 mb-6">
                Creating intuitive and beautiful interfaces that prioritize the user experience.
              </p>
              
              <a href="#contact" className="flex items-center text-foreground hover:text-foreground/80 transition-colors font-medium">
                Let's Collaborate
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </Card3D>
        </div>
        
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-600">
            <h3 className="text-2xl font-bold mb-6">My Professional Journey</h3>
            <p className="text-foreground/70 mb-4">
              With over several years of experience in web development, I've worked on a diverse range of projects
              from interactive websites to complex web applications.
            </p>
            <p className="text-foreground/70 mb-6">
              My passion for creating seamless user experiences drives me to stay at the cutting edge of web technology,
              constantly learning and improving my craft.
            </p>
            
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs mt-1">
                  1
                </div>
                <div>
                  <h4 className="font-medium">Discovery & Planning</h4>
                  <p className="text-sm text-foreground/70">Understanding goals and creating a strategic plan</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs mt-1">
                  2
                </div>
                <div>
                  <h4 className="font-medium">Design & Development</h4>
                  <p className="text-sm text-foreground/70">Creating beautiful, functional solutions</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs mt-1">
                  3
                </div>
                <div>
                  <h4 className="font-medium">Testing & Refinement</h4>
                  <p className="text-sm text-foreground/70">Ensuring perfect execution and performance</p>
                </div>
              </div>
            </div>
          </div>
          
          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-700 perspective">
            <div className="preserve-3d w-full h-[300px] md:h-[400px] relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-sm mx-auto">
                <div className="animate-float w-full h-full rounded-2xl bg-gradient-to-br from-primary to-secondary p-px">
                  <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                    <div className="text-center p-8">
                      <span className="text-6xl mb-4 inline-block">💻</span>
                      <h4 className="text-xl font-bold mb-2">Full Stack Developer</h4>
                      <p className="text-foreground/70 text-sm">
                        Specializing in React, TypeScript, and 3D web experiences
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -right-4 -bottom-4 w-32 h-32 rounded-full bg-primary/30 blur-xl -z-10"></div>
                <div className="absolute -left-8 -top-8 w-40 h-40 rounded-full bg-secondary/20 blur-xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
