
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import emailjs from 'emailjs-com';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formRef.current) return;

    // Replace these with your EmailJS service details
    // Sign up at https://www.emailjs.com/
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
      .then((response) => {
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
    <section id="contact" ref={sectionRef} className="py-24 relative">
      {/* Light theme background gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary/6 to-transparent rounded-full blur-[120px] -translate-y-1/4 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-secondary/6 to-transparent rounded-full blur-[120px] translate-y-1/4 -translate-x-1/4"></div>

      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-2 px-4 rounded-full bg-secondary/10 border border-secondary/15 text-sm mb-4 opacity-0 translate-y-10 transition-all duration-700 shadow-soft font-medium text-secondary">
            Get In Touch
          </span>

          <h2 data-animate className="text-3xl md:text-5xl font-bold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100 text-foreground">
            Let's <span className="gradient-text">Connect</span>
          </h2>

          <p data-animate className="text-foreground/60 text-lg mb-0 opacity-0 translate-y-10 transition-all duration-700 delay-200 leading-relaxed">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-300">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Contact Information</h3>
              <p className="text-foreground/60 mb-8 leading-relaxed">
                Feel free to reach out through any of these channels or use the contact form.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/60 backdrop-blur-xl border border-primary/10 shadow-soft tilt-3d">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shadow-soft">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/50">Email</p>
                    <a href="mailto:bbalu0420@gmail.com" className="font-semibold hover:text-primary transition-colors text-foreground">
                      bbalu0420@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/60 backdrop-blur-xl border border-secondary/10 shadow-soft tilt-3d">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center shadow-soft">
                    <Phone className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/50">Phone</p>
                    <a href="tel:+91 7708210139" className="font-semibold hover:text-secondary transition-colors text-foreground">
                      +91 7708210139
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/60 backdrop-blur-xl border border-purple-500/10 shadow-soft tilt-3d">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center shadow-soft">
                    <MapPin className="h-5 w-5 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/50">Location</p>
                    <span className="font-semibold text-foreground">
                      Coimbatore
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-400">
              <h3 className="text-xl font-bold mb-4 text-foreground">Connect With Me</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/baluk1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-full glass-card hover:shadow-glow hover:scale-110 transition-all duration-300 tilt-3d"
                >
                  <Github className="h-5 w-5 text-foreground/70 hover:text-primary" />
                </a>
                <a
                  href="https://linkedin.com/in/balu-k"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-full glass-card hover:shadow-glow hover:scale-110 transition-all duration-300 tilt-3d"
                >
                  <Linkedin className="h-5 w-5 text-foreground/70 hover:text-primary" />
                </a>
                <a
                  href="mailto:bbalu0420@gmail.com"
                  className="flex items-center justify-center w-12 h-12 rounded-full glass-card hover:shadow-glow hover:scale-110 transition-all duration-300 tilt-3d"
                >
                  <Mail className="h-5 w-5 text-foreground/70 hover:text-primary" />
                </a>
              </div>
            </div>
          </div>

          <div data-animate className="lg:col-span-3 opacity-0 translate-y-10 transition-all duration-700 delay-500">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-primary/10 p-6 md:p-8 shadow-3d">
              <h3 className="text-xl font-bold mb-6 text-foreground">Send a Message</h3>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                      Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-white/80 border-primary/10 focus:border-primary/30 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-white/80 border-primary/10 focus:border-primary/30 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your project..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="min-h-[150px] bg-white/80 border-primary/10 focus:border-primary/30 transition-colors"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full btn-3d bg-gradient-to-r from-primary to-purple-600 hover:shadow-glow transition-all duration-300"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
