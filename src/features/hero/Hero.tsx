
import { motion } from "motion/react";
import ProfileCard from "./ProfileCard";
import HeroTypography from "./HeroTypography";
import HeroStats from "./HeroStats";
import OrbitalGraphic from "./OrbitalGraphic";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden pb-16 pt-32 sm:pt-36"
    >
      {/* Background grid */}
      <div className="subtle-grid pointer-events-none absolute inset-0 -z-20 opacity-50" />

      {/* Ambient lighting */}
      <div className="ambient-glow pointer-events-none absolute -right-40 top-10 -z-10 h-162.5 w-162.5" />

      <div className="section-container w-full">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Profile */}
          <div className="order-2 lg:order-1">
            <ProfileCard />
          </div>

          {/* Introduction */}
          <div className="relative order-1 lg:order-2">
            <OrbitalGraphic />
            <HeroTypography />
          </div>
        </div>

        {/* Bottom statistics */}
        <div className="mt-16 border-t border-white/[0.07] pt-8 lg:mt-20">
          <HeroStats />
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 flex items-center justify-between"
        >
          <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-subtle">
            INDEPENDENTLY BUILT / THOUGHTFULLY ENGINEERED
          </span>

          <span className="font-mono text-[12px] text-subtle">
            01 — INTRODUCTION
          </span>
        </motion.div>
      </div>
    </section>
  );
}
