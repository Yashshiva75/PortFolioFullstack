// All portfolio content lives here. Every fact comes from the resume.
// Edit this file to update the site. Items marked TODO are placeholders.

export const profile = {
  name: "Yash Shiva",
  initials: "YS",
  role: "Full Stack Developer",
  location: "Ahmedabad, India",
  roles: ["Full Stack Developer", "API Integration Specialist", "Performance-First Engineer", "End-to-End Product Owner"],
  tagline:
    "I build production-grade web platforms across insurance and enterprise accounting, from database to polished UI.",
  summary:
    "Full Stack Developer with 2+ years building production-grade systems across insurance and enterprise accounting domains. Developed a full-scale insurance broker portal, migrated business data from MySQL to Postgres and integrated major insurer APIs, cutting policy generation time by 70% and cloud costs by ~60%. Architected microservices with gRPC, integrated Intuit QuickBooks with real-time webhook sync, and shipped an AI-powered chatbot with voice-to-text. Specialised in end-to-end product ownership, third-party API integrations and performance-first full-stack development.",
  email: "yashshiva59@gmail.com",
  phone: "+91 6378709359",
  // TODO: drop a photo at /public/profile.jpg and set this to "/profile.jpg"
  photo: null as string | null,
  // Served from /public/resume.pdf (replace the file to update)
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/Yashshiva75",
    linkedin: "https://www.linkedin.com/in/yash-shiva/",
    leetcode: "https://leetcode.com/u/Yash_shiva75/",
  },
};

export const stats = [
  { value: "2+", label: "Years building production systems" },
  { value: "70%", label: "Faster policy generation" },
  { value: "~60%", label: "Lower cloud costs" },
  { value: "250+", label: "DSA problems solved" },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "HTML", "CSS", "SQL", "Git"],
  },
  {
    group: "Frameworks & Tools",
    items: ["React", "Next.js", "Node.js", "Tailwind", "Docker", "AWS", "n8n", "OpenAI API", "Cursor"],
  },
  {
    group: "Databases & ORMs",
    items: ["PostgreSQL", "MongoDB", "Redis", "Convex", "Prisma", "Knex"],
  },
  {
    group: "Core",
    items: ["Data Structures & Algorithms", "Problem Solving", "Full-Stack Development"],
  },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: "Prime WealthCare Solutions",
    role: "Full-Stack Developer",
    period: "Dec 2025 – Present",
    location: "Ahmedabad",
    current: true,
    highlights: [
      "Built an end-to-end insurance broker portal and admin panel, integrating Bajaj Allianz, Generali Central, Niva Bupa and LIC APIs for quotation and policy workflows.",
      "Migrated a legacy MySQL database to a new PostgreSQL-based stack while ensuring data integrity, compatibility and a smooth transition.",
      "Implemented PayU and Fibe payments with popup checkout and dynamic payment links that brokers share with remote customers.",
      "Implemented JWT, Passport.js and role-based access control across roles, departments and branches, plus secure OTP and forgot-password flows.",
      "Added Redis caching and optimised PostgreSQL queries with Knex.js using joins, indexing, pagination and transactions.",
      "Generated dynamic PDFs with Puppeteer, ran background jobs with cron, and transformed insurer XML responses to JSON with xml2js.",
      "Built responsive multi-step workflows with shadcn/ui and Zod, managed state with TanStack Query and Redux Toolkit, and tuned performance with lazy loading, code splitting and memoisation.",
      "Added backend validation with Joi and i18n support for localised responses.",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Knex.js", "TanStack Query", "Redux Toolkit", "shadcn/ui", "Puppeteer"],
  },
  {
    company: "Meru Technosoft Pvt. Ltd.",
    role: "Full-Stack Developer",
    period: "Dec 2024 – Dec 2025",
    location: "Ahmedabad",
    highlights: [
      "Integrated the Intuit QuickBooks Online API with the company's accounting platform through a secure OAuth 2.0 flow, handling authentication and token management.",
      "Synchronised QuickBooks data into the application database with Prisma ORM, keeping records consistent between systems.",
      "Built an AI-powered chatbot UI with streaming responses for real-time conversational output.",
      "Designed and developed scalable microservices using gRPC and Prisma ORM for efficient inter-service communication.",
      "Developed reusable React components with MUI, including multi-tab interfaces and dynamic data tables for core business modules.",
      "Used AI-assisted tools including Cursor, Claude, ChatGPT, Antigravity and Lovable to speed up development and debugging.",
    ],
    stack: ["React", "MUI", "Node.js", "gRPC", "Prisma", "OAuth 2.0", "QuickBooks API"],
  },
  {
    company: "Syndell Technologies",
    role: "Full-Stack Developer Intern",
    period: "Feb 2024 – Jul 2024",
    location: "Ahmedabad",
    highlights: [
      "Contributed to a full-stack inventory management platform on the PERN stack across frontend features, backend APIs and PostgreSQL.",
      "Implemented server-side pagination, search and sorting for inventory datasets to improve performance and admin usability.",
      "Developed REST APIs for inventory operations with request validation and error handling.",
    ],
    stack: ["PostgreSQL", "Express", "React", "Node.js"],
  },
];

export type Project = {
  slug: string;
  year?: string;
  color: string;
  title: string;
  description: string;
  points: { label: string; text: string }[];
  stack: string[];
  github?: string;
  // TODO: add live demo URLs when available
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-voice-interview-agent",
    color: "#FF6B2C",
    title: "AI Voice Interview Agent",
    description:
      "An AI-powered recruitment platform that runs fully automated, human-like interviews with a streaming AI avatar.",
    points: [
      { label: "AI interview engine", text: "ArcJet-driven question generation and an Akool streaming avatar that simulates a realistic interviewer." },
      { label: "Real-time backend", text: "Clerk for secure auth and Convex for live interview state and instant result updates across sessions." },
      { label: "Workflow automation", text: "n8n pipelines for scheduling, AI evaluation triggers and candidate notifications, with no manual HR steps." },
      { label: "Deployment", text: "Next.js frontend, n8n automation server and Convex serverless backend, following SaaS best practices." },
    ],
    stack: ["Next.js", "React", "Convex", "Clerk", "n8n", "ArcJet", "Tailwind CSS"],
    github: "https://github.com/Yashshiva75",
    live: "",
  },
  {
    slug: "real-time-chat-app",
    color: "#7B5CFF",
    title: "Real-Time Chat Application",
    description:
      "A full-stack chat app with real-time bi-directional messaging, secure auth and cached message loading.",
    points: [
      { label: "Real-time messaging", text: "Socket.io messaging with lower latency than polling, secured with JWT and Google OAuth." },
      { label: "Performance & caching", text: "Redis-cached message fetching on the backend and React Query on the frontend to cut redundant calls." },
      { label: "Architecture & media", text: "Modular codebase with protected and public routes, profile management and Cloudinary image uploads." },
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Redis", "JWT", "Tailwind CSS"],
    // TODO: add the repository URL for this project
    github: "",
    live: "",
  },
];

export const education = {
  school: "Chartered Institute of Technology",
  degree: "B.Tech. in CSE",
  grade: "CGPA 7.70 / 10",
  period: "Dec 2019 – May 2023",
  location: "Rajasthan, India",
};

export const achievements = [
  "Solved 250+ Data Structure & Algorithm problems across LeetCode and GeeksforGeeks.",
];
