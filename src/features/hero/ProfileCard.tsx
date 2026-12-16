
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Download,
} from "lucide-react";

// TODO: add correct links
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

export default function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="group relative overflow-hidden rounded-3xl border border-white/9 bg-[#111411] p-3"
    >
      {/* Portrait */}
      <div className="relative overflow-hidden rounded-[17px] bg-[#202720]">
        <img
          src="/images/profile.webp"
          alt="Eyob — Full-stack developer"
          className="h-82.5 w-full object-cover object-center grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 sm:h-97.5"
        />

        {/* Image overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/10" />

        {/* Social icons */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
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

        {/* Availability */}
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-2 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span className="text-[10px] font-medium tracking-wide text-white">
            OPEN TO PROJECTS
          </span>
        </div>

        {/* Portrait introduction */}
        <div className="absolute bottom-5 left-5 right-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
            THE DEVELOPER
          </span>

          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
            Hey, I'm Eyob.
          </h2>

          <p className="mt-2 max-w-65 text-xs leading-relaxed text-white/65">
            I turn ideas into functional, scalable and
            meaningful digital experiences.
          </p>
        </div>
      </div>

      {/* Card footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-4">
        <a
          href="#contact"
          className="group/button flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-background transition-all hover:bg-primary-hover"
        >
          Let's work together
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
          />
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-xs text-muted transition-colors hover:text-primary"
        >
          <Download size={14} />
          Resume
        </a>
      </div>
    </motion.div>
  );
}
