import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Clock, Wrench, Layers, ChevronLeft, ChevronRight } from "lucide-react";
import { Project } from "@/src/constants";
import { useEffect } from "react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function ProjectModal({ project, onClose, onNext, onPrev }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/40 backdrop-blur-xl"
          onClick={onClose}
        />
        
        {/* Modal Content */}
        <motion.div
          layoutId={`project-${project.id}`}
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="relative w-full max-w-6xl h-full max-h-[90vh] bg-background rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full glass flex items-center justify-center text-text-primary hover:bg-white transition-all shadow-lg"
          >
            <X size={20} />
          </button>

          {/* Navigation Buttons */}
          <div className="absolute bottom-6 right-6 z-50 flex gap-2">
            <button 
              onClick={onPrev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-text-primary hover:bg-white transition-all shadow-lg"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={onNext}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-text-primary hover:bg-white transition-all shadow-lg"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Left: Hero Image & Info */}
          <div className="w-full md:w-2/5 h-64 md:h-full relative overflow-hidden bg-black">
            {project.thumbnail.endsWith('.mp4') ? (
              <video 
                src={project.thumbnail} 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <img 
                src={project.thumbnail} 
                alt={project.title} 
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 right-10 text-white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="px-3 py-1 rounded-full bg-teal text-xs font-bold uppercase tracking-wider mb-3 inline-block">
                  {project.category}
                </span>
                <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
                <p className="text-white/80 text-sm leading-relaxed">{project.shortDescription}</p>
              </motion.div>
            </div>
          </div>

          {/* Right: Detailed Journey */}
          <div className="w-full md:w-3/5 h-full overflow-y-auto p-8 md:p-12 space-y-12">
            {/* Quick Info Panel */}
            <div className="grid grid-cols-2 gap-6 p-6 rounded-3xl bg-card-bg border border-border-color">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-text-secondary uppercase font-bold tracking-widest">Duration</p>
                  <p className="text-sm font-bold">{project.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue/10 flex items-center justify-center text-blue">
                  <Layers size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-text-secondary uppercase font-bold tracking-widest">Tools Used</p>
                  <p className="text-sm font-bold">{project.tools.join(", ")}</p>
                </div>
              </div>
            </div>

            {/* Design Journey Steps */}
            <div className="space-y-16 relative">
              {/* Vertical Line */}
              <div className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-teal/40 via-blue/40 to-transparent hidden sm:block" />

              {project.steps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative sm:pl-16"
                >
                  {/* Step Number Circle */}
                  <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-card-bg border-2 border-teal flex items-center justify-center text-teal font-bold z-10 hidden sm:flex">
                    {i + 1}
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="text-xl font-bold">{step.title}</h3>
                      <span className="text-xs font-medium text-text-secondary px-2 py-1 rounded bg-gray-100 dark:bg-gray-800">Step {i + 1}</span>
                    </div>
                    <p className="text-text-secondary text-sm leading-relaxed">{step.description}</p>
                    <div className="rounded-2xl overflow-hidden border border-border-color shadow-sm bg-black/5">
                      {step.image.endsWith('.mp4') ? (
                        <video 
                          src={step.image} 
                          autoPlay 
                          loop 
                          muted 
                          playsInline 
                          className="w-full h-auto object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <img 
                          src={step.image} 
                          alt={step.title} 
                          className="w-full h-auto object-cover object-center hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA in Modal */}
            <div className="pt-8 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="font-bold text-lg">Like this project?</h4>
                <p className="text-sm text-text-secondary">Let's discuss how I can help with your idea.</p>
              </div>
              <a 
                href="#contact"
                onClick={onClose}
                className="px-8 py-3 rounded-2xl bg-teal text-white font-bold flex items-center gap-2 hover:bg-teal/90 transition-all"
              >
                Start a Conversation <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
