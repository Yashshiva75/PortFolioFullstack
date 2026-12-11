import {
  siTypescript, siJavascript, siHtml5, siCss, siGit, siReact, siNextdotjs, siNodedotjs,
  siTailwindcss, siDocker, siN8n, siCursor, siPostgresql, siMongodb, siRedis, siConvex,
  siPrisma, siKnexdotjs, siExpress, siSocketdotio, siRedux, siReactquery, siShadcnui,
  siZod, siPuppeteer, siMui, siClerk, siCloudinary, siJsonwebtokens, siMysql, siQuickbooks,
} from "simple-icons";

export type Category = "Languages" | "Frontend" | "Backend" | "Data" | "Tools & Cloud";

export type Tech = {
  name: string;
  hex: string;
  /** SVG path (24x24). Missing = render a text badge instead. */
  path?: string;
  badge?: string;
  category: Category;
  /** Where it shows up in the resume. */
  used: string;
};

const i = (icon: { hex: string; path: string }) => ({ hex: `#${icon.hex}`, path: icon.path });

export const tech: Tech[] = [
  { name: "TypeScript", ...i(siTypescript), category: "Languages", used: "Broker portal, admin panel and every recent project" },
  { name: "JavaScript", ...i(siJavascript), category: "Languages", used: "Core language across all roles" },
  { name: "HTML", ...i(siHtml5), category: "Languages", used: "Every frontend I ship" },
  { name: "CSS", ...i(siCss), category: "Languages", used: "Responsive UI across all projects" },
  { name: "SQL", hex: "#4169E1", badge: "SQL", category: "Languages", used: "Optimised PostgreSQL queries, joins and indexing" },
  { name: "Git", ...i(siGit), category: "Tools & Cloud", used: "Version control everywhere" },

  { name: "React", ...i(siReact), category: "Frontend", used: "Broker portal, accounting platform, chat app" },
  { name: "Next.js", ...i(siNextdotjs), category: "Frontend", used: "AI Voice Interview Agent frontend" },
  { name: "Tailwind CSS", ...i(siTailwindcss), category: "Frontend", used: "Responsive workflows and both projects" },
  { name: "Redux Toolkit", ...i(siRedux), category: "Frontend", used: "Client state on the broker portal" },
  { name: "TanStack Query", ...i(siReactquery), category: "Frontend", used: "Server state, caching and request handling" },
  { name: "shadcn/ui", ...i(siShadcnui), category: "Frontend", used: "Reusable components for the broker portal" },
  { name: "MUI", ...i(siMui), category: "Frontend", used: "Multi-tab interfaces and data tables" },
  { name: "Zod", ...i(siZod), category: "Frontend", used: "Multi-step form validation" },

  { name: "Node.js", ...i(siNodedotjs), category: "Backend", used: "APIs for the broker portal and chat app" },
  { name: "Express", ...i(siExpress), category: "Backend", used: "Real-Time Chat Application backend" },
  { name: "gRPC", hex: "#2DA6B0", badge: "gRPC", category: "Backend", used: "Microservices at Meru Technosoft" },
  { name: "Socket.io", ...i(siSocketdotio), category: "Backend", used: "Real-time bi-directional messaging" },
  { name: "JWT", ...i(siJsonwebtokens), category: "Backend", used: "Auth and role-based access control" },
  { name: "Puppeteer", ...i(siPuppeteer), category: "Backend", used: "Dynamic PDF generation" },
  { name: "Clerk", ...i(siClerk), category: "Backend", used: "Auth for the AI Voice Interview Agent" },

  { name: "PostgreSQL", ...i(siPostgresql), category: "Data", used: "Broker portal database and MySQL migration" },
  { name: "MySQL", ...i(siMysql), category: "Data", used: "Legacy database migrated to PostgreSQL" },
  { name: "MongoDB", ...i(siMongodb), category: "Data", used: "Real-Time Chat Application" },
  { name: "Redis", ...i(siRedis), category: "Data", used: "Caching on the broker portal and chat app" },
  { name: "Prisma", ...i(siPrisma), category: "Data", used: "QuickBooks sync and gRPC microservices" },
  { name: "Knex", ...i(siKnexdotjs), category: "Data", used: "Query building with transactions and pagination" },
  { name: "Convex", ...i(siConvex), category: "Data", used: "Real-time backend for the interview agent" },

  { name: "Docker", ...i(siDocker), category: "Tools & Cloud", used: "Containerised development and deployment" },
  { name: "AWS", hex: "#FF9900", badge: "AWS", category: "Tools & Cloud", used: "Cloud infrastructure" },
  { name: "n8n", ...i(siN8n), category: "Tools & Cloud", used: "Recruitment workflow automation" },
  { name: "OpenAI API", hex: "#10A37F", badge: "AI", category: "Tools & Cloud", used: "AI-powered features" },
  { name: "Cursor", ...i(siCursor), category: "Tools & Cloud", used: "AI-assisted development" },
  { name: "QuickBooks API", ...i(siQuickbooks), category: "Tools & Cloud", used: "OAuth 2.0 integration and data sync" },
  { name: "Cloudinary", ...i(siCloudinary), category: "Tools & Cloud", used: "Image uploads in the chat app" },
];

export const categories: Category[] = ["Languages", "Frontend", "Backend", "Data", "Tools & Cloud"];

export const techByName = (name: string) => tech.find((t) => t.name.toLowerCase() === name.toLowerCase());

/** Very dark brand colours are unreadable as accents on a light theme; lift them. */
export const accentFor = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 60 ? "#1A1A2E" : hex;
};
