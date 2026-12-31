"use client";

import React from "react";

interface TechItem {
  name: string;
  icon: React.ReactNode;
}

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true as const,
  className: "shrink-0",
};

const ROW_1: TechItem[] = [
  {
    name: "React Native",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Expo",
    icon: (
      <svg {...iconProps}>
        <path d="M11.16 4.24c.42-.68 1.26-.68 1.68 0l7.95 13.08c.46.76-.08 1.73-.97 1.73h-2.16c-.53 0-1.02-.28-1.29-.74L12 10.95l-4.37 7.36c-.27.46-.76.74-1.29.74H4.18c-.89 0-1.43-.97-.97-1.73L11.16 4.24z" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg {...iconProps}>
        <path d="M3 3h18v18H3V3zm10.7 13.7c.35.58.81 1.01 1.62 1.01.68 0 1.12-.34 1.12-.81 0-.56-.45-.76-1.2-.1l-.41.18c-1.19.51-1.98-.14-1.98-1.39 0-1.15.88-2.02 2.25-2.02.98 0 1.68.34 2.19 1.23l-1.2.77c-.26-.47-.55-.66-.99-.66-.45 0-.74.29-.74.66 0 .46.29.65.96.94l.41.18c1.4.6 2.19 1.21 2.19 2.58 0 1.48-1.16 2.29-2.72 2.29-1.52 0-2.5-.73-2.98-1.68l1.48-.88zm-5.23.14c.23.41.44.76.95.76.48 0 .79-.19.79-.93v-5.02h1.48v5.05c0 1.53-.9 2.23-2.21 2.23-1.18 0-1.87-.61-2.22-1.35l1.21-.74z" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg {...iconProps}>
        <path d="M3 3h18v18H3V3zm9.5 9.2h-2.1v6.3H8.7v-6.3H6.6v-1.4h5.9v1.4zm1.4 4.5c.35.42.98.73 1.72.73.72 0 1.16-.31 1.16-.75 0-.47-.37-.66-1.3-.98-1.28-.44-2.13-1.01-2.13-2.24 0-1.26 1.05-2.12 2.66-2.12.97 0 1.73.26 2.21.71l-.78 1.21c-.37-.31-.88-.52-1.42-.52-.6 0-.96.26-.96.65 0 .44.36.61 1.26.92 1.33.46 2.19 1.04 2.19 2.31 0 1.36-1.06 2.24-2.83 2.24-1.18 0-2.09-.35-2.61-.93l.83-1.23z" />
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.85 0 3.58-.5 5.07-1.38L9.62 10.2V16H8.2V8h1.52l8.42 11.44A9.96 9.96 0 0022 12c0-5.52-4.48-10-10-10zm3.8 6v5.2l-1.4-1.9V8h1.4z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg {...iconProps}>
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    ),
  },
  {
    name: "Framer Motion",
    icon: (
      <svg {...iconProps}>
        <path d="M5 3h14v6h-7L5 3zm0 6h7l7 6H5V9zm0 6h7v6l-7-6z" />
      </svg>
    ),
  },
  {
    name: "Python",
    icon: (
      <svg {...iconProps}>
        <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S3.8 6 3.8 10.2c0 4.2 2.3 4 2.3 4h1.4v-1.9s-.1-2.3 2.3-2.3h3.9s2.2 0 2.2-2.1V4.3S16.2 2 11.9 2zm-2.1 1.4a.75.75 0 110 1.5.75.75 0 010-1.5zm2.3 18.6c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6s2.7.3 2.7-3.9c0-4.2-2.3-4-2.3-4h-1.4v1.9s.1 2.3-2.3 2.3h-3.9s-2.2 0-2.2 2.1v3.6S7.8 22 12.1 22zm2.1-1.4a.75.75 0 110-1.5.75.75 0 010 1.5z" />
      </svg>
    ),
  },
  {
    name: "FastAPI",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-.5 15.5v-4.2H8.4l4.1-6.8v4.2h3.1l-4.1 6.8z" />
      </svg>
    ),
  },
  {
    name: "Pandas",
    icon: (
      <svg {...iconProps}>
        <path d="M6.5 3h2.3v5.5H6.5V3zm0 7.2h2.3v3.5H6.5v-3.5zm0 5.2h2.3V21H6.5v-5.6zM10.8 7h2.3v10h-2.3V7zm4.4-4h2.3v5.6h-2.3V3zm0 7.3h2.3v3.5h-2.3v-3.5zm0 5.2h2.3V21h-2.3v-5.5z" />
      </svg>
    ),
  },
  {
    name: "NumPy",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
        <path d="M12 2.5v19M4 7l8 4.5L20 7M4 12l8 4.5 8-4.5" />
      </svg>
    ),
  },
  {
    name: "Figma",
    icon: (
      <svg {...iconProps}>
        <path d="M8.5 2A3.5 3.5 0 005 5.5 3.5 3.5 0 008.5 9H12V2H8.5zM12 2v7h3.5a3.5 3.5 0 100-7H12zm0 7H8.5a3.5 3.5 0 100 7H12V9zm3.5 0a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM8.5 16a3.5 3.5 0 103.5 3.5V16H8.5z" />
      </svg>
    ),
  },
  {
    name: "Postman",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.7 6.7l-2.3 2.3.9.9-1.1 1.1-.9-.9-2.8 2.8a1.4 1.4 0 01-2-2l2.8-2.8-.9-.9 1.1-1.1.9.9 2.3-2.3a1.4 1.4 0 012 2z" />
      </svg>
    ),
  },
  {
    name: "Claude / MCP",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 3v18M3 12h18M5.64 5.64l12.72 12.72M18.36 5.64L5.64 18.36" />
      </svg>
    ),
  },
];

