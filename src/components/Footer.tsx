
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="py-12 relative overflow-hidden bg-white/50 backdrop-blur-xl border-t border-primary/5">
      <div className="absolute inset-0 grid-bg opacity-30"></div>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 relative z-10">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-primary to-secondary shadow-glow"></div>
              <span className="text-xl font-bold text-foreground">Portfolio</span>
            </div>
            <p className="mt-3 text-sm text-foreground/60 max-w-xs leading-relaxed">
              Creating immersive digital experiences with beautiful design and cutting-edge technology.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
              <ul className="space-y-2">
                {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-foreground/60 hover:text-primary transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Social</h3>
              <ul className="space-y-2">
                {['GitHub', 'LinkedIn', 'Twitter', 'Instagram'].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-foreground/60 hover:text-primary transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1 mt-6 md:mt-0">
              <button
                onClick={scrollToTop}
                className="w-12 h-12 rounded-full glass-card hover:shadow-glow hover:scale-110 flex items-center justify-center transition-all duration-300 tilt-3d"
              >
                <ArrowUp className="h-5 w-5 text-primary" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/50">
          <div>© 2025 Portfolio. All rights reserved.</div>
          <div className="mt-3 md:mt-0 space-x-4">
            <a href="#privacy" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
