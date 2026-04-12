import { motion } from "motion/react";
import { Lightbulb, PenTool, Box, Activity, Image, Printer, ArrowRight } from "lucide-react";

const steps = [
  { icon: Lightbulb, title: "Idea", desc: "Conceptualizing the product based on requirements.", color: "text-mint", bg: "bg-mint/10" },
  { icon: PenTool, title: "Sketch", desc: "Initial hand-drawn sketches and layouts.", color: "text-teal", bg: "bg-teal/10" },
  { icon: Box, title: "CAD", desc: "Detailed 3D modeling in SolidWorks.", color: "text-blue", bg: "bg-blue/10" },
  { icon: Activity, title: "Simulation", desc: "Motion analysis and structural optimization.", color: "text-teal", bg: "bg-teal/10" },
  { icon: Image, title: "Render", desc: "High-quality photorealistic visuals.", color: "text-mint", bg: "bg-mint/10" },
  { icon: Printer, title: "Prototype", desc: "3D printing for physical verification.", color: "text-blue", bg: "bg-blue/10" },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 bg-card-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-teal font-bold uppercase tracking-widest text-sm mb-3"
          >
            Workflow
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold"
          >
            My Design Thinking Process
          </motion.h2>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal/20 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className={`w-20 h-20 rounded-3xl ${step.bg} flex items-center justify-center ${step.color} mb-6 shadow-lg shadow-black/5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 relative`}>
                  <step.icon size={32} />
                  {i < steps.length - 1 && (
                    <div className="absolute -right-4 top-1/2 -translate-y-1/2 text-teal/30 hidden lg:block">
                      <ArrowRight size={16} />
                    </div>
                  )}
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{step.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed max-w-[150px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