const ROW_2: TechItem[] = [
  {
    name: "NestJS",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2.5c-5.25 0-9.5 4.25-9.5 9.5 0 4.02 2.5 7.45 6.02 8.84-.12-1.18.14-2.48.88-3.42.96-1.22 2.6-1.56 3.92-.82.96.54 1.5 1.58 1.38 2.66-.08.76-.46 1.44-1.02 1.92 4.44-.74 7.82-4.58 7.82-9.18 0-5.25-4.25-9.5-9.5-9.5zm-2.4 5.8c1.72 0 3.16.92 3.96 2.28.48-.34 1.08-.54 1.72-.54 1.66 0 3 1.34 3 3 0 1.46-1.04 2.68-2.42 2.94-.32-1.36-1.54-2.38-3-2.38-1.66 0-3 1.34-3 3 0 .22.02.42.06.62-1.84-.74-3.14-2.54-3.14-4.64 0-2.36 1.24-4.28 2.82-4.28z" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg {...iconProps}>
        <path d="M11.998 2L3.5 6.9v9.8l8.498 4.9 8.502-4.9V6.9L11.998 2zm0 2.15l6.63 3.82v7.66l-6.63 3.82-6.628-3.82V7.97l6.628-3.82zM10.5 9.2v4.1c0 .55-.32.85-.82.85-.46 0-.74-.24-.92-.58l-.96.58c.36.74 1.04 1.15 1.95 1.15 1.26 0 2.15-.74 2.15-2.06V9.2H10.5zm4.85 0c-1.18 0-1.95.62-1.95 1.54 0 .92.64 1.32 1.64 1.62l.48.14c.56.16.78.34.78.66 0 .38-.36.64-.94.64-.62 0-1.06-.26-1.32-.68l-.94.64c.42.72 1.2 1.14 2.28 1.14 1.34 0 2.26-.68 2.26-1.74 0-.96-.62-1.38-1.74-1.7l-.46-.14c-.48-.14-.7-.28-.7-.56 0-.3.28-.5.74-.5.48 0 .82.18 1.06.54l.92-.62c-.4-.64-1.06-.98-1.91-.98z" />
      </svg>
    ),
  },
  {
    name: "Express.js",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 12h7.5M3.5 12c0-2.5 1.6-4.2 3.8-4.2S11 9.5 11 12M3.5 12c0 2.6 1.7 4.2 4 4.2 1.4 0 2.5-.6 3.2-1.5" />
        <path d="M14 8l6.5 8M20.5 8L14 16" />
      </svg>
    ),
  },
  {
    name: "Laravel",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M3 7.5L7.5 5l4.5 2.5v5L7.5 15 3 12.5v-5z" />
        <path d="M12 12.5l4.5-2.5L21 12.5v5L16.5 20 12 17.5v-5z" />
        <path d="M7.5 15l4.5 2.5M7.5 10l4.5-2.5M16.5 15l4.5-2.5" />
      </svg>
    ),
  },
  {
    name: "Socket.IO",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 1.8a8.2 8.2 0 110 16.4 8.2 8.2 0 010-16.4zm2.6 3.2L8.8 11.4h3.5l-2.9 5.6 5.8-4.4h-3.5l2.9-5.6z" />
      </svg>
    ),
  },
  {
    name: "BullMQ",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="4.5" width="17" height="4" rx="1.2" />
        <rect x="3.5" y="10" width="17" height="4" rx="1.2" />
        <rect x="3.5" y="15.5" width="17" height="4" rx="1.2" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" />
        <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
        <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
      </svg>
    ),
  },
  {
    name: "MySQL",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 17c1.5-5 4.5-10 9.5-10 2.5 0 4.5 1.5 5.5 4-1.8-.3-3.2.2-4.2 1.2 1.4.4 2.5 1.4 3.2 2.8-2.2-.2-4 .5-5.5 2-2.2-1.4-5.2-1.4-8.5 0z" />
        <circle cx="14.5" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <svg {...iconProps}>
        <path d="M12.2 2.2c-.1-.2-.3-.2-.4 0C9.4 5.2 7 8.4 7 12.6c0 3.7 2.2 6.4 4.5 7.6v1.6h1v-1.6c2.3-1.2 4.5-3.9 4.5-7.6 0-4.2-2.4-7.4-4.8-10.4zm-.2 16.4c-.3-2.6-.4-6.2 0-11.2.4 5 .3 8.6 0 11.2z" />
      </svg>
    ),
  },
  {
    name: "Redis",
    icon: (
      <svg {...iconProps}>
        <path d="M12 4L3 8l9 4 9-4-9-4zm-9 7.2L12 15.2l9-4v2.6L12 17.8l-9-4v-2.6zm0 4.4L12 19.6l9-4v2.4L12 22l-9-4v-2.4z" />
      </svg>
    ),
  },
  {
    name: "Prisma",
    icon: (
      <svg {...iconProps}>
        <path d="M20.4 17.7L12.6 2.9a1.1 1.1 0 00-1.96-.02L3.55 16.5a1.1 1.1 0 00.38 1.44l5.75 3.68a1.1 1.1 0 00.92.12l9.1-2.74a1.1 1.1 0 00.7-1.3zm-9.2 1.9L5.6 16.8l5.8-11.2 2.1 13.3-2.3.7z" />
      </svg>
    ),
  },
  {
    name: "Docker",
    icon: (
      <svg {...iconProps}>
        <path d="M13.5 6h2.2v2.2h-2.2V6zm-3 0h2.2v2.2h-2.2V6zm0 3h2.2v2.2h-2.2V9zm-3 0h2.2v2.2H7.5V9zm-3 0h2.2v2.2H4.5V9zm9 0h2.2v2.2h-2.2V9zm6.9 2.7c-.5-.35-1.65-.48-2.54-.3-.12-.86-.6-1.62-1.26-2.12l-.42-.3-.28.42c-.56.86-.72 2.26-.12 3.2-.56.3-1.48.52-2.48.52H2.5c-.26 1.56.12 3.6 1.4 5.06 1.18 1.34 2.96 2.02 5.26 2.02 5.02 0 8.74-2.32 10.48-6.54.68.02 2.16.02 2.92-1.42l.2-.36-.36-.18z" />
      </svg>
    ),
  },
  {
    name: "AWS",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15.5c4.5 3.2 11.5 3.2 16 0" />
        <path d="M18.2 14.3l2.2.8-.6 2.3" />
        <path d="M5.5 11.5L7.5 6l2 5.5M6.2 9.8h2.6M11 6l1.2 5.5L13.5 7l1.3 4.5L16 6M19.5 7.2c-.4-.8-1.8-.9-2.2-.1-.4.8.4 1.3 1.2 1.6.9.3 1.5.8 1.2 1.7-.4.9-2 .9-2.6.1" />
      </svg>
    ),
  },
  {
    name: "Nginx",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm4.2 14.2c0 .6-.5 1-1.1 1-.5 0-.9-.2-1.3-.7L9.6 11v5.2c0 .6-.4 1-1 1s-1-.4-1-1V7.8c0-.6.5-1 1.1-1 .5 0 .9.2 1.3.7l4.2 5.5V7.8c0-.6.4-1 1-1s1 .4 1 1v8.4z" />
      </svg>
    ),
  },
  {
    name: "Cloudflare",
    icon: (
      <svg {...iconProps}>
        <path d="M17.9 14.6h-12a3.4 3.4 0 01-.3-6.8A5.2 5.2 0 0115.4 6a4.4 4.4 0 014.4 4.1 2.4 2.4 0 01-1.9 4.5zM18.6 16.4H5.8a1 1 0 010-2h12.8a1 1 0 010 2z" />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg {...iconProps}>
        <path d="M21.007 11.172l-8.179-8.179a1.2 1.2 0 00-1.697 0l-1.7 1.7 2.156 2.156a1.43 1.43 0 011.81 1.822l2.078 2.078a1.43 1.43 0 11-.856.805l-1.938-1.938v5.1a1.43 1.43 0 11-1.177-.043V9.524a1.43 1.43 0 01-.775-1.875L8.604 5.524 2.993 11.135a1.2 1.2 0 000 1.697l8.179 8.179a1.2 1.2 0 001.697 0l8.138-8.142a1.2 1.2 0 000-1.697z" />
      </svg>
    ),
  },
];

function MarqueeRow({
  items,
  direction,
}: {
  items: TechItem[];
  direction: "left" | "right";
}) {
  return (
    <div className="tech-marquee-row flex overflow-hidden select-none">
      <div
        className={`tech-marquee-track flex shrink-0 items-center gap-8 pr-8 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {items.map((item) => (
          <div
            key={`a-${item.name}`}
            className="flex items-center gap-2 text-muted/85 hover:text-foreground transition-colors duration-200 whitespace-nowrap"
          >
            {item.icon}
            <span className="text-sm font-medium tracking-tight">
              {item.name}
            </span>
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className={`tech-marquee-track flex shrink-0 items-center gap-8 pr-8 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {items.map((item) => (
          <div
            key={`b-${item.name}`}
            className="flex items-center gap-2 text-muted/85 hover:text-foreground transition-colors duration-200 whitespace-nowrap"
          >
            {item.icon}
            <span className="text-sm font-medium tracking-tight">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section
      aria-label="Technologies I work with"
      className="my-12 md:my-16"
    >
      <div className="tech-marquee-mask flex flex-col gap-5 py-2">
        <MarqueeRow items={ROW_1} direction="left" />
        <MarqueeRow items={ROW_2} direction="right" />
      </div>
    </section>
  );
}
