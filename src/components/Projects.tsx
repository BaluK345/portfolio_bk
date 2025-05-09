
import { useRef, useEffect } from 'react';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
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
    <section id="projects" ref={sectionRef} className="py-24 relative">
      {/* Background gradient */}
      <div className="absolute top-1/2 right-0 w-1/3 h-1/3 bg-secondary/20 rounded-full blur-[100px] translate-x-1/2"></div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-1 px-3 rounded-full bg-secondary/10 border border-secondary/20 text-sm mb-4 opacity-0 translate-y-10 transition-all duration-700">
            My Work
          </span>
          
          <h2 data-animate className="text-3xl md:text-4xl font-bold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          
          <p data-animate className="text-foreground/70 mb-0 opacity-0 translate-y-10 transition-all duration-700 delay-200">
            A showcase of my work across UI design, web development, and machine learning applications.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project, index) => (
            <div key={index} className="flex flex-col">
              <Card3D className="h-full overflow-hidden mb-4" depth={30}>
                <div data-animate className="opacity-0 translate-y-10 transition-all duration-700" style={{ transitionDelay: `${300 + index * 100}ms` }}>
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90 z-10"></div>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className="text-xs py-1 px-2 rounded-full bg-primary/10 text-primary/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-foreground/70 text-sm mb-4">{project.description}</p>
                  </div>
                </div>
              </Card3D>
              
              {/* Separate buttons outside the card */}
              <div data-animate className="flex items-center gap-3 justify-center opacity-0 translate-y-10 transition-all duration-700" style={{ transitionDelay: `${400 + index * 100}ms` }}>
                {project.links.demo && (
                  <a 
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2"
                    aria-label={`View demo for ${project.title}`}
                  >
                    <Button 
                      variant="secondary"
                      className="w-full flex items-center justify-center"
                    >
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Demo
                    </Button>
                  </a>
                )}
                {project.links.code && (
                  <a 
                    href={project.links.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2"
                    aria-label={`View code for ${project.title}`}
                  >
                    <Button 
                      variant="outline"
                      className="w-full flex items-center justify-center"
                    >
                      <Github className="h-4 w-4 mr-1" />
                      Code
                    </Button>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div data-animate className="mt-12 text-center opacity-0 translate-y-10 transition-all duration-700" style={{ transitionDelay: `${300 + displayedProjects.length * 100}ms` }}>
          <Link to="/projects">
            <Button className="rounded-full px-6 py-6">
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
