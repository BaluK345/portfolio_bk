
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
      {/* Background gradient */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-primary/10 rounded-full blur-[100px] -translate-y-1/4 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary/10 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4"></div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span data-animate className="inline-block py-1 px-3 rounded-full bg-secondary/10 border border-secondary/20 text-sm mb-4 opacity-0 translate-y-10 transition-all duration-700">
            Get In Touch
          </span>
          
          <h2 data-animate className="text-3xl md:text-4xl font-bold mb-6 opacity-0 translate-y-10 transition-all duration-700 delay-100">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          
          <p data-animate className="text-foreground/70 mb-0 opacity-0 translate-y-10 transition-all duration-700 delay-200">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-300">
              <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
              <p className="text-foreground/70 mb-8">
                Feel free to reach out through any of these channels or use the contact form.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center mt-1">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70">Email</p>
                    <a href="mailto:bbalu0420@gmail.com" className="font-medium hover:text-primary transition-colors">
                      bbalu0420@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-secondary/20 flex items-center justify-center mt-1">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70">Phone</p>
                    <a href="tel:+91 7708210139" className="font-medium hover:text-secondary transition-colors">
                      +91 7708210139
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-foreground/10 flex items-center justify-center mt-1">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70">Location</p>
                    <span className="font-medium">
                      Coimbatore
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div data-animate className="opacity-0 translate-y-10 transition-all duration-700 delay-400">
              <h3 className="text-xl font-bold mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/baluk1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full glass border border-foreground/10 hover:border-primary/50 hover:bg-primary/10 transition-all"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com/in/balu-k"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full glass border border-foreground/10 hover:border-primary/50 hover:bg-primary/10 transition-all"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="mailto:bbalu0420@gmail.com"
                  className="flex items-center justify-center w-10 h-10 rounded-full glass border border-foreground/10 hover:border-primary/50 hover:bg-primary/10 transition-all"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div data-animate className="lg:col-span-3 opacity-0 translate-y-10 transition-all duration-700 delay-500">
            <div className="bg-card rounded-xl border border-border/50 p-6 md:p-8">
              <h3 className="text-xl font-bold mb-6">Send a Message</h3>
              
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-background/50"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-background/50"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your project..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="min-h-[150px] bg-background/50"
                    />
                  </div>
                </div>
                
                <Button type="submit" className="w-full" disabled={isSubmitting}>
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
