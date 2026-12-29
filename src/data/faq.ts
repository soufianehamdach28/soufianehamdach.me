export interface FaqItem {
  question: string;
  answer: string;
  category: "Hiring & Availability" | "Tech Stack & Services" | "Projects & Architecture";
}

export const faqItems: FaqItem[] = [
  {
    category: "Hiring & Availability",
    question: "Who is Soufiane Hamdach and what does he specialize in?",
    answer:
      "Soufiane Hamdach is a Full Stack Developer and Mobile Engineer based in Morocco. He specializes in building production web applications, cross-platform mobile apps, real-time systems, and AI/MCP developer tools using TypeScript, Next.js, React Native, NestJS, Laravel, PostgreSQL, Redis, and Docker.",
  },
  {
    category: "Hiring & Availability",
    question: "Is Soufiane Hamdach available for remote full-time roles or freelance projects?",
    answer:
      "Yes. Soufiane is open to remote full-time software engineering roles as well as select freelance and contract projects across Europe, North America, and MENA. Based in Morocco (UTC+0), his timezone overlaps comfortably with European business hours and North American mornings.",
  },
  {
    category: "Hiring & Availability",
    question: "What freelance software development services does Soufiane Hamdach offer?",
    answer:
      "Soufiane delivers four core services: full-stack web apps and SaaS platforms (Next.js, NestJS, Laravel, PostgreSQL), cross-platform mobile apps (React Native and Expo), AI integrations and custom TypeScript Model Context Protocol (MCP) servers, and real-time WebSocket or end-to-end encrypted messaging systems.",
  },
  {
    category: "Hiring & Availability",
    question: "What languages does Soufiane Hamdach work in?",
    answer:
      "Soufiane works professionally in English, French, and Arabic. Both English and French versions of his resume/CV are available directly from the Get in Touch section on soufianehamdach.me.",
  },
  {
    category: "Tech Stack & Services",
    question: "What is Soufiane Hamdach's core full-stack and mobile technology stack?",
    answer:
      "On the frontend and mobile side, he builds with TypeScript, Next.js, React, React Native (CLI and Expo), and Tailwind CSS. On the backend and infrastructure side, he uses NestJS, Node.js, Express.js, Laravel (PHP), PostgreSQL, Prisma ORM, MySQL, Redis, BullMQ, Socket.IO, Docker, Nginx, and AWS EC2.",
  },
  {
    category: "Tech Stack & Services",
    question: "Does Soufiane Hamdach build AI applications and Model Context Protocol (MCP) servers?",
    answer:
      "Yes. He builds production AI integrations including asynchronous LLM pipelines with NestJS, BullMQ, and Redis (as in SmartStudy-AI) and TypeScript Model Context Protocol (MCP) servers supporting both stdio and Streamable HTTP transports (as in Shopify Product MCP for Claude and AI agents).",
  },
  {
    category: "Tech Stack & Services",
    question: "Does Soufiane Hamdach have experience with Laravel alongside Next.js and NestJS?",
    answer:
      "Yes. Alongside his TypeScript stack (Next.js and NestJS), Soufiane has production experience building full-stack web applications and REST APIs with Laravel (PHP) and MySQL, making him well-suited for teams modernizing Laravel backends or pairing them with Next.js frontends.",
  },
  {
    category: "Projects & Architecture",
    question: "How does Sayplaza implement end-to-end encrypted (E2EE) direct messaging?",
    answer:
      "Sayplaza uses the browser-native Web Crypto API with ECDH P-256 key agreement, HKDF key derivation, and AES-256-GCM authenticated encryption. Private keys stay on the client device, media files are encrypted client-side before upload, and optional PIN-protected key backup enables multi-device recovery without exposing plaintext to the NestJS server.",
  },
  {
    category: "Projects & Architecture",
    question: "What does Shopify Product MCP do?",
    answer:
      "Shopify Product MCP is an open-source TypeScript Model Context Protocol (MCP) server and web UI that connects Claude and other AI agents to public Shopify store catalogs. It supports both local stdio and remote Streamable HTTP transports to search products, inspect variants and pricing, and filter collections without requiring merchant API credentials.",
  },
  {
    category: "Projects & Architecture",
    question: "How does SmartStudy-AI keep mobile UX fast while running LLM workloads?",
    answer:
      "SmartStudy-AI offloads PDF/TXT parsing, chunking, summarization, flashcard generation, and grounded citation Q&A from the React Native client to NestJS background workers powered by BullMQ and Redis. This avoids HTTP timeouts, enables automatic retries, and streams job progress back to the mobile app.",
  },
  {
    category: "Projects & Architecture",
    question: "How can I contact Soufiane Hamdach or download his CV?",
    answer:
      "Visit the Get in Touch section at the bottom of soufianehamdach.me to reveal his verified email address and download either the English or French PDF version of his resume. You can also connect via LinkedIn (linkedin.com/in/soufianehamdach) or GitHub (github.com/soufianehamdach28).",
  },
];
