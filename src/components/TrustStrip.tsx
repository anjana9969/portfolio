import { motion } from "motion/react";
import { CheckCircle2, Star, Award, Package } from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
  { label: "Projects Delivered", value: 120, suffix: "+", icon: Package },
  { label: "Fiverr Rating", value: 4.9, suffix: "/5", icon: Star },
  { label: "Client Satisfaction", value: 100, suffix: "%", icon: CheckCircle2 },
  { label: "3D Design Experience", value: 4, suffix: "+", icon: Award },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="font-display font-bold text-3xl md:text-4xl text-text-primary">
      {count % 1 === 0 ? count : count.toFixed(1)}{suffix}
    </span>
  );
}

export default function TrustStrip() {
  return (
    <div className="py-12 bg-card-bg border-y border-border-color">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-mint/10 flex items-center justify-center text-teal mb-4">
                <stat.icon size={24} />
              </div>
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="text-sm font-medium text-text-secondary mt-1 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
