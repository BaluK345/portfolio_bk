
import { useRef, useEffect } from 'react';

interface Skill {
  name: string;
  level: number;
  color: string;
  icon: string;
}

const allSkills: Skill[] = [
  // Programming Languages
  { name: "C", level: 85, color: "from-blue-500 to-blue-600", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
  { name: "C++", level: 80, color: "from-blue-600 to-blue-700", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "Python", level: 90, color: "from-yellow-400 to-yellow-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Java", level: 75, color: "from-red-500 to-red-600", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Dart", level: 80, color: "from-cyan-400 to-cyan-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },

  // Web Development
  { name: "React.js", level: 90, color: "from-cyan-400 to-cyan-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Node.js", level: 85, color: "from-green-500 to-green-600", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "HTML5", level: 95, color: "from-orange-500 to-orange-600", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", level: 90, color: "from-blue-500 to-blue-600", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Bootstrap", level: 90, color: "from-purple-500 to-purple-600", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "Django", level: 75, color: "from-green-600 to-green-700", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
  { name: "TypeScript", level: 85, color: "from-blue-500 to-blue-600", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },

  // Data Science & AI
  { name: "TensorFlow", level: 80, color: "from-orange-400 to-orange-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  { name: "Pandas", level: 85, color: "from-blue-600 to-purple-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { name: "NumPy", level: 85, color: "from-blue-400 to-blue-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
  { name: "Jupyter", level: 90, color: "from-orange-500 to-red-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },

  // Tools & Frameworks
  { name: "Flutter", level: 80, color: "from-cyan-400 to-blue-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
  { name: "Firebase", level: 85, color: "from-yellow-400 to-orange-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "Git", level: 90, color: "from-orange-500 to-red-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "MongoDB", level: 80, color: "from-green-500 to-green-600", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "PostgreSQL", level: 75, color: "from-blue-500 to-blue-600", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Figma", level: 85, color: "from-purple-500 to-pink-500", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
];

const SkillCard = ({ skill }: { skill: Skill }) => {
  return (
    <div
      className="flex-shrink-0 w-40 md:w-48 p-4 md:p-5 bg-white/90 backdrop-blur-xl rounded-2xl border border-primary/10 
        shadow-3d hover:shadow-3d-hover transition-all duration-500 tilt-3d group cursor-pointer hover:scale-105"
    >
      <div className="flex flex-col items-center text-center">
        {/* Icon container with gradient background */}
        <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${skill.color} p-2.5 mb-3 
          shadow-lg group-hover:scale-110 transition-transform duration-300 group-hover:shadow-glow`}>
          <img
            src={skill.icon}
            alt={skill.name}
            className="w-full h-full object-contain filter brightness-0 invert"
            loading="lazy"
          />
        </div>

        {/* Skill name */}
        <h4 className="font-bold text-foreground mb-2 text-sm">{skill.name}</h4>

        {/* Skill level bar */}
        <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
            style={{ width: `${skill.level}%` }}
          ></div>
        </div>

        {/* Level percentage */}
        <span className="text-xs text-foreground/50 mt-1">{skill.level}%</span>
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

  // Split skills into two rows for the marquee
  const firstRow = allSkills.slice(0, Math.ceil(allSkills.length / 2));
  const secondRow = allSkills.slice(Math.ceil(allSkills.length / 2));

  return (
    <section id="skills" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Light theme background gradients */}
      <div className="absolute top-1/2 left-0 w-1/3 h-1/2 bg-gradient-to-r from-primary/6 to-transparent rounded-full blur-[100px] -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-1/2 h-1/3 bg-gradient-to-tl from-secondary/6 to-transparent rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span data-animate className="inline-block py-2 px-4 rounded-full bg-primary/10 border border-primary/15 text-sm mb-4 opacity-0 translate-y-10 transition-all duration-700 shadow-soft font-medium text-primary">
            My Expertise
          </span>

          <h2 data-animate className="text-3xl md:text-5xl font-bold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100 text-foreground">
            Professional <span className="gradient-text">Skills</span>
          </h2>

          <p data-animate className="text-foreground/60 text-lg mb-0 opacity-0 translate-y-10 transition-all duration-700 delay-200 leading-relaxed">
            A comprehensive overview of my technical abilities across programming languages, web development, and data science.
          </p>
        </div>
      </div>

      {/* Full-width Infinite Scrolling Carousel */}
      <div data-animate className="relative w-full opacity-0 translate-y-10 transition-all duration-700 delay-300">
        {/* Gradient overlays for edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none"></div>

        {/* First Row - Scroll Left */}
        <div className="mb-4 md:mb-6 overflow-hidden">
          <div className="flex gap-4 md:gap-6 animate-scroll-left hover:[animation-play-state:paused]">
            {/* Duplicate the items for seamless loop */}
            {[...firstRow, ...firstRow, ...firstRow].map((skill, index) => (
              <SkillCard key={`row1-${skill.name}-${index}`} skill={skill} />
            ))}
          </div>
        </div>

        {/* Second Row - Scroll Right */}
        <div className="overflow-hidden">
          <div className="flex gap-4 md:gap-6 animate-scroll-right hover:[animation-play-state:paused]">
            {/* Duplicate the items for seamless loop */}
            {[...secondRow, ...secondRow, ...secondRow].map((skill, index) => (
              <SkillCard key={`row2-${skill.name}-${index}`} skill={skill} />
            ))}
          </div>
        </div>
      </div>

      {/* Skills count */}
      <div className="container mx-auto px-4">
        <div data-animate className="text-center mt-10 opacity-0 translate-y-10 transition-all duration-700 delay-400">
          <span className="text-sm text-foreground/50">
            Proficient in <span className="font-semibold text-primary">{allSkills.length}+</span> technologies and growing
          </span>
        </div>
      </div>
    </section>
  );
};

export default Skills;
