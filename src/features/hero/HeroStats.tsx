
import { motion } from "motion/react";

const stats = [
  {
    value: "03",
    label: "Featured projects",
    description: "Products I've built",
  },
  {
    value: "FULL",
    label: "Stack development",
    description: "Frontend to backend",
  },
  {
    value: "REAL",
    label: "Product thinking",
    description: "Solving practical problems",
  },
];

export default function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="grid grid-cols-3 border-t border-white/9 pt-7"
    >
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`flex flex-col gap-1 ${
            index !== 0 ? "border-l border-white/9 pl-4 sm:pl-8" : ""
          }`}
        >
          <span className="font-display text-2xl font-bold tracking-tight text-[#C6FF48] sm:text-3xl">
            {stat.value}
          </span>

          <span className="text-[10px] font-semibold text-foreground sm:text-xs">
            {stat.label}
          </span>

          <span className="hidden text-[15px] text-muted sm:block">
            {stat.description}
          </span>
        </div>
      ))}
    </motion.div>
  );
}
