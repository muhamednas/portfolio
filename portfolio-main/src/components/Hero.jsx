import { motion } from 'framer-motion';
import { Github, Linkedin, FileText, MapPin } from 'lucide-react';
import { PROFILE } from '../constants/data';
import { cn } from '../utils';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Abstract AI Visualization */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-30">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 2.5 }}
          className="relative w-[800px] h-[800px]"
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white/20 rounded-full"
              style={{
                width: Math.random() * 4 + 2,
                height: Math.random() * 4 + 2,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, Math.random() * 100 - 50, 0],
                x: [0, Math.random() * 100 - 50, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </motion.div>
      </div>

      <div className="container relative z-10 mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal"></span>
              </span>
              <span className="text-xs font-medium text-white/80">Available for Opportunities</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-white/50">
              <MapPin className="w-3.5 h-3.5" />
              {PROFILE.location}
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Building <span className="text-glow text-white/90">Intelligent</span> <br /> Systems & Products.
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 mb-10 leading-relaxed font-light">
            I'm <span className="text-white font-medium">{PROFILE.name}</span>, a {PROFILE.role}. 
            Bridging the gap between raw data and agentic automation with a focus on real-world impact.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a 
              href={`${import.meta.env.BASE_URL}MohamedNasir_CV.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-background font-medium hover:scale-105 transition-transform"
            >
              <FileText className="w-4 h-4" />
              View Resume
            </a>
            <a 
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a 
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Visual Element / Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:flex justify-center"
        >
          <div className="relative w-80 h-96 rounded-2xl p-1 bg-gradient-to-b from-white/20 to-white/0">
            <div className="absolute inset-0 blur-2xl bg-accent-purple/20 rounded-full" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden glass-panel">
              <img 
                src={PROFILE.photo} 
                alt={PROFILE.name} 
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
