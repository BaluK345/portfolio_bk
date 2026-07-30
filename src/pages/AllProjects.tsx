import { useState, useEffect } from 'react';
import { projects } from '@/data/projects';
import Card3D from '@/components/Card3D';
import Background3D from '@/components/Background3D';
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
      }, 150);
      
      return () => clearInterval(interval);
    };
    
    animateProjects();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden relative">
      <Background3D />
      <Navbar />
      
      <section className="py-32 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <Link to="/">
              <Button variant="outline" className="glass-3d rounded-full px-5 py-2.5 flex items-center gap-2 font-medium hover:scale-105 transition-all">
                <ArrowLeft className="h-4 w-4" />
                Back to Main 3D Experience
              </Button>
            </Link>
          </div>
          
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/10 border border-secondary/20 text-sm font-medium mb-4 shadow-glow">
              Complete Portfolio Showcase
            </span>
            
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
              All <span className="gradient-text">Projects</span>
            </h1>
            
            <p className="text-foreground/70 text-lg">
              Explore my complete index of full-stack systems, AI predictive models, and mobile software.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedProjects.map((project, index) => (
              <div key={index} className="flex flex-col">
                <Card3D 
                  className="h-full overflow-hidden opacity-0 animate-fade-in p-2" 
                  depth={35}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <div className="relative h-48 rounded-xl overflow-hidden mb-4">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover object-center"
                        />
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
                        
                        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                        <p className="text-foreground/70 text-sm mb-4 leading-relaxed">{project.description}</p>
                      </div>
                    </div>

                    <div className="p-4 pt-0 flex items-center gap-3">
                      {project.links.demo && (
                        <a 
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <Button 
                            variant="secondary"
                            className="w-full rounded-xl font-semibold shadow-glow text-xs h-10"
                          >
                            <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                            Demo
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
                            className="w-full rounded-xl font-semibold glass-3d text-xs h-10"
                          >
                            <Github className="h-3.5 w-3.5 mr-1.5" />
                            Code
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </Card3D>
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
