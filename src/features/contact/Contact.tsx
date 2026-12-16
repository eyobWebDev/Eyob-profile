
import { motion } from "motion/react";
import {
  ArrowUpRight,
  GitBranch,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

import ContactForm from "./ContactForm";

const socialLinks = [
  {
    label: "GitHub",
    username: "@eyobWebDev",
    href: "https://github.com/eyobWebDev",
    icon: GitBranch,
  },
  {
    label: "Email",
    username: "Let's start a conversation",
    href: "mailto:YOUR_EMAIL@example.com",
    icon: Mail,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-28 sm:py-36"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-64 bottom-0 -z-10 h-150 w-150 rounded-full bg-primary/5 blur-[150px]" />

      <div className="section-container">
        {/* Heading */}
        <div className="mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-primary" />

            <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
              05 / GET IN TOUCH
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-[clamp(3.5rem,9vw,8rem)] font-bold leading-[0.85] tracking-[-0.075em]"
          >
            LET'S BUILD
            <br />

            <span
              className="text-transparent"
              style={{
                WebkitTextStroke: "1px rgba(244,247,245,0.5)",
              }}
            >
              SOMETHING
            </span>

            <span className="text-[#C6FF48]">.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-7 max-w-lg text-sm leading-[1.9] text-muted sm:text-base"
          >
            Have an idea, need a developer, or want to
            collaborate on something interesting? Let's turn
            that idea into something real.
          </motion.p>
        </div>

        {/* Main contact layout */}
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            {/* Availability */}
            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-primary/20 bg-primary/6 px-4 py-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>

              <span className="font-mono text-[10px] tracking-wider text-primary">
                OPEN TO NEW OPPORTUNITIES
              </span>
            </div>

            <h3 className="mt-9 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Let's talk about what you're building.
            </h3>

            <p className="mt-4 max-w-md text-sm leading-[1.9] text-muted">
              I'm interested in freelance projects, meaningful
              collaborations, and opportunities to build
              useful software with great people.
            </p>

            {/* Social links */}
            <div className="mt-9 space-y-3">
              <span className="font-mono text-[10px] tracking-[0.18em] text-subtle">
                FIND ME ONLINE
              </span>

              {socialLinks.map(({ label, username, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "GitHub" ? "_blank" : undefined}
                  rel={label === "GitHub" ? "noreferrer" : undefined}
                  className="group flex items-center justify-between border-b border-white/8 py-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-white/2.5 text-muted transition-all group-hover:border-primary/30 group-hover:text-primary">
                      <Icon size={18} />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {label}
                      </p>

                      <p className="mt-1 text-xs text-muted">
                        {username}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-subtle transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </a>
              ))}
            </div>

            {/* Location */}
            <div className="mt-9 flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-primary" />

                <div>
                  <p className="text-xs font-medium text-foreground">
                    Based in Ethiopia
                  </p>
                  <p className="mt-1 text-[10px] text-muted">
                    Working remotely worldwide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock size={16} className="text-primary" />

                <div>
                  <p className="text-xs font-medium text-foreground">
                    Flexible communication
                  </p>
                  <p className="mt-1 text-[10px] text-muted">
                    Across time zones
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <ContactForm />
        </div>

        {/* Closing statement */}
        <div className="mt-24 border-t border-white/8 pt-7 sm:mt-32">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <p className="font-display text-lg font-medium tracking-tight text-foreground sm:text-xl">
              Have an idea? <span className="text-primary">Let's make it happen.</span>
            </p>

            <span className="font-mono text-[9px] tracking-[0.15em] text-subtle">
              05 — END OF PAGE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
