import { motion } from 'framer-motion';
import { PROFILE, EDUCATION } from '../constants/data';
import { cn } from '../utils';

const metrics = [
  { label: 'Projects Completed', value: '10+' },
  { label: 'Years Experience', value: '2+' },
  { label: 'Certifications', value: '8' },
  { label: 'Core Technologies', value: '15+' },
  { label: 'Publications', value: '1' },
  { label: 'GitHub Commits', value: '500+' },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Side: Professional Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Engineer. <span className="text-white/30">Designer.</span> <br />
              <span className="text-white/30">Data</span> Architect.
            </h2>
            
            <div className="space-y-6 text-white/60 text-lg leading-relaxed font-light">
              <p>
                My journey began with a curiosity for data and evolved into an obsession 
                with building intelligent, autonomous systems. I don't just train models; 
                I build end-to-end products that solve real-world problems.
              </p>
              <p>
                Currently pursuing my {EDUCATION[0].degree} at {EDUCATION[0].institution}, 
                I specialize in RAG pipelines, LLM orchestration, and machine learning infrastructure.
              </p>
              <p>
                When I'm not coding, I'm analyzing retail supply chains, optimizing operations, 
                or exploring the intersection of spatial computing and AI.
              </p>
            </div>
            
            <div className="mt-10 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-white/80">
              <span className="w-2 h-2 rounded-full bg-accent-purple animate-pulse" />
              Focusing on Agentic Workflows
            </div>
          </motion.div>

          {/* Right Side: Floating Metrics */}
          <div className="relative">
            <div className="absolute inset-0 bg-accent-blue/10 blur-[100px] rounded-full" />
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {metrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                  className={cn(
                    "glass-panel p-6 rounded-2xl flex flex-col justify-center",
                    i % 2 === 1 ? "translate-y-6" : "" // Staggered layout
                  )}
                >
                  <div className="text-4xl font-semibold text-white mb-2 tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-sm font-medium text-white/40 uppercase tracking-wider">
                    {metric.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
