import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="py-12 bg-card-bg border-t border-border-color">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-mint to-blue flex items-center justify-center text-white font-bold text-sm">
            A
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            Anjana Deshan <span className="text-teal">E.</span>
          </span>
        </div>
        
        <p className="text-sm text-text-secondary">
          © {new Date().getFullYear()} Anjana Deshan Edirisinghe. All rights reserved.
        </p>
        
        <div className="flex items-center gap-6">
          <a href="https://www.linkedin.com/in/anjana-edirisinghe-299373293/" target="_blank" className="text-sm text-text-secondary hover:text-teal transition-colors">LinkedIn</a>
          <a href="https://www.fiverr.com/sellers/csk1967/" target="_blank" className="text-sm text-text-secondary hover:text-teal transition-colors">Fiverr</a>
          <a href="#" className="text-sm text-text-secondary hover:text-teal transition-colors">Behance</a>
        </div>
      </div>
    </footer>
  );
}
