import { useRef, useEffect } from 'react';
import Card3D from './Card3D';
import { Github, Linkedin, Mail, Code, GitBranch, Star, Activity, ExternalLink, ArrowUpRight } from 'lucide-react';

const stats = [
  {
    title: "GitHub Repositories",
    value: "15+",
    description: "Public repositories showcasing full-stack & AI projects",
    icon: <GitBranch className="w-6 h-6 text-primary" />,
    color: "from-primary/20 to-purple-600/10"
  },
  {
    title: "Code Contributions",
    value: "500+",
    description: "Commits, pull requests & active development",
    icon: <Activity className="w-6 h-6 text-secondary" />,
    color: "from-secondary/20 to-cyan-600/10"
  },
  {
    title: "Core Technologies",
    value: "10+",
    description: "React.js, Node.js, Python, Flutter, TensorFlow & C++",
    icon: <Code className="w-6 h-6 text-purple-400" />,
    color: "from-purple-500/20 to-pink-600/10"
  },
  {
    title: "Degree Progress",
    value: "2027",
    description: "B.Tech in Artificial Intelligence & Data Science",
    icon: <Star className="w-6 h-6 text-yellow-400" />,
    color: "from-amber-500/20 to-yellow-600/10"
  }
];

const socialLinks = [
  {
    name: "GitHub Profile",
    username: "@BaluK345",
    url: "https://github.com/BaluK345",
    icon: <Github className="w-6 h-6 text-white" />,
    description: "Explore my open-source projects, source code & contributions",
    badge: "Code Hub"
  },
  {
    name: "LinkedIn Network",
    username: "Balu K",
    url: "https://www.linkedin.com/in/baluk88/",
    icon: <Linkedin className="w-6 h-6 text-cyan-400" />,
    description: "Connect with me professionally & view career updates",
    badge: "Professional"
  },
  {
    name: "Email Communication",
    username: "bbalu0420@gmail.com",
    url: "mailto:bbalu0420@gmail.com",
    icon: <Mail className="w-6 h-6 text-purple-400" />,
    description: "Send direct project inquiries, collaboration requests or feedback",
    badge: "Direct Contact"
  }
];

const StatsAndSocial = () => {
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
    <section id="stats" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background ambient radial light */}
      <div className="absolute top-1/2 right-1/4 w-1/2 h-1/2 bg-secondary/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-1.5 px-4 rounded-full bg-secondary/10 border border-secondary/20 text-sm font-medium mb-4 opacity-0 translate-y-10 transition-all duration-700 shadow-glow">
            Activity & Network
          </span>

          <h2 data-animate className="text-4xl md:text-5xl font-extrabold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Metrics & <span className="gradient-text">Social Connections</span>
          </h2>

          <p data-animate className="text-foreground/70 text-lg opacity-0 translate-y-10 transition-all duration-700 delay-200">
            Real-time developer metrics, public repository presence, and official social platforms.
          </p>
        </div>

        {/* 4 Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} data-animate className="opacity-0 translate-y-10 transition-all duration-700" style={{ transitionDelay: `${300 + index * 100}ms` }}>
              <Card3D className="p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-glow">
                      {stat.icon}
                    </div>
                    <span className="text-3xl font-extrabold gradient-text">{stat.value}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1 text-white">{stat.title}</h3>
                  <p className="text-xs text-foreground/65 leading-relaxed">{stat.description}</p>
                </div>
              </Card3D>
            </div>
          ))}
        </div>

        {/* 3 Social Channel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {socialLinks.map((social, index) => (
            <div key={index} data-animate className="opacity-0 translate-y-10 transition-all duration-700" style={{ transitionDelay: `${500 + index * 100}ms` }}>
              <Card3D className="p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl glass-3d">
                      {social.icon}
                    </div>
                    <span className="text-xs font-bold py-1 px-3 rounded-full bg-white/10 border border-white/15 text-foreground/90">
                      {social.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-1 text-white">{social.name}</h3>
                  <p className="text-xs font-semibold text-primary mb-3">{social.username}</p>
                  <p className="text-sm text-foreground/70 mb-6 leading-relaxed">{social.description}</p>
                </div>

                <a 
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full py-3 px-4 rounded-xl glass-3d hover:bg-white/10 hover:border-primary/40 transition-all group font-semibold text-sm"
                >
                  <span>Visit {social.name.split(' ')[0]}</span>
                  <ArrowUpRight className="w-4 h-4 text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </Card3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsAndSocial;
