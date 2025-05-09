
import { useState, useEffect } from 'react';
import { projects } from '@/data/projects';
import Card3D from '@/components/Card3D';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const AllProjects = () => {
  const [displayedProjects, setDisplayedProjects] = useState(projects.slice(0, 3));
  
  useEffect(() => {
    const animateProjects = () => {
      let displayCount = 3;
      const interval = setInterval(() => {
        if (displayCount >= projects.length) {
          clearInterval(interval);
          return;
        }
        
        setDisplayedProjects(projects.slice(0, displayCount + 1));
        displayCount += 1;
      }, 200);
      
      return () => clearInterval(interval);
    };
    
    animateProjects();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />
      
      <section className="py-32 relative">
        {/* Background gradient */}
        <div className="absolute top-1/2 right-0 w-1/3 h-1/3 bg-secondary/20 rounded-full blur-[100px] translate-x-1/2"></div>
        <div className="absolute bottom-1/3 left-0 w-1/4 h-1/4 bg-primary/20 rounded-full blur-[120px] -translate-x-1/3"></div>
        
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <Link to="/">
              <Button variant="outline" className="glass rounded-full px-4 py-2 flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
          
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/10 border border-secondary/20 text-sm mb-4">
              Portfolio Gallery
            </span>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              All <span className="gradient-text">Projects</span>
            </h2>
            
            <p className="text-foreground/70 mb-0">
              A comprehensive showcase of my work across various technologies and domains.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedProjects.map((project, index) => (
              <div key={index} className="flex flex-col">
                <Card3D 
                  className="h-full overflow-hidden opacity-0 animate-fade-in mb-4" 
                  depth={30}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="h-full">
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
                <div className="flex items-center gap-3 justify-center opacity-0 animate-fade-in" 
                  style={{ animationDelay: `${index * 100 + 100}ms` }}>
                  {project.links.demo && (
                    <a 
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-1/2"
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
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default AllProjects;
