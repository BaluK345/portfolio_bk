
import { useRef, useEffect, useState } from 'react';

interface Skill {
  name: string;
  level: number; // 0-100
  color: string;
}

const frontendSkills: Skill[] = [
  { name: "React", level: 90, color: "from-blue-500 to-cyan-400" },
  { name: "TypeScript", level: 85, color: "from-blue-600 to-blue-400" },
  { name: "Three.js", level: 80, color: "from-purple-500 to-purple-400" },
  { name: "CSS/SASS", level: 85, color: "from-pink-500 to-pink-400" },
  { name: "Tailwind CSS", level: 90, color: "from-cyan-500 to-cyan-400" },
];

const backendSkills: Skill[] = [
  { name: "Node.js", level: 85, color: "from-green-500 to-green-400" },
  { name: "Express", level: 80, color: "from-gray-600 to-gray-400" },
  { name: "MongoDB", level: 75, color: "from-green-600 to-green-500" },
  { name: "GraphQL", level: 70, color: "from-pink-600 to-pink-500" },
  { name: "API Design", level: 85, color: "from-blue-500 to-blue-400" },
];

const otherSkills: Skill[] = [
  { name: "Git/GitHub", level: 90, color: "from-orange-500 to-orange-400" },
  { name: "UI/UX Design", level: 75, color: "from-indigo-500 to-indigo-400" },
  { name: "Performance Optimization", level: 80, color: "from-yellow-500 to-yellow-400" },
  { name: "Responsive Design", level: 90, color: "from-red-500 to-red-400" },
  { name: "Testing (Jest)", level: 70, color: "from-green-500 to-green-400" },
];

const SkillBar = ({ skill, delay }: { skill: Skill; delay: number }) => {
  const [shown, setShown] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setShown(true), delay);
        }
      },
      { threshold: 0.1 }
    );
    
    observer.observe(bar);
    
    return () => {
      observer.disconnect();
    };
  }, [delay]);
  
  return (
    <div ref={barRef} className="mb-6">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium">{skill.name}</span>
        <span className="text-xs text-foreground/70">{skill.level}%</span>
      </div>
      <div className="h-2 bg-foreground/10 rounded-full overflow-hidden">
        <div 
          className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: shown ? `${skill.level}%` : '0%' }}
        ></div>
      </div>
    </div>
  );
};

const Skills = () => {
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
    <section id="skills" ref={sectionRef} className="py-24 relative">
      {/* Background gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1/3 bg-primary/10 rounded-full blur-[100px]"></div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-sm mb-4 opacity-0 translate-y-10 transition-all duration-700">
            My Expertise
          </span>
          
          <h2 data-animate className="text-3xl md:text-4xl font-bold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Professional <span className="gradient-text">Skills</span>
          </h2>
          
          <p data-animate className="text-foreground/70 mb-0 opacity-0 translate-y-10 transition-all duration-700 delay-200">
            A comprehensive overview of my technical abilities and professional expertise.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div data-animate className="bg-card rounded-xl border border-border/50 p-6 opacity-0 translate-y-10 transition-all duration-700 delay-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <span className="text-xl">🖥️</span>
              </div>
              <h3 className="text-xl font-bold">Frontend</h3>
            </div>
            
            {frontendSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} delay={index * 100} />
            ))}
          </div>
          
          <div data-animate className="bg-card rounded-xl border border-border/50 p-6 opacity-0 translate-y-10 transition-all duration-700 delay-400">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                <span className="text-xl">⚙️</span>
              </div>
              <h3 className="text-xl font-bold">Backend</h3>
            </div>
            
            {backendSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} delay={300 + index * 100} />
            ))}
          </div>
          
          <div data-animate className="bg-card rounded-xl border border-border/50 p-6 opacity-0 translate-y-10 transition-all duration-700 delay-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-foreground/10 flex items-center justify-center">
                <span className="text-xl">🛠️</span>
              </div>
              <h3 className="text-xl font-bold">Other Skills</h3>
            </div>
            
            {otherSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} delay={600 + index * 100} />
            ))}
          </div>
        </div>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-600">
            <h3 className="text-2xl font-bold mb-6">My Development Approach</h3>
            <p className="text-foreground/70 mb-4">
              I focus on creating clean, efficient code that delivers exceptional user experiences. 
              My development process emphasizes:
            </p>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <div className="rounded-full bg-primary/20 p-1 mt-1">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3" />
                  </svg>
                </div>
                <span>Performance optimization for fast-loading applications</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="rounded-full bg-primary/20 p-1 mt-1">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3" />
                  </svg>
                </div>
                <span>Responsive design that works beautifully across all devices</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="rounded-full bg-primary/20 p-1 mt-1">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3" />
                  </svg>
                </div>
                <span>Accessible interfaces that work for all users</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="rounded-full bg-primary/20 p-1 mt-1">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3" />
                  </svg>
                </div>
                <span>Clean, maintainable code following best practices</span>
              </li>
            </ul>
          </div>
          
          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-700">
            <h3 className="text-2xl font-bold mb-6">Continued Learning</h3>
            <p className="text-foreground/70 mb-4">
              Technology is constantly evolving, and I'm committed to growing with it. 
              Currently, I'm focused on enhancing my skills in:
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Advanced WebGL</h4>
                <p className="text-sm text-foreground/70">
                  Creating more complex 3D scenes and interactions for web applications
                </p>
              </div>
              <div className="bg-card border border-border/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">React Server Components</h4>
                <p className="text-sm text-foreground/70">
                  Building with the latest React patterns for optimal performance
                </p>
              </div>
              <div className="bg-card border border-border/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">AI Integration</h4>
                <p className="text-sm text-foreground/70">
                  Implementing AI solutions to enhance application functionality
                </p>
              </div>
              <div className="bg-card border border-border/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Web Animations API</h4>
                <p className="text-sm text-foreground/70">
                  Creating more performant and complex animations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
