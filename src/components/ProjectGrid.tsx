import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { PROJECTS, Project } from "@/src/constants";
import { Search, Filter, ArrowUpRight } from "lucide-react";
import ProjectModal from "./ProjectModal";

const categories = ["All", "Mechanical", "Product", "Assemblies", "Rendering", "3D Printing"];

export default function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  const handleNext = () => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex(p => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex(p => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[prevIndex]);
  };

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-teal font-bold uppercase tracking-widest text-sm mb-3"
            >
              Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold"
            >
              Featured Engineering <br /> Projects
            </motion.h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-teal text-white shadow-lg shadow-teal/20"
                    : "bg-card-bg text-text-secondary border border-border-color hover:bg-teal/5 hover:text-teal dark:hover:bg-gray-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project)}
                className="group relative cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl shadow-black/5 border border-border-color bg-black">
                  {project.thumbnail.endsWith('.mp4') ? (
                    <video 
                      src={project.thumbnail} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline 
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Hover Overlay Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div className="text-white">
                        <p className="text-xs font-bold uppercase tracking-widest text-teal mb-1">{project.category}</p>
                        <h3 className="text-xl font-bold">{project.title}</h3>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-teal shadow-xl">
                        <ArrowUpRight size={24} />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Static Content (Visible on mobile or when not hovered) */}
                <div className="mt-6 px-2">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded bg-mint/10 text-teal text-[10px] font-bold uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-text-secondary text-[10px] font-medium">• {project.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold group-hover:text-teal transition-colors">{project.title}</h3>
                  <p className="text-sm text-text-secondary mt-1 line-clamp-2">{project.shortDescription}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
}
