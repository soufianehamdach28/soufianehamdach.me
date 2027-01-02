import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Playground",
  robots: { index: false, follow: true },
  alternates: { canonical: "/playground/particle-effects" },
};

export default function PlaygroundRedirectPage() {
  return (
    <div className="relative z-10 mx-auto max-w-3xl px-4 py-32 text-center text-sm text-muted">
      <meta httpEquiv="refresh" content="0;url=/playground/particle-effects" />
      <p>
        Redirecting to{" "}
        <Link
          href="/playground/particle-effects"
          className="text-foreground underline underline-offset-4"
        >
          Particle Effects Playground
        </Link>
        …
      </p>
    </div>
  );
}
