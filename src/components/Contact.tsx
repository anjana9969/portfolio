import { motion } from "motion/react";
import { Mail, MessageSquare, ExternalLink, Send, Phone } from "lucide-react";
import React, { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-teal font-bold uppercase tracking-widest text-sm mb-3"
            >
              Get in Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Let's Build Your <br /> Next Innovation
            </motion.h2>
            <p className="text-lg text-text-secondary mb-10 leading-relaxed">
              Whether you have a fully defined project or just a rough sketch, 
              I can help you navigate the journey from concept to manufacturing.
            </p>

            <div className="space-y-6">
              <a 
                href="mailto:anjana1edirisinghe2@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center text-teal group-hover:bg-teal group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-text-secondary font-bold uppercase tracking-widest">Email Me</p>
                  <p className="font-bold">anjana1edirisinghe2@gmail.com</p>
                </div>
              </a>
              <a 
                href="https://www.fiverr.com/sellers/csk1967/" 
                target="_blank"
                className="flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white dark:hover:bg-gray-800 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-mint/10 flex items-center justify-center text-mint group-hover:bg-mint group-hover:text-white transition-colors">
                  <ExternalLink size={24} />
                </div>
                <div>
                  <p className="text-xs text-text-secondary font-bold uppercase tracking-widest">Fiverr Profile</p>
                  <p className="font-bold">fiverr.com/sellers/csk1967</p>
                </div>
              </a>
              <a 
                href="https://wa.me/94776883015"
                target="_blank"
                className="flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white dark:hover:bg-gray-800 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center text-blue group-hover:bg-blue group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-text-secondary font-bold uppercase tracking-widest">WhatsApp</p>
                  <p className="font-bold">+94 77 688 3015</p>
                </div>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-[2.5rem] glass shadow-2xl shadow-black/5 border border-white/40"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-2">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-6 py-4 rounded-2xl bg-card-bg border border-border-color focus:border-teal focus:ring-4 focus:ring-teal/5 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-6 py-4 rounded-2xl bg-card-bg border border-border-color focus:border-teal focus:ring-4 focus:ring-teal/5 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-2">Project Details</label>
                <textarea 
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about your idea..."
                  className="w-full px-6 py-4 rounded-2xl bg-card-bg border border-border-color focus:border-teal focus:ring-4 focus:ring-teal/5 outline-none transition-all resize-none"
                />
              </div>
              
              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl ${
                  isSuccess 
                    ? "bg-mint text-white" 
                    : "bg-teal text-white hover:bg-teal/90 shadow-teal/20"
                }`}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : isSuccess ? (
                  <>Message Sent! <Send size={20} /></>
                ) : (
                  <>Send Message <Send size={20} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
