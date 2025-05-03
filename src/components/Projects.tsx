
import { useRef, useEffect } from 'react';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Card3D from './Card3D';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: {
    demo?: string;
    code?: string;
  };
}

const projects: Project[] = [
  {
    title: "3D Interactive Portfolio",
    description: "A stunning portfolio website with 3D elements and interactive animations.",
    image: "https://images.unsplash.com/photo-1481349518771-20055b2a7b24?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Three.js", "GSAP"],
    links: {
      demo: "#",
      code: "#"
    }
  },
  {
    title: "E-Commerce Platform",
    description: "A modern e-commerce platform with 3D product visualization.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Node.js", "WebGL"],
    links: {
      demo: "#",
      code: "#"
    }
  },
  {
    title: "Data Visualization Dashboard",
    description: "An interactive dashboard for visualizing complex data sets in 3D space.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop",
    tags: ["D3.js", "React", "TypeScript"],
    links: {
      demo: "#",
      code: "#"
    }
  }
];

const Projects = () => {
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
            A showcase of my recent work, featuring interactive experiences and innovative solutions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card3D key={index} className="h-full overflow-hidden" depth={30}>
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
                  
                  <div className="flex items-center gap-3 mt-auto pt-2">
                    {project.links.demo && (
                      <a 
                        href={project.links.demo}
                        className="text-sm flex items-center text-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Demo
                      </a>
                    )}
                    {project.links.code && (
                      <a 
                        href={project.links.code}
                        className="text-sm flex items-center text-foreground hover:text-primary transition-colors"
                      >
                        <Github className="h-4 w-4 mr-1" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Card3D>
          ))}
        </div>
        
        <div data-animate className="mt-12 text-center opacity-0 translate-y-10 transition-all duration-700" style={{ transitionDelay: `${300 + projects.length * 100}ms` }}>
          <Button className="rounded-full px-6 py-6">
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
