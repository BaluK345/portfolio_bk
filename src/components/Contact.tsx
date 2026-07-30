import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import emailjs from 'emailjs-com';
import Card3D from './Card3D';
import Contact3DCanvas from './Contact3DCanvas';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  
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
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (!formRef.current) return;
    
    const serviceId = 'service_oxrqznc';
    const templateId = 'template_nr849nm';
    const userId = 'QFomWEQf-92s1FvVn';
    
    const templateParams = {
      from_name: name,
      from_email: email,
      to_name: 'Balu K',
      message: message,
      reply_to: email,
    };
    
    emailjs.send(serviceId, templateId, templateParams, userId)
      .then(() => {
        toast({
          title: "Message sent successfully!",
          description: "I'll get back to you as soon as possible.",
          duration: 5000,
        });
        setName('');
        setEmail('');
        setMessage('');
        setIsSubmitting(false);
      })
      .catch((error) => {
        console.error('Failed to send email:', error);
        toast({
          title: "Failed to send message",
          description: "Please try again later or contact me directly via email.",
          variant: "destructive",
          duration: 5000,
        });
        setIsSubmitting(false);
      });
  };
  
  return (
    <section id="contact" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-secondary/10 rounded-full blur-[140px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-1.5 px-4 rounded-full bg-secondary/10 border border-secondary/20 text-sm font-medium mb-4 opacity-0 translate-y-10 transition-all duration-700 shadow-glow">
            Get In Touch
          </span>
          
          <h2 data-animate className="text-4xl md:text-5xl font-extrabold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          
          <p data-animate className="text-foreground/70 text-lg opacity-0 translate-y-10 transition-all duration-700 delay-200">
            Have a exciting project or opportunity? Reach out via the 3D contact form or channels below.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Left Column - Contact Details & 3D Globe */}
          <div className="lg:col-span-2 space-y-6">
            <Card3D className="p-6">
              <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-300">
                <h3 className="text-2xl font-bold mb-4">Contact Details</h3>
                
                <div className="space-y-5 mb-6">
                  <a href="mailto:bbalu0420@gmail.com" className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-primary/20">
                    <div className="h-11 w-11 rounded-xl bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-foreground/60">Email</p>
                      <span className="font-semibold text-sm group-hover:text-primary transition-colors">
                        bbalu0420@gmail.com
                      </span>
                    </div>
                  </a>
                  
                  <a href="tel:+91 7708210139" className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-secondary/20">
                    <div className="h-11 w-11 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-foreground/60">Phone</p>
                      <span className="font-semibold text-sm group-hover:text-secondary transition-colors">
                        +91 7708210139
                      </span>
                    </div>
                  </a>
                  
                  <div className="flex items-center gap-4 p-3 rounded-xl">
                    <div className="h-11 w-11 rounded-xl bg-foreground/10 flex items-center justify-center text-white">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-foreground/60">Location</p>
                      <span className="font-semibold text-sm">Coimbatore, Tamil Nadu</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm font-semibold mb-3">Social Profiles</p>
                  <div className="flex gap-3">
                    <a
                      href="https://github.com/BaluK345"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 rounded-xl glass-3d hover:border-primary/50 hover:bg-primary/20 transition-all hover:scale-110"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/baluk88/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 rounded-xl glass-3d hover:border-primary/50 hover:bg-primary/20 transition-all hover:scale-110"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href="mailto:bbalub420@gmail.com"
                      className="flex items-center justify-center w-11 h-11 rounded-xl glass-3d hover:border-primary/50 hover:bg-primary/20 transition-all hover:scale-110"
                    >
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </Card3D>

            {/* Interactive 3D Digital Sphere Canvas */}
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-400 glass-3d rounded-2xl p-2 border border-white/10 shadow-glow">
              <Contact3DCanvas />
            </div>
          </div>
          
          {/* Right Column - Interactive 3D Form Card */}
          <div data-animate className="lg:col-span-3 opacity-0 translate-y-10 transition-all duration-700 delay-500">
            <Card3D className="p-8">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-wider font-semibold mb-2 text-foreground/80">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="bg-white/5 border-white/15 focus:border-primary focus:ring-primary/40 rounded-xl h-12 text-sm backdrop-blur-md"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-wider font-semibold mb-2 text-foreground/80">
                    Your Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-white/5 border-white/15 focus:border-primary focus:ring-primary/40 rounded-xl h-12 text-sm backdrop-blur-md"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-wider font-semibold mb-2 text-foreground/80">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project requirement..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="min-h-[160px] bg-white/5 border-white/15 focus:border-primary focus:ring-primary/40 rounded-xl text-sm backdrop-blur-md"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-13 rounded-xl font-bold text-base shadow-glow hover:scale-[1.02] transition-all" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending Transmission...' : 'Send Message'}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Card3D>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
