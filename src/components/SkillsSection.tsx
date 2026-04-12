import { motion } from "motion/react";
import { SKILLS } from "@/src/constants";
import * as Icons from "lucide-react";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-teal font-bold uppercase tracking-widest text-sm mb-3"
            >
              Expertise
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Technical Mastery in <br />
              Mechanical Design
            </motion.h2>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              With over 120+ projects completed on Fiverr, I've mastered the tools 
              and methodologies required to bring complex mechanical ideas to life. 
              My focus is always on precision, manufacturability, and aesthetic excellence.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="px-6 py-4 rounded-2xl glass flex items-center gap-3 shadow-xl shadow-black/5">
                <div className="w-10 h-10 rounded-xl bg-mint/10 flex items-center justify-center text-teal">
                  <Icons.Award size={24} />
                </div>
                <div>
                  <p className="text-xs text-text-secondary font-bold uppercase tracking-widest">3D Design Exp.</p>
                  <p className="text-lg font-bold">4+ Years</p>
                </div>
              </div>
              <div className="px-6 py-4 rounded-2xl glass flex items-center gap-3 shadow-xl shadow-black/5">
                <div className="w-10 h-10 rounded-xl bg-blue/10 flex items-center justify-center text-blue">
                  <Icons.CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-xs text-text-secondary font-bold uppercase tracking-widest">Projects</p>
                  <p className="text-lg font-bold">120+ Completed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {SKILLS.map((skill, i) => {
              const Icon = (Icons as any)[skill.icon] || Icons.Box;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-3xl bg-card-bg border border-border-color shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-teal/5 transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-teal/5 dark:bg-teal/10 flex items-center justify-center text-teal mb-4 group-hover:bg-teal group-hover:text-white transition-colors duration-300 border border-teal/10">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2">{skill.name}</h3>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-teal to-blue rounded-full"
                    />
                  </div>
                  <p className="text-right text-[10px] font-bold text-text-secondary mt-1 uppercase tracking-widest">{skill.level}%</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
