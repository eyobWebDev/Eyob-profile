
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/project.data";

interface ProjectVisualProps {
  project: Project;
}

export default function ProjectVisual({
  project,
}: ProjectVisualProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/9 bg-[#111511] p-2 sm:rounded-3xl sm:p-3">
      {/* Screenshot background */}
      <div className="relative aspect-16/11 overflow-hidden rounded-xl bg-[#1A211B] sm:rounded-2xl">
        {/* Ambient glow */}
        <div
          className="absolute inset-0 opacity-20 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${project.accent}, transparent 70%)`,
          }}
        />

        {/* Project image */}
        <img
          src={project.image}
          alt={`${project.name} application screenshot`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
          className="relative z-10 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        {/* Fallback content if screenshot is missing */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span
            className="font-display text-4xl font-bold tracking-tight"
            style={{ color: project.accent }}
          >
            {project.name}
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
            PROJECT PREVIEW
          </span>
        </div>

        {/* Project number */}
        <div className="absolute left-4 top-4 z-20 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-[10px] text-white backdrop-blur-md">
          PROJECT / {project.number}
        </div>

        {/* View icon */}
        <div className="absolute bottom-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={19} />
        </div>
      </div>
    </div>
  );
}
