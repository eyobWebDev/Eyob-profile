
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function HeroTypography() {
  return (
    <div className="relative z-10 flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25 }}
      >
        <div className="mb-7 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_#10B981]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-xs">
            FULL-STACK DEVELOPER / ETHIOPIA
          </span>
        </div>

        <h1 className="font-display text-[clamp(3.8rem,9vw,7.8rem)] font-bold leading-[0.83] tracking-[-0.075em]">
          <span className="block text-foreground">DESIGN</span>

          <span
            className="block text-transparent"
            style={{
              WebkitTextStroke: "1px rgba(244,247,245,0.5)",
            }}
          >
            CODE &
          </span>

          <span className="block text-[#C6FF48]">CREATE.</span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-8 max-w-lg"
      >
        <p className="text-sm leading-[1.9] text-muted sm:text-base">
          I build{" "}
          <span className="text-foreground">modern web applications</span>
          {" "}that combine thoughtful design, reliable backend
          architecture and seamless user experiences.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition-all hover:-translate-y-1 hover:bg-primary-hover"
          >
            Explore my work
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:text-primary"
          >
            Get in touch
          </a>
        </div>
      </motion.div>

      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-12 hidden w-fit items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-subtle transition-colors hover:text-primary lg:flex"
      >
        <ArrowDown size={14} />
        Scroll to explore
      </motion.a>
    </div>
  );
}
