
import { useRef, useEffect, useState } from 'react';

interface Skill {
  name: string;
  level: number; // 0-100
  color: string;
}

const programmingSkills: Skill[] = [
  { name: "C", level: 85, color: "from-blue-500 to-blue-400" },
  { name: "C++", level: 80, color: "from-blue-600 to-blue-500" },
  { name: "Python", level: 90, color: "from-yellow-500 to-yellow-400" },
  { name: "Java", level: 75, color: "from-red-500 to-red-400" },
  { name: "Dart", level: 80, color: "from-cyan-500 to-cyan-400" },
];

const webDevSkills: Skill[] = [
  { name: "React.js", level: 90, color: "from-blue-500 to-blue-400" },
  { name: "Node.js", level: 85, color: "from-green-600 to-green-500" },
  { name: "HTML/CSS", level: 95, color: "from-orange-500 to-orange-400" },
  { name: "Bootstrap", level: 90, color: "from-purple-600 to-purple-500" },
  { name: "Django", level: 75, color: "from-green-700 to-green-600" },
];

const dataSkills: Skill[] = [
  { name: "TensorFlow", level: 80, color: "from-orange-500 to-orange-400" },
  { name: "Scikit-learn", level: 85, color: "from-blue-500 to-blue-400" },
  { name: "Google Colab", level: 90, color: "from-yellow-500 to-yellow-400" },
  { name: "Jupyter Notebook", level: 90, color: "from-red-500 to-red-400" },
  { name: "Data Analytics", level: 85, color: "from-green-500 to-green-400" },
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
            A comprehensive overview of my technical abilities across programming languages, web development, and data science.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div data-animate className="bg-card rounded-xl border border-border/50 p-6 opacity-0 translate-y-10 transition-all duration-700 delay-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <span className="text-xl">🖥️</span>
              </div>
              <h3 className="text-xl font-bold">Programming Languages</h3>
            </div>
            
            {programmingSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} delay={index * 100} />
            ))}
          </div>
          
          <div data-animate className="bg-card rounded-xl border border-border/50 p-6 opacity-0 translate-y-10 transition-all duration-700 delay-400">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                <span className="text-xl">⚙️</span>
              </div>
              <h3 className="text-xl font-bold">Web Development</h3>
            </div>
            
            {webDevSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} delay={300 + index * 100} />
            ))}
          </div>
          
          <div data-animate className="bg-card rounded-xl border border-border/50 p-6 opacity-0 translate-y-10 transition-all duration-700 delay-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-foreground/10 flex items-center justify-center">
                <span className="text-xl">🧠</span>
              </div>
              <h3 className="text-xl font-bold">Data Science & AI</h3>
            </div>
            
            {dataSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} delay={600 + index * 100} />
            ))}
          </div>
        </div>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-600">
            <h3 className="text-2xl font-bold mb-6">My Development Approach</h3>
            <p className="text-foreground/70 mb-4">
              I focus on creating intuitive, efficient applications with clean code and optimal user experiences.
              My development process prioritizes:
            </p>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <div className="rounded-full bg-primary/20 p-1 mt-1">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3" />
                  </svg>
                </div>
                <span>User-centered design with intuitive interfaces</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="rounded-full bg-primary/20 p-1 mt-1">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3" />
                  </svg>
                </div>
                <span>Responsive layouts that work across all devices</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="rounded-full bg-primary/20 p-1 mt-1">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3" />
                  </svg>
                </div>
                <span>Data-driven solutions with ML integration</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="rounded-full bg-primary/20 p-1 mt-1">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3" />
                  </svg>
                </div>
                <span>Robust API architecture for seamless integration</span>
              </li>
            </ul>
          </div>
          
          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-700">
            <h3 className="text-2xl font-bold mb-6">Tools & Frameworks</h3>
            <p className="text-foreground/70 mb-4">
              I leverage modern tools and frameworks to build efficient, scalable applications:
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Mobile Development</h4>
                <p className="text-sm text-foreground/70">
                  Flutter, Firebase, Expo Go, Figma
                </p>
              </div>
              <div className="bg-card border border-border/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Web Development</h4>
                <p className="text-sm text-foreground/70">
                  React.js, HTML/CSS, Bootstrap, Django
                </p>
              </div>
              <div className="bg-card border border-border/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Data Science</h4>
                <p className="text-sm text-foreground/70">
                  TensorFlow, Scikit-learn, Jupyter, Machine Learning
                </p>
              </div>
              <div className="bg-card border border-border/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Other Tools</h4>
                <p className="text-sm text-foreground/70">
                  Git, Supabase, Power BI, REST APIs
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
