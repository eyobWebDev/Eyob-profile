
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { motion } from "motion/react";

const initialForm = {
  name: "",
  email: "",
  projectType: "Website Development",
  message: "",
};

const EMAIL_ADDRESS = "eyobdevmedia@gmail.com";

const inputStyles =
  "w-full rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-white/25 focus:border-primary/50 focus:bg-primary/[0.025]";

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${form.projectType}`
    );

    const body = encodeURIComponent(
      `Hello Eyob,
        My name is ${form.name}.
        My email is ${form.email}.
        Project type: ${form.projectType}
        Project details: ${form.message}`
    );

    const mailto = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;

    window.location.href = mailto;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden rounded-3xl border border-white/9 bg-[#111511] p-5 sm:p-8 lg:p-9"
    >
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/8 blur-[90px]" />

      <div className="relative">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
              HAVE A PROJECT?
            </span>

            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
              Send me a message.
            </h3>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-primary/8 text-primary">
            <Send size={19} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name and email */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="text-xs font-medium text-foreground/80"
              >
                Your name
              </label>

              <input
                id="contact-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                autoComplete="name"
                required
                className={inputStyles}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className="text-xs font-medium text-foreground/80"
              >
                Email address
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                autoComplete="email"
                required
                className={inputStyles}
              />
            </div>
          </div>

          {/* Project type */}
          <div className="space-y-2">
            <label
              htmlFor="project-type"
              className="text-xs font-medium text-foreground/80"
            >
              What are you looking for?
            </label>

            <select
              id="project-type"
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
              className={`${inputStyles} cursor-pointer `}
            >
              <option>Website Development</option>
              <option>Full-stack Web Application</option>
              <option>Frontend Development</option>
              <option>Backend Development</option>
              <option>Bug Fixes / Improvements</option>
              <option>Collaboration</option>
              <option>Other</option>
            </select>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <label
              htmlFor="contact-message"
              className="text-xs font-medium text-foreground/80"
            >
              Tell me about your project
            </label>

            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="I'd love to hear what you're planning..."
              required
              rows={5}
              className={`${inputStyles} resize-none`}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#C6FF48] px-6 py-4 text-sm font-semibold text-[#101510] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D4FF75] hover:shadow-[0_8px_30px_rgba(198,255,72,0.12)]"
          >
            Send message
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </button>

          <p className="text-center text-[10px] leading-relaxed text-muted">
            Your email application will open with your message prepared.
          </p>
        </form>
      </div>
    </motion.div>
  );
}
