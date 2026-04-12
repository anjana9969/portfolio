import { motion } from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden animated-gradient">
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-mint/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint/10 text-teal text-sm font-semibold mb-6 border border-mint/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal"></span>
            </span>
            Available for New Projects
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
            Turning Ideas into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-blue">
              Real, Manufacturable
            </span> <br />
            Products
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-lg leading-relaxed">
            Expert 3D Designer specializing in SolidWorks, high-end rendering, 
            and precision product development. Bridging the gap between concept and reality.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl bg-teal text-white font-bold flex items-center gap-2 shadow-2xl shadow-teal/20 hover:bg-teal/90 transition-all"
            >
              View Projects <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl bg-card-bg text-text-primary font-bold border border-border-color shadow-xl shadow-black/5 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Floating Card UI */}
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-black/20 border border-white/20 bg-black">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover object-center"
            >
              <source src="/pdr-video.mp4" type="video/mp4" />
              {/* Fallback image */}
              <img 
                src="/pdr-render1.jpeg" 
                alt="DIY Glue Tab Puller" 
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 glass p-4 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-teal uppercase tracking-widest mb-1">Featured Project</p>
                <h3 className="font-display font-bold text-lg">DIY Glue Tab Puller (PDR)</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-teal shadow-lg">
                <ChevronRight />
              </div>
            </div>
          </div>
          
          {/* Decorative floating elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass p-4 rounded-2xl shadow-xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-mint/20 flex items-center justify-center text-teal">
                <span className="font-bold">CAD</span>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-medium">Precision</p>
                <p className="text-sm font-bold">0.01mm Tolerance</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 glass p-4 rounded-2xl shadow-xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue/20 flex items-center justify-center text-blue">
                <span className="font-bold">3D</span>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-medium">Rendering</p>
                <p className="text-sm font-bold">Photorealistic</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
