import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Redirecting…",
  robots: { index: false, follow: true },
  alternates: { canonical: "/" },
};

export default function AboutRedirectPage() {
  return (
    <div className="relative z-10 mx-auto max-w-3xl px-4 py-32 text-center text-sm text-muted">
      <meta httpEquiv="refresh" content="0;url=/" />
      <p>
        Redirecting to{" "}
        <Link href="/" className="text-foreground underline underline-offset-4">
          soufianehamdach.me
        </Link>
        …
      </p>
    </div>
  );
}
