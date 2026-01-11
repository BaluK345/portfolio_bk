
import { useRef, useEffect } from 'react';
import { ArrowRight, Code2, Smartphone, Brain } from 'lucide-react';
import Card3D from './Card3D';

const About = () => {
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
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Light theme background gradients */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-primary/8 to-transparent rounded-full blur-[120px] -translate-x-1/4 -translate-y-1/4"></div>
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-gradient-to-tl from-secondary/8 to-transparent rounded-full blur-[100px] translate-x-1/4 translate-y-1/4"></div>

      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-2 px-4 rounded-full bg-primary/10 border border-primary/15 text-sm mb-4 opacity-0 translate-y-10 transition-all duration-700 shadow-soft font-medium text-primary">
            About Me
          </span>

          <h2 data-animate className="text-3xl md:text-5xl font-bold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100 text-foreground">
            Transforming Ideas Into <span className="gradient-text">Digital Reality</span>
          </h2>

          <p data-animate className="text-foreground/60 text-lg mb-8 opacity-0 translate-y-10 transition-all duration-700 delay-200 leading-relaxed">
            I'm a passionate developer with a B.Tech in Artificial Intelligence and Data Science from
            Karunya Institute of Technology and Sciences, focused on creating innovative web and mobile solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card3D className="p-6 md:p-8" glowColor="primary">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-300">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6 shadow-soft">
                <Code2 className="w-7 h-7 text-primary" />
              </div>

              <h3 className="text-xl font-bold mb-3 text-foreground">Full-Stack Development</h3>
              <p className="text-foreground/60 mb-6 leading-relaxed">
                Experienced in building web applications using React.js, Node.js, and modern frameworks
                with a focus on real-time systems and API integration.
              </p>

              <a href="#projects" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium group">
                See My Projects
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </Card3D>

          <Card3D className="p-6 md:p-8" glowColor="secondary">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-400">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center mb-6 shadow-soft">
                <Smartphone className="w-7 h-7 text-secondary" />
              </div>

              <h3 className="text-xl font-bold mb-3 text-foreground">Mobile App Development</h3>
              <p className="text-foreground/60 mb-6 leading-relaxed">
                Creating Flutter-based mobile applications with strong UI design principles
                and seamless API integration for real-time data handling.
              </p>

              <a href="#skills" className="inline-flex items-center text-secondary hover:text-secondary/80 transition-colors font-medium group">
                View My Skills
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </Card3D>

          <Card3D className="p-6 md:p-8" glowColor="primary">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-500">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center mb-6 shadow-soft">
                <Brain className="w-7 h-7 text-purple-500" />
              </div>

              <h3 className="text-xl font-bold mb-3 text-foreground">Data Science & AI</h3>
              <p className="text-foreground/60 mb-6 leading-relaxed">
                Implementing machine learning solutions for real-world problems
                including loan approval prediction and food waste monitoring.
              </p>

              <a href="#contact" className="inline-flex items-center text-purple-500 hover:text-purple-600 transition-colors font-medium group">
                Let's Collaborate
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </Card3D>
        </div>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-600">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">My Professional Journey</h3>
            <p className="text-foreground/60 mb-4 leading-relaxed">
              Currently working as a Full Stack Development Trainee at KIDS, Karunya University since August 2021,
              focusing on real-time web applications using React.js and Node.js.
            </p>
            <p className="text-foreground/60 mb-8 leading-relaxed">
              Previously interned in Data Science at CodTech IT Solutions and Mobile App Development at Nandha Infotech,
              gaining valuable experience in data analysis, machine learning, and Flutter development.
            </p>

            <div className="space-y-5">
              <div className="flex gap-4 items-start p-4 rounded-xl bg-white/50 border border-primary/10 shadow-soft tilt-3d">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-xs font-bold text-white shadow-glow">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Education</h4>
                  <p className="text-sm text-foreground/60">B.Tech in Artificial Intelligence and Data Science, Karunya Institute (2027)</p>
                </div>
              </div>

              <div className="flex gap-4 items-start p-4 rounded-xl bg-white/50 border border-secondary/10 shadow-soft tilt-3d">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-secondary to-cyan-400 flex items-center justify-center text-xs font-bold text-white shadow-glow">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Industry Experience</h4>
                  <p className="text-sm text-foreground/60">Full Stack Development, Mobile App Development, Data Science</p>
                </div>
              </div>

              <div className="flex gap-4 items-start p-4 rounded-xl bg-white/50 border border-purple-500/10 shadow-soft tilt-3d">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-primary flex items-center justify-center text-xs font-bold text-white shadow-glow">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Specialized Projects</h4>
                  <p className="text-sm text-foreground/60">AgriGenesis, Sparks Website, Food Waste Monitor</p>
                </div>
              </div>
            </div>
          </div>

          <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-700 perspective-deep">
            <div className="preserve-3d w-full h-[300px] md:h-[400px] relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-sm mx-auto">
                <div className="float-3d w-full h-full rounded-3xl p-[2px] bg-gradient-to-br from-primary via-purple-500 to-secondary shadow-3d">
                  <div className="w-full h-full rounded-3xl bg-white flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                        <span className="text-5xl">💼</span>
                      </div>
                      <h4 className="text-2xl font-bold mb-3 text-foreground">Full Stack Developer</h4>
                      <p className="text-foreground/60">
                        Specializing in React.js, Flutter, and Data Science applications
                      </p>
                    </div>
                  </div>
                </div>

                {/* Enhanced decorative elements */}
                <div className="absolute -right-6 -bottom-6 w-40 h-40 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-2xl -z-10"></div>
                <div className="absolute -left-10 -top-10 w-48 h-48 rounded-full bg-gradient-to-br from-secondary/15 to-transparent blur-2xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
