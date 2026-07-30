import { useRef, useEffect, useState } from 'react';
import Card3D from './Card3D';
import Skills3DCanvas from './Skills3DCanvas';
import { Cpu, Code2, Database, Terminal, Layers } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  color: string;
}

const programmingSkills: Skill[] = [
  { name: "C / C++", level: 85, color: "from-blue-500 to-indigo-500" },
  { name: "Python", level: 92, color: "from-yellow-400 to-amber-500" },
  { name: "Java", level: 78, color: "from-red-500 to-rose-600" },
  { name: "Dart", level: 82, color: "from-cyan-400 to-teal-500" },
];

const webDevSkills: Skill[] = [
  { name: "React.js / Next.js", level: 90, color: "from-cyan-400 to-blue-500" },
  { name: "Node.js & Express", level: 85, color: "from-emerald-500 to-green-600" },
  { name: "HTML5 / CSS3 / Tailwind", level: 95, color: "from-orange-500 to-amber-500" },
  { name: "REST APIs & Webhooks", level: 88, color: "from-purple-500 to-indigo-500" },
];

const dataSkills: Skill[] = [
  { name: "TensorFlow & Keras", level: 82, color: "from-orange-500 to-red-500" },
  { name: "Scikit-learn & ML", level: 86, color: "from-blue-400 to-purple-500" },
  { name: "Data Analytics & Pandas", level: 90, color: "from-yellow-400 to-orange-500" },
  { name: "Jupyter / Colab", level: 92, color: "from-red-400 to-pink-500" },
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
    return () => observer.disconnect();
  }, [delay]);
  
  return (
    <div ref={barRef} className="mb-5">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-semibold tracking-wide text-foreground/90">{skill.name}</span>
        <span className="text-xs font-bold text-primary">{skill.level}%</span>
      </div>
      <div className="h-2.5 bg-foreground/10 rounded-full overflow-hidden p-0.5 border border-white/5 backdrop-blur-sm">
        <div 
          className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out shadow-glow`}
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
    <section id="skills" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background glowing orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span data-animate className="inline-block py-1.5 px-4 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium mb-4 opacity-0 translate-y-10 transition-all duration-700 shadow-glow">
            Interactive 3D Skill matrix
          </span>
          
          <h2 data-animate className="text-4xl md:text-5xl font-extrabold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Technical <span className="gradient-text">Proficiency</span>
          </h2>
          
          <p data-animate className="text-foreground/70 text-lg opacity-0 translate-y-10 transition-all duration-700 delay-200">
            Interact with the 3D skill cloud below or explore detailed proficiency across key domains.
          </p>
        </div>

        {/* 3D Interactive Skill Cloud Canvas */}
        <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-300 mb-16 glass-3d rounded-3xl p-4 border border-white/10 shadow-glow">
          <Skills3DCanvas />
        </div>
        
        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card3D className="p-6">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Terminal className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Languages</h3>
              </div>
              
              {programmingSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={index * 100} />
              ))}
            </div>
          </Card3D>
          
          <Card3D className="p-6">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-400">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Code2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Web & Mobile</h3>
              </div>
              
              {webDevSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={300 + index * 100} />
              ))}
            </div>
          </Card3D>
          
          <Card3D className="p-6">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">AI & Data Science</h3>
              </div>
              
              {dataSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={600 + index * 100} />
              ))}
            </div>
          </Card3D>
        </div>
        
        {/* Architecture & Tools Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card3D className="p-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-600">
              <div className="flex items-center gap-3 mb-4">
                <Cpu className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold">Development Philosophy</h3>
              </div>
              <p className="text-foreground/70 mb-6">
                Architecting high-performance systems with structured code patterns, immersive user visual interfaces, and continuous performance tuning.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-3d p-4 rounded-xl">
                  <h4 className="font-bold text-primary text-sm mb-1">User First</h4>
                  <p className="text-xs text-foreground/70">Intuitive 3D spatial design and responsive layouts</p>
                </div>
                <div className="glass-3d p-4 rounded-xl">
                  <h4 className="font-bold text-secondary text-sm mb-1">Scalable</h4>
                  <p className="text-xs text-foreground/70">Robust API architecture and component isolation</p>
                </div>
              </div>
            </div>
          </Card3D>
          
          <Card3D className="p-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-700">
              <div className="flex items-center gap-3 mb-4">
                <Layers className="w-6 h-6 text-secondary" />
                <h3 className="text-2xl font-bold">Tools & Ecosystem</h3>
              </div>
              <p className="text-foreground/70 mb-6">
                Leveraging state-of-the-art tools and frameworks across modern full-stack development and machine learning pipelines:
              </p>
              
              <div className="flex flex-wrap gap-2">
                {["Flutter", "Firebase", "React.js", "Three.js", "TailwindCSS", "TensorFlow", "Pandas", "Git", "Supabase", "REST APIs", "Google Colab", "Figma"].map((tool, i) => (
                  <span key={i} className="py-1.5 px-3.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold hover:border-primary/50 hover:bg-primary/20 transition-all hover:scale-105">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Card3D>
        </div>
      </div>
    </section>
  );
};

export default Skills;
