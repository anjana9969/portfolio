import { motion } from "motion/react";
import { TESTIMONIALS } from "@/src/constants";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-24 bg-card-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-teal font-bold uppercase tracking-widest text-sm mb-3"
          >
            Social Proof
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold"
          >
            What My Clients Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2.5rem] glass border border-black/5 shadow-xl shadow-black/5 relative group flex flex-col h-full"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-2xl bg-teal flex items-center justify-center text-white shadow-lg shadow-teal/20 group-hover:scale-110 transition-transform">
                <Quote size={20} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-teal text-teal" />
                ))}
              </div>
              
              <p className="text-text-secondary leading-relaxed mb-8 italic flex-grow">"{t.text}"</p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-mint to-blue flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {t.avatar ? (
                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    t.name[0].toUpperCase()
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-text-primary">{t.name}</h4>
                  <p className="text-xs text-text-secondary uppercase tracking-widest font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-teal to-blue text-white text-center shadow-2xl shadow-teal/20"
        >
          <h3 className="text-2xl font-bold mb-2">4.9/5 Rating on Fiverr</h3>
          <p className="text-white/80 mb-6">120+ Projects Completed with Excellence</p>
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} className="fill-white text-white" />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
