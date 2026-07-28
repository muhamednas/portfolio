import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../constants/data';
import { cn } from '../utils';

export default function SkillsCloud() {
  return (
    <section id="skills" className="relative py-32 px-6 bg-background-secondary/50 border-y border-white/5">
      <div className="container mx-auto max-w-6xl">
        
        <div className="mb-24 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Technical <span className="text-white/30">Arsenal</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: groupIdx * 0.2, duration: 0.6, ease: "easeOut" }}
              className="flex flex-col"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white mb-2">{group.title}</h3>
                <p className="text-white/40 text-sm font-light">{group.description}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, skillIdx) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (groupIdx * 0.1) + (skillIdx * 0.05), duration: 0.4 }}
                      className="group relative"
                    >
                      <div className={cn(
                        "flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-300 cursor-default",
                        skill.featured 
                          ? "bg-white/10 border-white/20 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:border-white/40 hover:bg-white/15" 
                          : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/10"
                      )}>
                        {Icon && <Icon className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />}
                        <span className="font-medium text-sm tracking-wide">{skill.name}</span>
                      </div>
                      
                      {/* Tooltip for featured skills */}
                      {skill.featured && skill.tagline && (
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-white text-background text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-xl">
                          {skill.tagline}
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white" />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
