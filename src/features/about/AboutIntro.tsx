
import { motion } from "motion/react";
import {
  ArrowUpRight,

} from "lucide-react";

const socialLinks = [
  {
    iconUrl: "/images/socials/github-icon.png",
    href: "https://github.com/eyobWebDev",
    label: "GitHub",
  },
  {
    iconUrl: "/images/socials/linkedin-icon.png",
    href: "https://www.linkedin.com/",
    label: "LinkedIn",
  },
  {
    iconUrl: "/images/socials/x-icon.png",
    href: "https://x.com/Eyob357",
    label: "X",
  },
];

export default function AboutIntro() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] lg:gap-14"
    >
      {/* Portrait */}
      <div className="group relative mx-auto w-full max-w-92.5">
        <div className="absolute -inset-3 rounded-panel border border-primary/10 transition-transform duration-500 group-hover:rotate-2" />

        <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#141914]">
          <img
            src="/images/profile.webp"
            alt="Eyob, full-stack developer"
            loading="lazy"
            className="aspect-4/5 w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 right-5">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#C6FF48]">
              THE PERSON BEHIND THE CODE
            </span>

            <h3 className="mt-2 font-display text-3xl font-semibold text-white">
              Eyob Tilahun.
            </h3>

            <p className="mt-1 text-xs text-white/60">
              Full-stack developer
            </p>
          </div>

          <div className="absolute right-4 top-4 flex flex-col gap-2">
            {socialLinks.map(({ iconUrl, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/80 backdrop-blur-md transition-all hover:border-primary hover:bg-primary"
            >
              <img
                src={iconUrl}
                alt={label}
                className="h-5 w-5 object-contain"
              />
            </a>
          ))}
          </div>
        </div>

        {/* Decorative corner label */}
        <div className="absolute -bottom-4 -right-3 rounded-xl border border-primary/20 bg-[#101510] px-4 py-2 shadow-xl">
          <span className="font-mono text-[10px] tracking-wider text-primary">
            BUILDING WITH PURPOSE ↗
          </span>
        </div>
      </div>

      {/* Introduction */}
      <div className="pt-5 md:pt-0">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-primary" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
            A LITTLE ABOUT ME
          </span>
        </div>

        <h3 className="font-display text-3xl font-semibold leading-tight tracking-tighter text-foreground sm:text-4xl lg:text-5xl">
          I enjoy building things that work beautifully{" "}
          <span className="text-[#C6FF48]">under the hood.</span>
        </h3>

        <div className="mt-7 space-y-5 text-sm leading-loose text-muted sm:text-base">
          <p>
            I'm Eyob, a full-stack developer who enjoys turning
            ideas into real, functional digital products. My
            interest goes beyond making interfaces look good.
            I want to understand how the entire system works.
          </p>

          <p>
            I work across the frontend and backend, building
            responsive interfaces, designing APIs, managing
            databases, and implementing the logic that brings
            applications to life.
          </p>

          <p>
            Whether I'm developing a collaborative platform,
            a real estate application, or a real-time messaging
            system, I enjoy the process of breaking down complex
            problems and building practical solutions.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-[#C6FF48]"
          >
            Explore what I've built
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
