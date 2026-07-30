import { useRef, useEffect } from 'react';
import { ArrowRight, Code, Smartphone, Brain, GraduationCap, Briefcase, Rocket } from 'lucide-react';
import Card3D from './Card3D';

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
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
            }, 80 * index);
          });
        }
      });
    }, { threshold: 0.1 });
    
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  
  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-primary/15 rounded-full blur-[140px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-1.5 px-4 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium mb-4 opacity-0 translate-y-10 transition-all duration-700 shadow-glow">
            About Me
          </span>
          
          <h2 data-animate className="text-4xl md:text-5xl font-extrabold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Transforming Ideas Into <span className="gradient-text">Spatial Reality</span>
          </h2>
          
          <p data-animate className="text-foreground/70 text-lg opacity-0 translate-y-10 transition-all duration-700 delay-200">
            Passionate developer pursuing B.Tech in Artificial Intelligence & Data Science at Karunya Institute of Technology and Sciences, building next-generation web and mobile products.
          </p>
        </div>
        
        {/* 3 Core Expertise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card3D className="p-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-300">
              <div className="h-14 w-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-6 text-primary shadow-glow">
                <Code className="w-7 h-7" />
              </div>
              
              <h3 className="text-2xl font-bold mb-3">Full-Stack Dev</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed text-sm">
                Engineering reactive web platforms with React.js, Node.js, and modern APIs, focusing on real-time data streaming and robust architecture.
              </p>
              
              <a href="#projects" className="inline-flex items-center text-primary font-semibold hover:translate-x-1 transition-transform">
                View Web Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </Card3D>
          
          <Card3D className="p-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-400">
              <div className="h-14 w-14 rounded-2xl bg-secondary/20 border border-secondary/30 flex items-center justify-center mb-6 text-secondary shadow-glow-cyan">
                <Smartphone className="w-7 h-7" />
              </div>
              
              <h3 className="text-2xl font-bold mb-3">Mobile Apps</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed text-sm">
                Creating Flutter cross-platform applications with fluid mobile UI physics, offline sync capabilities, and seamless cloud integration.
              </p>
              
              <a href="#skills" className="inline-flex items-center text-secondary font-semibold hover:translate-x-1 transition-transform">
                Explore Mobile Stack
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </Card3D>
          
          <Card3D className="p-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-500">
              <div className="h-14 w-14 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center mb-6 text-purple-400 shadow-glow">
                <Brain className="w-7 h-7" />
              </div>
              
              <h3 className="text-2xl font-bold mb-3">AI & Data Science</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed text-sm">
                Designing predictive ML models with TensorFlow and Scikit-learn, solve predictive analytics, image classification, and automated workflows.
              </p>
              
              <a href="#contact" className="inline-flex items-center text-purple-400 font-semibold hover:translate-x-1 transition-transform">
                Discuss AI Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </Card3D>
        </div>
        
        {/* Experience & 3D Interactive Domain Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-600">
            <h3 className="text-3xl font-extrabold mb-6">Career Timeline</h3>
            
            <div className="space-y-6">
              <div className="glass-3d p-5 rounded-2xl flex items-start gap-4 hover:border-primary/40 transition-all">
                <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary shrink-0 mt-1">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">B.Tech in Artificial Intelligence & Data Science</h4>
                  <p className="text-xs text-primary font-medium mb-1">Karunya Institute of Technology and Sciences (2023 - 2027)</p>
                  <p className="text-sm text-foreground/70">Specializing in Machine Learning algorithms, Data Structures, Web Development, and Mobile Systems.</p>
                </div>
              </div>
              
              <div className="glass-3d p-5 rounded-2xl flex items-start gap-4 hover:border-secondary/40 transition-all">
                <div className="h-10 w-10 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary shrink-0 mt-1">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Full Stack Development Trainee</h4>
                  <p className="text-xs text-secondary font-medium mb-1">KIDS, Karunya University (Aug 2024 - Present)</p>
                  <p className="text-sm text-foreground/70">Developing real-time web applications with React.js, Node.js, and database architectures.</p>
                </div>
              </div>
              
              <div className="glass-3d p-5 rounded-2xl flex items-start gap-4 hover:border-purple-500/40 transition-all">
                <div className="h-10 w-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 mt-1">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Data Science & App Dev Internships</h4>
                  <p className="text-xs text-purple-400 font-medium mb-1">CodTech IT Solutions & Nandha Infotech</p>
                  <p className="text-sm text-foreground/70">Gained practical experience building Flutter applications and analyzing ML datasets.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Spatial 3D Feature Card */}
          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-700">
            <Card3D className="p-8 text-center" depth={40}>
              <div className="py-8 px-4">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-primary via-purple-500 to-secondary flex items-center justify-center mx-auto mb-6 shadow-glow animate-float-3d">
                  <span className="text-5xl">⚡</span>
                </div>
                <h4 className="text-2xl font-bold mb-3 gradient-text">Full-Stack & AI Engineer</h4>
                <p className="text-foreground/80 text-sm max-w-sm mx-auto leading-relaxed mb-6">
                  Combining software engineering best practices with AI capabilities to build impactful digital solutions.
                </p>
                <div className="flex justify-center gap-2">
                  <span className="py-1 px-3 rounded-full bg-primary/20 text-primary text-xs font-semibold">Web 3D</span>
                  <span className="py-1 px-3 rounded-full bg-secondary/20 text-secondary text-xs font-semibold">Flutter</span>
                  <span className="py-1 px-3 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold">Machine Learning</span>
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
