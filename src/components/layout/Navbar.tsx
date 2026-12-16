
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed left-1/2 top-5 z-50 w-[calc(100%-32px)] max-w-262.5 -translate-x-1/2"
    >
      <nav className="glass-panel relative flex items-center justify-between rounded-2xl px-5 py-3 sm:px-7">
        {/* Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2"
          aria-label="Eyob home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-display text-xl font-bold text-background transition-transform group-hover:rotate-6">
            E.
          </span>

          <span className="font-display text-sm font-bold tracking-wider">
            EYOB<span className="text-primary">.DEV</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium tracking-wide text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Contact button */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-primary/30 px-5 py-2 text-xs font-semibold text-primary transition-all hover:border-primary hover:bg-primary hover:text-background sm:flex"
        >
          Let's talk
          <ArrowUpRight size={14} />
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-foreground transition-colors hover:bg-white/5 md:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        {/* Mobile navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="glass-panel absolute left-0 right-0 top-[calc(100%+10px)] flex flex-col gap-1 rounded-2xl p-3 md:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm text-muted transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  {link.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-background"
              >
                Let's talk
                <ArrowUpRight size={17} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
