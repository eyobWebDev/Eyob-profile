import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import TechCategory from "./TechCategory";
import { techCategories } from "../../data/tech.data";

export default function TechStack() {
  return (
    <section id="tech-stack" className="section-container relative py-28 md:py-36">
      <div className="ambient-glow pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />

      <div className="relative">
        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div>
            <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-primary" />

            <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
              03 / MY TOOLKIT
            </span>
          </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-foreground md:text-7xl"
            >
              THE TOOLS
              <br />
              <span className="text-primary">BEHIND THE CODE.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-sm"
          >
            <p className="text-sm leading-7 text-muted md:text-base">
              A collection of technologies and tools I use to turn ideas into
              functional, reliable, and scalable applications.
            </p>

            <div className="mt-5 flex items-center gap-2 font-mono text-xs text-primary">
              EXPLORE MY STACK
              <ArrowDownRight size={16} />
            </div>
          </motion.div>
        </div>

        {/* Technology categories */}
        <div className="grid gap-4 md:grid-cols-2">
          {techCategories.map((category, index) => (
            <TechCategory
              key={category.number}
              category={category}
              index={index}
            />
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex flex-col gap-3 border-t border-white/8 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-xs text-subtle">
            Always learning. Always building.
          </p>

          <span className="font-mono text-xs tracking-wider text-primary">
            LEARNING NEVER STOPS ↗
          </span>
        </motion.div>
      </div>
    </section>
  );
}