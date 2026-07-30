import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import TechCarousel from "@/sections/TechCarousel";
import About from "@/sections/About";
import BeyondTheCode from "@/sections/BeyondTheCode";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import Background3D from "@/components/Background3D";

const Index = () => {
  return (
    <div className="relative min-h-screen w-full bg-black overflow-x-hidden text-white font-sans">
      {/* Ronnie-Portfolio Dark Grid Background Pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none z-0"></div>
      
      {/* Top Ambient Radial Glow */}
      <div className="fixed left-1/2 -translate-x-1/2 top-[-10%] h-[800px] w-[800px] sm:w-[1000px] rounded-full bg-[radial-gradient(circle_400px_at_50%_300px,rgba(139,92,246,0.15),transparent)] pointer-events-none z-0"></div>

      {/* Global 3D WebGL Particle Starfield Background */}
      <Background3D />

      {/* Main Sections */}
      <Navbar />
      
      <div className="relative z-10 space-y-12 md:space-y-20">
        <Hero />
        <TechCarousel />
        <About />
        <BeyondTheCode />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
