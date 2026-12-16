import { motion } from "motion/react";
import type { TechCategory as TechCategoryType } from "../../data/tech.data";

interface Props {
  category: TechCategoryType;
  index: number;
}

export default function TechCategory({ category, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      className="glass-panel group relative overflow-hidden rounded-2xl p-6 md:p-7"
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-7 flex items-center justify-between">
          <span className="font-mono text-sm text-primary">
            / {category.number}
          </span>

          <span className="h-px w-12 bg-white/10 transition-all duration-300 group-hover:w-20 group-hover:bg-primary/60" />
        </div>

        <h3 className="mb-2 font-display text-xl font-semibold text-foreground">
          {category.title}
        </h3>

        <p className="mb-6 text-sm leading-relaxed text-muted">
          {category.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {category.technologies.map((technology, techIndex) => (
            <motion.span
              key={technology}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.25,
                delay: index * 0.08 + techIndex * 0.025,
              }}
              whileHover={{ y: -3 }}
              className="cursor-default rounded-lg border border-white/8 bg-white/3 px-3 py-2 text-xs font-medium text-muted transition-colors duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-primary sm:text-sm"
            >
              {technology}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}