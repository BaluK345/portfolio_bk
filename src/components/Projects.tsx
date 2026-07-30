import { useRef, useEffect } from 'react';
import { ArrowRight, Github, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Card3D from './Card3D';
import { projects } from '@/data/projects';
import { Link } from 'react-router-dom';

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const displayedProjects = projects.slice(0, 3);
  
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    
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
    }, { threshold: 0.1 });
    
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  
  return (
    <section id="projects" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 right-0 w-1/2 h-1/2 bg-secondary/15 rounded-full blur-[140px] pointer-events-none translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-1.5 px-4 rounded-full bg-secondary/10 border border-secondary/20 text-sm font-medium mb-4 opacity-0 translate-y-10 transition-all duration-700 shadow-glow">
            Featured Portfolio
          </span>
          
          <h2 data-animate className="text-4xl md:text-5xl font-extrabold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Interactive <span className="gradient-text">Projects</span>
          </h2>
          
          <p data-animate className="text-foreground/70 text-lg opacity-0 translate-y-10 transition-all duration-700 delay-200">
            Showcasing work across AI prediction, web platforms, and mobile application engineering.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project, index) => (
            <div key={index} data-animate className="opacity-0 translate-y-10 transition-all duration-700" style={{ transitionDelay: `${300 + index * 100}ms` }}>
              <Card3D className="h-full flex flex-col justify-between p-2" depth={35}>
                <div>
                  {/* Image container with 3D depth */}
                  <div className="relative h-52 rounded-xl overflow-hidden mb-4 group">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-30 transition-opacity"></div>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-3 right-3 z-20 glass-3d px-2.5 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
                      3D Card
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className="text-[11px] font-semibold py-0.5 px-2.5 rounded-full bg-primary/15 text-primary border border-primary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2 text-white">{project.title}</h3>
                    <p className="text-foreground/70 text-sm mb-6 leading-relaxed line-clamp-3">{project.description}</p>
                  </div>
                </div>
                
                {/* Links */}
                <div className="p-4 pt-0 flex gap-3">
                  {project.links.demo && (
                    <a 
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button 
                        variant="secondary"
                        className="w-full rounded-xl font-semibold shadow-glow hover:scale-105 transition-all text-xs h-10"
                      >
                        <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                        Live Demo
                      </Button>
                    </a>
                  )}
                  {project.links.code && (
                    <a 
                      href={project.links.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button 
                        variant="outline"
                        className="w-full rounded-xl font-semibold glass-3d hover:bg-white/10 hover:scale-105 transition-all text-xs h-10"
                      >
                        <Github className="h-3.5 w-3.5 mr-1.5" />
                        Source Code
                      </Button>
                    </a>
                  )}
                </div>
              </Card3D>
            </div>
          ))}
        </div>
        
        <div data-animate className="mt-16 text-center opacity-0 translate-y-10 transition-all duration-700 delay-500">
          <Link to="/projects">
            <Button className="rounded-full px-8 py-7 text-base font-bold shadow-glow hover:scale-105 transition-all">
              <Sparkles className="mr-2 h-5 w-5" />
              View All Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
