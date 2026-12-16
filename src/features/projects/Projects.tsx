
import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";

import ProjectCard from "./ProjectCard";
import { projects } from "../../data/project.data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden py-28 sm:py-36"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-72 top-40 h-137.5 w-137.5 rounded-full bg-primary/4 blur-[150px]" />

      <div className="section-container relative">
        {/* Section heading */}
        <div className="mb-20 flex flex-col justify-between gap-8 lg:mb-28 lg:flex-row lg:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-primary" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
                02 / SELECTED WORK
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.07em] sm:text-7xl lg:text-8xl"
            >
              SELECTED
              <br />
              <span className="text-transparent"
                style={{WebkitTextStroke: "1px rgba(244,247,245,0.5)",}}>
                    WORK<span className="text-[#C6FF48]">.</span>
                </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-sm lg:pb-2"
          >
            <p className="text-sm leading-[1.9] text-muted sm:text-base">
              A collection of products and experiments built
              with curiosity, thoughtful engineering, and a
              focus on solving real-world problems.
            </p>

            <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-primary">
              <ArrowDownRight size={15} />
              Scroll to explore
            </div>
          </motion.div>
        </div>

        {/* Project list */}
        <div className="space-y-24 sm:space-y-32 lg:space-y-40">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="mt-24 flex items-center justify-between border-t border-white/8 pt-6">
          <span className="font-mono text-[9px] tracking-[0.15em] text-subtle">
            END OF SELECTED WORK
          </span>

          <span className="font-mono text-[9px] text-subtle">
            02 — 04
          </span>
        </div>
      </div>
    </section>
  );
}
