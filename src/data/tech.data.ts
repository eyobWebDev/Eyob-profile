export interface TechCategory {
  number: string;
  title: string;
  description: string;
  technologies: string[];
}

export const techCategories: TechCategory[] = [
  {
    number: "01",
    title: "Frontend",
    description: "Building responsive and interactive user interfaces.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "DaisyUI",
      "Zustand",
    ],
  },
  {
    number: "02",
    title: "Backend",
    description: "Developing server-side applications and APIs.",
    technologies: [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "REST APIs",
      "JWT",
    ],
  },
  {
    number: "03",
    title: "Databases & Real-time",
    description: "Managing data and building connected experiences.",
    technologies: [
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "Socket.IO",
      "WebSockets",
    ],
  },
  {
    number: "04",
    title: "Tools & Workflow",
    description: "Tools I use to build, manage, and ship applications.",
    technologies: [
      "Git",
      "GitHub",
      "Vite",
      "Axios",
    ],
  },
];