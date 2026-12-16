
import { motion } from "motion/react";
import {
  ArrowUpRight,
  GitGraph,
  ExternalLink,
  Check,
} from "lucide-react";

import ProjectVisual from "./ProjectVisual";
import type { Project } from "../../data/project.data";

interface ProjectCardProps {
  project: Project;
  reverse?: boolean;
}

export default function ProjectCard({
  project,
  reverse = false,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
    >
      {/* Visual */}
      <div className={reverse ? "lg:order-2" : "lg:order-1"}>
        <ProjectVisual project={project} />
      </div>

      {/* Details */}
      <div className={reverse ? "lg:order-1" : "lg:order-2"}>
        {/* Category and number */}
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.17em] text-primary">
            {project.category}
          </span>

          <span className="h-1 w-1 rounded-full bg-subtle" />

          <span
            className={`font-mono text-[10px] ${
              project.status === "Live"
                ? "text-primary"
                : "text-[#C6FF48]"
            }`}
          >
            {project.status === "Live" ? "LIVE PROJECT" : "IN DEVELOPMENT"}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-4xl font-bold tracking-[-0.06em] text-foreground transition-colors group-hover:text-[#C6FF48] sm:text-5xl xl:text-6xl">
          {project.name}
          <span className="text-primary">.</span>
        </h3>

        <h4 className="mt-4 max-w-md font-display text-lg font-medium text-foreground/80 sm:text-xl">
          {project.tagline}
        </h4>

        <p className="mt-4 max-w-xl text-sm leading-[1.9] text-muted">
          {project.description}
        </p>

        {/* Features */}
        <div className="mt-7 grid gap-x-5 gap-y-3 sm:grid-cols-2">
          {project.features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-2.5 text-xs text-foreground/75"
            >
              <Check
                size={14}
                className="mt-0.5 shrink-0 text-primary"
              />
              {feature}
            </div>
          ))}
        </div>

        {/* Technologies */}
        <div className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/9 bg-white/2.5 px-3 py-1.5 font-mono text-[10px] text-muted transition-colors hover:border-primary/30 hover:text-primary"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group/link flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-semibold text-background transition-all hover:bg-primary-hover"
            >
              Live preview
              <ExternalLink
                size={14}
                className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          )}

          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <GitGraph size={15} />
              Source code
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
