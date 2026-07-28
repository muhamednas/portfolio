import { motion } from 'framer-motion';
import { EXPERIENCE } from '../constants/data';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="container mx-auto max-w-4xl">
        
        <div className="mb-24 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Track <span className="text-white/30">Record</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Animated central line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2 rounded-full overflow-hidden">
            <motion.div 
              className="w-full bg-gradient-to-b from-accent-purple via-accent-teal to-transparent"
              style={{ height: '100%', originY: 0 }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="space-y-12">
            {EXPERIENCE.map((exp, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div key={`${exp.role}-${index}`} className="relative flex flex-col md:flex-row items-start md:items-center justify-between group">
                  
                  {/* Timeline Dot */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="absolute left-[27px] md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-accent-purple md:-translate-x-1/2 translate-x-[-7px] md:translate-x-0 z-10 shadow-[0_0_15px_rgba(124,58,237,0.5)]"
                  />

                  {/* Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className={`w-full md:w-[calc(50%-3rem)] pl-16 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}
                  >
                    <div className="glass-panel p-8 rounded-2xl group-hover:border-white/20 transition-colors duration-500 relative overflow-hidden">
                      {/* Subtle hover gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative z-10">
                        <div className="text-accent-teal text-sm font-mono mb-2">{exp.period}</div>
                        <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                        <div className="text-white/50 font-medium mb-6">{exp.company} • {exp.location}</div>
                        
                        <ul className={`space-y-3 text-white/70 text-sm leading-relaxed ${isEven ? 'md:list-none' : 'list-none'}`}>
                          {exp.highlights.map((highlight, hIdx) => (
                            <li key={hIdx} className={`flex items-start gap-3 ${isEven ? 'md:justify-end md:flex-row-reverse' : ''}`}>
                              <span className="w-1.5 h-1.5 rounded-full bg-white/20 mt-2 flex-shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
