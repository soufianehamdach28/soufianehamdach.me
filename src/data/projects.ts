export interface Project {
  title: string;
  seoTitle?: string;
  slug: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  video?: string;
  url?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "SmartStudy-AI",
    slug: "smartstudy-ai",
    description: "AI mobile learning assistant generating summaries, flashcards, quizzes & citations",
    longDescription:
      "A mobile learning assistant application. Import courses in PDF or TXT format and let AI summarize content, generate flashcards, create adaptive quizzes, and answer questions with citations.",
    image: "/images/smartstudy-ai.webp",
    tags: ["React Native", "NestJS", "PostgreSQL", "Prisma", "BullMQ", "LLM"],
    video: undefined,
    url: "https://github.com/soufianehamdach28/SmartStudy-AI",
    featured: true,
  },
  {
    title: "Sayplaza",
    slug: "social-network",
    description: "Real-time social network with E2EE direct chat built with Next.js, NestJS, Socket.IO & Redis",
    longDescription:
      "A full-stack, real-time social networking platform engineered with NestJS, Next.js 16, Socket.IO, PostgreSQL (Prisma + pg_trgm), Redis/BullMQ, and Web Crypto E2EE direct messaging, deployed on AWS EC2 with Docker.",
    image: "/images/sayplaza.webp",
    tags: ["Next.js", "NestJS", "Socket.IO", "E2EE", "PostgreSQL", "Redis", "Docker"],
    video: undefined,
    url: "https://sayplaza.tech",
    featured: true,
  },
  {
    title: "Shopify Product MCP",
    slug: "shopify-product-mcp",
    description: "Model Context Protocol (MCP) server & web app for public Shopify product catalogs",
    longDescription:
      "Model Context Protocol (MCP) server and browser UI for searching public Shopify product catalogs. Allows browsing any store, filtering collections, and connecting Claude or AI agent workflows directly.",
    image: "/images/shopify-product-mcp.webp",
    tags: ["TypeScript", "MCP", "AI Agents", "Next.js", "Shopify API"],
    video: undefined,
    url: "https://github.com/soufianehamdach28/shopify-product-mcp",
    featured: true,
  },
  {
    title: "Mutqan — مُتقَن",
    slug: "mutqan",
    description: "React Native mobile marketplace connecting clients with verified service pros in Morocco",
    longDescription:
      "A premium mobile marketplace connecting individuals with certified service professionals across Morocco. Features real-time chat, quote requests, portfolio showcases, and geolocation-based discovery.",
    image: "/images/mutqan.webp",
    tags: ["React Native", "TypeScript", "Mobile", "Real-Time Chat", "Geolocation"],
    video: undefined,
    url: "https://github.com/soufianehamdach28/Mutqan",
    featured: true,
  },
  {
    title: "GreenScape",
    slug: "greenscape",
    description: "Landscaping service platform with scroll animations & mobile-first design",
    longDescription:
      "A premium landscaping portfolio and service website featuring interactive scroll animations, dynamic routing, and a responsive mobile-first design built on Next.js, TypeScript, and Tailwind CSS.",
    image: "/images/greenscape.webp",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    video: undefined,
    url: "https://greenscape-beige.vercel.app/",
    featured: true,
  },
  {
    title: "WordWeaver",
    slug: "wordweaver",
    description: "Interactive client-side text analyzer & manipulation utility with Web Speech Synthesis playback",
    longDescription:
      "A fast, lightweight text analyzer and manipulation tool built with React. Features case conversions, number and link extraction, speech synthesis audio playback, real-time metrics, and dark mode.",
    image: "/images/wordweaver.webp",
    tags: ["React", "JavaScript", "Web Speech API", "Bootstrap"],
    video: undefined,
    url: "https://wordweaver-chi.vercel.app/",
    featured: false,
  },
  {
    title: "5link",
    seoTitle: "5link — Link Aggregation & Bio-Link App",
    slug: "5link",
    description: "Full-stack link aggregation & bio-link web platform with click analytics built on Express & React",
    longDescription:
      "A full-stack link management and bio-link web application. Features custom link collections, click analytics, and clean REST API integration built with Express.js and modern frontend UI.",
    image: "/images/5link.webp",
    tags: ["Express.js", "React", "Node.js", "REST API", "JavaScript"],
    video: undefined,
    url: "https://github.com/soufianehamdach28/5link",
    featured: false,
  },
];
