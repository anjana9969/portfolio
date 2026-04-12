import { motion } from "motion/react";
import { Award, BookOpen, Briefcase, CheckCircle2, GraduationCap, FileCheck } from "lucide-react";
import { INTERNSHIPS } from "@/src/constants";

export default function AboutSection() {
  const stats = [
    { label: "Projects Completed", value: "120+", icon: CheckCircle2 },
    { label: "3D Design Experience", value: "4+", icon: Briefcase },
    { label: "Fiverr Rating", value: "4.9/5", icon: Award },
  ];

  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden border-8 border-card-bg shadow-2xl">
              <img 
                src="/profile.png" 
                alt="Anjana Deshan Edirisinghe" 
                className="w-full h-auto object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-teal/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-blue/10 rounded-full blur-3xl -z-10" />
            
            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-6 md:right-10 glass p-6 rounded-3xl shadow-xl z-20 border border-white/20"
            >
              <p className="text-teal font-bold text-3xl mb-1">120+</p>
              <p className="text-xs text-text-secondary font-bold uppercase tracking-widest">Successful Projects</p>
            </motion.div>
          </motion.div>

          {/* Text Column */}
          <div className="space-y-8">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-teal font-bold uppercase tracking-widest text-sm mb-3"
              >
                About Me
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold mb-6"
              >
                Creative Vision <br /> Meets Technical Excellence
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-text-secondary leading-relaxed"
              >
                I specialize in transforming complex ideas into practical, high-quality products using professional 3D design tools. 
                My focus is on creating visually stunning and functional designs that are ready for the real world.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-lg text-text-secondary leading-relaxed"
              >
                With over 4+ years of experience in 3D modeling, I have completed 120+ projects for international clients, 
                including product design, mechanical components, assemblies, and concept development.
              </motion.p>
            </div>

            {/* Education, Certificates, Internships */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-teal/10 flex items-center justify-center text-teal shrink-0">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary">Education</h4>
                  <p className="text-sm text-text-secondary">BSc (Hons) Manufacturing & Industrial Engineering</p>
                  <p className="text-xs text-text-secondary mt-1">University of Peradeniya, Sri Lanka | 2nd Class Honours</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue/10 flex items-center justify-center text-blue shrink-0">
                  <FileCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary">Certifications</h4>
                  <p className="text-sm text-text-secondary">Certified SolidWorks Professional (CSWP), Industrial Design Specialization</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-mint/10 flex items-center justify-center text-teal shrink-0">
                  <Briefcase size={24} />
                </div>
                <div className="space-y-3">
                  <h4 className="font-bold text-text-primary">Internships</h4>
                  {INTERNSHIPS.map((intern, idx) => (
                    <div key={idx} className="text-sm">
                      <p className="font-semibold text-text-primary">{intern.company}</p>
                      <p className="text-teal text-xs font-bold">{intern.duration}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="text-center"
                >
                  <p className="text-2xl md:text-3xl font-bold text-text-primary mb-1">{stat.value}</p>
                  <p className="text-[10px] md:text-xs text-text-secondary font-bold uppercase tracking-widest">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
