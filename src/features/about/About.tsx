
import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";

import AboutIntro from "./AboutIntro";
import EngineeringPrinciples from "./EngineeringPrinciples";

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden py-28 sm:py-36"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -right-64 top-20 -z-10 h-150 w-150 rounded-full bg-primary/4.5 blur-[150px]" />

      <div className="section-container">
        {/* Editorial heading */}
        <div className="mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-primary" />

            <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
              04 / THE PERSON BEHIND THE PRODUCTS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-[clamp(3.5rem,9vw,8rem)] font-bold leading-[0.85] tracking-[-0.075em]"
          >
            BEHIND THE
            <br />

            <span
              className="text-transparent"
              style={{
                WebkitTextStroke: "1px rgba(244,247,245,0.45)",
              }}
            >
              CODE
            </span>

            <span className="text-[#C6FF48]">.</span>
          </motion.h2>

          <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <p className="max-w-md text-sm leading-[1.9] text-muted sm:text-base">
              A little about the person, the mindset, and the
              curiosity behind the things I build.
            </p>

            <span className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-subtle">
              <ArrowDownRight size={15} className="text-primary" />
              GET TO KNOW ME
            </span>
          </div>
        </div>

        {/* Personal introduction */}
        <AboutIntro />

        {/* Engineering principles */}
        <EngineeringPrinciples />

        {/* Closing statement */}
        <div className="mt-20 border-t border-white/8 pt-7 sm:mt-28">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              Always curious. Always <span className="text-[#C6FF48]">building.</span>
            </p>

            <span className="font-mono text-[9px] tracking-[0.15em] text-subtle">
              04 — ABOUT ME
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
