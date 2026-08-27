import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../constants/data';
import { cn } from '../utils';

// Highlight top 3 projects as "Featured"
const featuredProjects = PROJECTS.slice(0, 3);
const otherProjects = PROJECTS.slice(3);

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        
        <div className="mb-20 md:mb-32">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Selected <span className="text-white/30">Works</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-lg md:text-xl max-w-2xl font-light"
          >
            Engineering solutions that bridge the gap between complex algorithms and seamless user experiences.
          </motion.p>
        </div>

        {/* Featured Projects - Apple Product Style */}
        <div className="space-y-32 mb-32">
          {featuredProjects.map((project, idx) => (
            <motion.div 
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-[2rem] -z-10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="glass-panel rounded-[2rem] p-8 md:p-12 overflow-hidden relative">
                {/* Accent glow */}
                <div className={cn(
                  "absolute top-0 right-0 w-96 h-96 bg-opacity-20 blur-[120px] rounded-full pointer-events-none",
                  project.accent === 'violet' ? 'bg-violet-500' :
                  project.accent === 'cyan' ? 'bg-cyan-500' :
                  project.accent === 'amber' ? 'bg-amber-500' : 'bg-white/10'
                )} />

                <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/70 mb-6 uppercase tracking-wider">
                      {project.category}
                    </div>
                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                      {project.name}
                    </h3>
                    <p className="text-white/60 text-lg leading-relaxed font-light mb-8">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-10">
                      {project.techStack.map(tech => (
                        <span key={tech} className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-sm text-white/80">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-background font-medium hover:scale-105 transition-transform"
                        >
                          <Github className="w-4 h-4" />
                          View Source
                        </a>
                      )}
                      {!project.githubUrl && project.githubPlaceholder && (
                        <span className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white/50 cursor-not-allowed">
                          Private Repository
                        </span>
                      )}
                      {project.liveUrl && (
                        <a 
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Abstract "Device" Mockup */}
                  <div className="relative aspect-square md:aspect-auto md:h-[500px] rounded-2xl bg-black/40 border border-white/10 overflow-hidden group-hover:border-white/20 transition-colors duration-500 flex items-center justify-center shadow-2xl">
                    <div className="absolute inset-0 bg-noise opacity-20" />
                    
                    <div className="relative w-[80%] h-[80%] border border-white/5 rounded-xl bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md flex flex-col p-4 shadow-2xl overflow-hidden">
                       <div className="flex gap-1.5 mb-4">
                         <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                         <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                         <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                       </div>
                       
                       <div className="flex-1 rounded-lg border border-white/5 bg-black/50 p-6 flex items-center justify-center relative overflow-hidden">
                          {/* Abstract data representation */}
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                            className="w-full h-full opacity-30"
                            style={{
                              background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, var(--tw-gradient-stops))`,
                              '--tw-gradient-from': project.accent === 'violet' ? '#8b5cf6' : project.accent === 'cyan' ? '#06b6d4' : '#f59e0b',
                              '--tw-gradient-to': 'transparent'
                            }}
                          />
                          <div className="absolute font-mono text-white/20 text-xs tracking-widest uppercase">
                            SYS_DATA_{project.name.replace(/\s+/g, '_').substring(0,8)}
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, idx) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
              className="glass-panel p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-500 hover:border-white/20 flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <span className="text-white/70 text-sm font-mono">{String(idx + 4).padStart(2, '0')}</span>
                </div>
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                )}
              </div>
              
              <h4 className="text-xl font-semibold text-white mb-3">{project.name}</h4>
              <p className="text-white/50 text-sm mb-6 flex-1 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.techStack.slice(0, 3).map(tech => (
                  <span key={tech} className="text-xs font-mono text-white/40 px-2 py-1 rounded bg-white/5">
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 3 && (
                  <span className="text-xs font-mono text-white/30 px-2 py-1 rounded bg-white/5">
                    +{project.techStack.length - 3}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
