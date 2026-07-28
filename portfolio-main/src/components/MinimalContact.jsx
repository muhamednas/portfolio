import { motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../constants/data';

export default function MinimalContact() {
  return (
    <section className="relative py-40 md:py-64 px-6 flex items-center justify-center min-h-[80vh]">
      <div className="container mx-auto max-w-4xl text-center relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel p-12 md:p-24 rounded-[3rem] relative overflow-hidden"
        >
          {/* Subtle internal glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-80 h-80 bg-accent-purple/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]">
              Let's Build <br className="hidden md:block" />
              <span className="text-glow text-white/90">Intelligent Products</span> <br className="hidden md:block" />
              Together.
            </h2>

            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-16 font-light">
              Open for opportunities, collaborations, and discussions on how AI can transform your workflows.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 mb-16">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 px-8 py-4 rounded-full bg-white text-background font-medium hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              >
                <Mail className="w-5 h-5" />
                Email Me
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
              >
                <Github className="w-5 h-5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </div>


          </div>
        </motion.div>

      </div>
    </section>
  );
}
