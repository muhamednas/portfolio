import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Brain, Bot, Network, Database, Cloud, FileCode2, 
  BarChart3, Sparkles, Layers, Terminal
} from 'lucide-react';
import { cn } from '../utils';

const aiModules = [
  { id: 'genai', title: 'Generative AI', icon: Sparkles, color: 'text-accent-purple', tools: ['Transformers', 'Stable Diffusion', 'Midjourney'] },
  { id: 'llm', title: 'LLMs', icon: Bot, color: 'text-accent-teal', tools: ['Llama 3', 'OpenAI', 'Groq', 'Anthropic'] },
  { id: 'rag', title: 'RAG', icon: Network, color: 'text-accent-blue', tools: ['LangChain', 'FAISS', 'Pinecone', 'ChromaDB'] },
  { id: 'agentic', title: 'Agentic AI', icon: Brain, color: 'text-pink-500', tools: ['AutoGPT', 'BabyAGI', 'Custom Agents'] },
  { id: 'ml', title: 'Machine Learning', icon: Layers, color: 'text-amber-500', tools: ['Scikit-learn', 'XGBoost', 'Random Forest'] },
  { id: 'dl', title: 'Deep Learning', icon: Network, color: 'text-rose-500', tools: ['PyTorch', 'TensorFlow', 'Keras'] },
  { id: 'python', title: 'Python', icon: FileCode2, color: 'text-yellow-400', tools: ['FastAPI', 'Streamlit', 'Pandas', 'NumPy'] },
  { id: 'sql', title: 'SQL', icon: Database, color: 'text-sky-500', tools: ['PostgreSQL', 'T-SQL', 'MySQL'] },
  { id: 'data', title: 'Data Engineering', icon: Terminal, color: 'text-emerald-500', tools: ['ETL', 'PostGIS', 'Data Pipelines'] },
  { id: 'bi', title: 'Power BI', icon: BarChart3, color: 'text-yellow-500', tools: ['DAX', 'Power Query', 'Dashboards'] },
  { id: 'cloud', title: 'Cloud', icon: Cloud, color: 'text-blue-400', tools: ['AWS', 'GCP', 'Deployment'] },
];

export default function AIStack() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="ai-stack" className="relative py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            AI OS <span className="text-white/30">Dashboard</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-lg max-w-2xl"
          >
            System capabilities and active modules. Hover to inspect underlying technologies.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {aiModules.map((mod, index) => {
            const Icon = mod.icon;
            const isHovered = hoveredId === mod.id;
            
            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05, ease: "easeOut" }}
                onMouseEnter={() => setHoveredId(mod.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative group h-40 rounded-2xl glass-panel p-6 overflow-hidden flex flex-col justify-between cursor-crosshair transition-colors duration-500 hover:bg-white/5 hover:border-white/20"
              >
                {/* Background glow effect on hover */}
                <div 
                  className={cn(
                    "absolute -inset-4 bg-gradient-to-br from-transparent to-transparent opacity-0 transition-opacity duration-500 blur-xl",
                    isHovered && "opacity-10"
                  )} 
                />

                <div className="flex justify-between items-start relative z-10">
                  <Icon className={cn("w-6 h-6 transition-colors duration-300", isHovered ? mod.color : "text-white/40")} />
                  <span className="text-xs font-mono text-white/20">MOD_{index + 1}</span>
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-white font-medium text-lg mb-1">{mod.title}</h3>
                  
                  <div className="h-4 relative overflow-hidden">
                    <motion.div
                      initial={{ y: 0 }}
                      animate={{ y: isHovered ? -20 : 0 }}
                      className="absolute inset-x-0"
                    >
                      <div className="h-4 text-xs text-white/30 truncate">Active</div>
                      <div className="h-4 text-xs text-white/60 truncate">
                        {mod.tools.join(" • ")}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
