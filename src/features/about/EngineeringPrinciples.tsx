
import { motion } from "motion/react";
import {
  Blocks,
  Database,
  Layers3,
  Workflow,
  ArrowUpRight,
} from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Think in systems",
    description:
      "I look beyond individual features and consider how the frontend, backend, database, and infrastructure work together.",
    icon: Workflow,
    tag: "SYSTEM DESIGN",
  },
  {
    number: "02",
    title: "Build with intention",
    description:
      "I value readable code, reusable components, clear responsibilities, and architecture that can evolve with the product.",
    icon: Blocks,
    tag: "CODE QUALITY",
  },
  {
    number: "03",
    title: "Understand the data",
    description:
      "I care about data modeling, relationships, database performance, and building reliable APIs around the data.",
    icon: Database,
    tag: "BACKEND THINKING",
  },
  {
    number: "04",
    title: "Never stop improving",
    description:
      "I continuously explore new technologies, revisit my decisions, and look for better ways to solve engineering problems.",
    icon: Layers3,
    tag: "CONTINUOUS LEARNING",
  },
];

export default function EngineeringPrinciples() {
  return (
    <div className="mt-24 sm:mt-32">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
            HOW I APPROACH DEVELOPMENT
          </span>

          <h3 className="mt-4 font-display text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
            The way I <span className="text-[#C6FF48]">think.</span>
          </h3>
        </div>

        <p className="max-w-xs text-sm leading-relaxed text-muted">
          Good software is more than code. It's about the
          decisions behind every feature.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {principles.map((principle, index) => {
          const Icon = principle.icon;

          return (
            <motion.article
              key={principle.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="group relative overflow-hidden rounded-2xl border border-white/8
               bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-[#141B15] sm:p-8"
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/6 blur-[60px] transition-opacity duration-500 group-hover:bg-primary/13" />

              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">
                    / {principle.number}
                  </span>

                  <Icon
                    size={22}
                    strokeWidth={1.4}
                    className="text-muted transition-colors group-hover:text-[#C6FF48]"
                  />
                </div>

                <h4 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {principle.title}
                </h4>

                <p className="mt-3 max-w-sm text-sm leading-[1.9] text-muted">
                  {principle.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-white/8 pt-4">
                  <span className="font-mono text-[9px] tracking-[0.15em] text-subtle">
                    {principle.tag}
                  </span>

                  <ArrowUpRight
                    size={15}
                    className="text-subtle transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
