import { useRef, useEffect } from 'react';
import Card3D from './Card3D';
import { GraduationCap, Briefcase, Award, Calendar, MapPin, Sparkles } from 'lucide-react';

interface ExperienceItem {
  title: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: 'education' | 'traineeship' | 'internship';
  description: string;
  highlights: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "B.Tech in AI & Data Science",
    role: "Undergraduate Student",
    organization: "Karunya Institute of Technology and Sciences",
    period: "2023 - 2027",
    location: "Coimbatore, TN",
    type: "education",
    description: "Specializing in Machine Learning, Deep Learning, Data Structures, Algorithms, and Full-Stack Software Engineering.",
    highlights: ["Advanced ML & Data Analytics", "Web & Mobile App Architecture", "Academic Projects & Problem Solving"]
  },
  {
    title: "Full Stack Development Trainee",
    role: "Full Stack Trainee",
    organization: "KIDS, Karunya University",
    period: "Aug 2024 - Present",
    location: "Coimbatore, TN",
    type: "traineeship",
    description: "Developing scalable real-time web applications using React.js, Node.js, REST APIs, and modern database architectures.",
    highlights: ["Real-time React & Node.js development", "API & Webhook Integrations", "UI/UX component engineering"]
  },
  {
    title: "Data Science Intern",
    role: "Data Science Intern",
    organization: "CodTech IT Solutions",
    period: "Recent",
    location: "Remote",
    type: "internship",
    description: "Built predictive analytics models, processed complex datasets, and created data visualization pipelines.",
    highlights: ["TensorFlow & Scikit-Learn modeling", "Exploratory Data Analysis (EDA)", "Jupyter & Colab workflows"]
  },
  {
    title: "Mobile App Development Intern",
    role: "Flutter Developer Intern",
    organization: "Nandha Infotech",
    period: "Recent",
    location: "Tamil Nadu",
    type: "internship",
    description: "Designed and engineered cross-platform mobile apps with Flutter, focusing on state management and backend connectivity.",
    highlights: ["Flutter & Dart UI design", "Firebase & REST integration", "App optimization & deployment"]
  }
];

const Experience = () => {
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
            }, 100 * index);
          });
        }
      });
    }, { threshold: 0.1 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const getTypeIcon = (type: ExperienceItem['type']) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="w-5 h-5 text-primary" />;
      case 'traineeship':
        return <Briefcase className="w-5 h-5 text-secondary" />;
      case 'internship':
        return <Award className="w-5 h-5 text-purple-400" />;
    }
  };

  const getTypeBadge = (type: ExperienceItem['type']) => {
    switch (type) {
      case 'education':
        return 'bg-primary/15 text-primary border-primary/30';
      case 'traineeship':
        return 'bg-secondary/15 text-secondary border-secondary/30';
      case 'internship':
        return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
    }
  };

  return (
    <section id="experience" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-0 w-1/2 h-1/2 bg-primary/10 rounded-full blur-[140px] pointer-events-none -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-1.5 px-4 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium mb-4 opacity-0 translate-y-10 transition-all duration-700 shadow-glow">
            Career Journey
          </span>

          <h2 data-animate className="text-4xl md:text-5xl font-extrabold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Education & <span className="gradient-text">Experience</span>
          </h2>

          <p data-animate className="text-foreground/70 text-lg opacity-0 translate-y-10 transition-all duration-700 delay-200">
            A chronological timeline of academic achievements, technical traineeships, and industry internships.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central spine line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-purple-500 -translate-x-1/2 opacity-30"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index}
                  data-animate
                  className={`relative flex flex-col md:flex-row items-center opacity-0 translate-y-10 transition-all duration-700 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                  style={{ transitionDelay: `${300 + index * 120}ms` }}
                >
                  {/* Timeline node icon */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full glass-3d border border-white/20 flex items-center justify-center shadow-glow z-20 bg-card">
                    {getTypeIcon(exp.type)}
                  </div>

                  {/* Content Card container */}
                  <div className={`w-full md:w-[calc(50%-2.5rem)] pl-12 md:pl-0 ${isEven ? 'md:pr-0 md:text-left' : 'md:pl-0 md:text-left'}`}>
                    <Card3D className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className={`text-xs font-bold py-1 px-3 rounded-full border ${getTypeBadge(exp.type)}`}>
                          {exp.type.toUpperCase()}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/60 font-medium">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold mb-1 text-white">{exp.title}</h3>
                      <p className="text-sm font-semibold text-primary mb-2">{exp.organization}</p>

                      <div className="flex items-center gap-1.5 text-xs text-foreground/50 mb-4">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{exp.location}</span>
                      </div>

                      <p className="text-foreground/75 text-sm mb-4 leading-relaxed">{exp.description}</p>

                      <div className="space-y-2 pt-3 border-t border-white/10">
                        {exp.highlights.map((highlight, hIndex) => (
                          <div key={hIndex} className="flex items-center gap-2 text-xs text-foreground/80 font-medium">
                            <Sparkles className="w-3 h-3 text-secondary shrink-0" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </Card3D>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
