
export interface Project {
  number: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  sourceUrl?: string;
  status: "Live" | "In Development";
  accent: string;
}

export const projects: Project[] = [
  {
    number: "01",
    name: "TaskFlow",
    category: "PRODUCTIVITY / SAAS",
    tagline: "Bring your team's work into focus.",
    description:
      "A collaborative project management platform designed to help teams organize work, manage projects, and stay connected. Built with workspace-based architecture, role-based permissions, and real-time communication.",
    image: "/images/projects/taskflow.webp",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Zustand",
    ],
    features: [
      "Workspace and project management",
      "Role-based access control",
      "Kanban boards and task management",
      "Milestones and project progress",
      "Real-time invitation notifications",
      "Activity tracking",
    ],
    liveUrl: "https://task-flow-red-pi.vercel.app",
    sourceUrl: "https://github.com/eyobWebDev/Task-Flow",
    status: "Live",
    accent: "#C6FF48",
  },
  {
    number: "02",
    name: "Real Estate",
    category: "REAL ESTATE / WEB APPLICATION",
    tagline: "Find a place that feels like home.",
    description:
      "A property discovery application that makes browsing real estate easier through structured listings, property filters, and detailed property information.",
    image: "/images/projects/real-estate.png",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "REST API",
    ],
    features: [
      "Property discovery and listings",
      "Buy, sell and rent categories",
      "Location and property filtering",
      "Detailed property pages",
      "Favorite properties",
      "Responsive interface",
    ],
    liveUrl: "https://real-estate-mvp-wheat.vercel.app",
    sourceUrl: "https://github.com/eyobWebDev/Real-estate-mvp",
    status: "Live",
    accent: "#10B981",
  },
  {
    number: "03",
    name: "Chat Me",
    category: "REAL-TIME / COMMUNICATION",
    tagline: "Conversations without boundaries.",
    description:
      "A real-time messaging application focused on seamless communication, with private conversations, group chats, and instant message delivery.",
    image: "/images/projects/chat-me.webp",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "JWT",
    ],
    features: [
      "Private messaging",
      "Group conversations",
      "Real-time message delivery",
      "Authentication and protected routes",
      "Online user presence",
    ],
    liveUrl: "https://mern-chat-app-rho-blue.vercel.app/",
    sourceUrl: "https://github.com/eyobWebDev/MernChatApp",
    status: "Live",
    accent: "#C6FF48",
  },
];
