import { motion } from "framer-motion";
import { Github, Linkedin, Download, ChevronDown } from "lucide-react";
import Profile3D from "./Profile3D";

const techBadges = ["React", "Node.js", "TypeScript", "Python", "MongoDB", "Java", "Tailwind CSS"];

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center section-padding gradient-bg overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-secondary/5 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      <div className="container mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Profile3D />
          <p className="code-font text-primary text-sm mb-4 tracking-wider">Hello, I'm</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-4 leading-tight">
            Dharmavarapu{" "}
            <span className="glow-text">Jaya Surya</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Full Stack Developer crafting modern web experiences with clean code &amp; creative design
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {techBadges.map((b) => (
            <span key={b} className="badge-glow">{b}</span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="https://github.com/surya683"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            aria-label="GitHub profile"
          >
            <Github size={18} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jayasurya-dharmavarapu-2a8aa524a/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={18} /> LinkedIn
          </a>
          <a href="\Dharmavarapu JayaSurya.pdf" download className="btn-primary" aria-label="Download resume">
            <Download size={18} /> Resume
          </a>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="inline-block mt-16 text-muted-foreground hover:text-primary transition-colors animate-float"
          aria-label="Scroll to about section"
        >
          <ChevronDown size={28} />
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
