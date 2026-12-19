"use client";

import { ArrowUpRightIcon } from "@/components/ui/svg-icons";
import { blogPosts } from "@/data/blog";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, (month || 1) - 1, day || 1));
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function BlogPageContent() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl py-16 sm:py-32">
        <Link href="/" className="group flex items-center gap-3 mb-4">
          <div className="text-muted group-hover:text-foreground transition-colors duration-200 -ms-1">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 19l-7-7 7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1 className="text-foreground font-bold text-xl">Blog</h1>
        </Link>

        <p className="text-muted text-base mb-12">
          Engineering notes on full-stack architecture, real-time systems,
          mobile development, and AI/MCP tooling.
        </p>

        <div className="flex flex-col gap-8">
          {blogPosts.map((post, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;
            const cardOpacity = isAnyHovered && !isHovered ? 0.5 : 1;

            return (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <motion.article
                  className="group relative"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  animate={{ opacity: cardOpacity }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <motion.div
                    className="absolute -inset-4 z-0 hidden rounded-xl lg:block bg-foreground/5 shadow-[inset_0_1px_0.25px_0.25px_rgba(255,255,255,0.1)] drop-shadow-lg"
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{
                      scale: isHovered ? 1 : 0.98,
                      opacity: isHovered ? 1 : 0,
                    }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-2 text-xs text-muted mb-2">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span>·</span>
                      <span>{post.readingTime}</span>
                    </div>

                    <div className="flex items-start gap-2 mb-2">
                      <h2 className="text-lg text-foreground font-medium leading-snug">
                        {post.title}
                      </h2>
                      <motion.span
                        className="mt-1 shrink-0 text-muted group-hover:text-foreground transition-colors duration-200"
                        animate={{
                          x: isHovered ? 4 : 0,
                          y: isHovered ? -4 : 0,
                        }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                      >
                        <ArrowUpRightIcon size={14} />
                      </motion.span>
                    </div>

                    <p className="text-muted text-sm leading-relaxed mb-3">
                      {post.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs text-muted rounded-lg bg-foreground/5 shadow-[inset_0_1px_0.25px_0.25px_rgba(255,255,255,0.1)] drop-shadow-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
