import MaintenancePage from "@/components/maintenance-page";
import { ThemeProvider } from "@/components/theme-provider";
import LightRaysWrapper from "@/components/ui/light-rays-wrapper";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./exposure-fonts.css";
import "./globals.css";

// Set to false when you're ready to show the full portfolio in production.
// In local development (`bun dev`), your full portfolio is always displayed.
const MAINTENANCE_MODE = false;
const isMaintenanceActive =
  MAINTENANCE_MODE && process.env.NODE_ENV === "production";

const satoshi = localFont({
  src: [
    {
      path: "../../public/fonts/satoshi/Satoshi-Variable.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../../public/fonts/satoshi/Satoshi-VariableItalic.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const exposure = localFont({
  src: [
    {
      path: "../../public/fonts/exposure/ExposureTrial[0].otf",
      style: "normal",
    },
    {
      path: "../../public/fonts/exposure/ExposureItalicTrial[0].otf",
      style: "italic",
    },
  ],
  variable: "--font-exposure",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://soufianehamdach.me"),
  title: {
    default: "Soufiane Hamdach — Full Stack Developer & Mobile Engineer",
    template: "%s — Soufiane Hamdach",
  },
  description:
    "Portfolio of Soufiane Hamdach, Full Stack Developer and Mobile Engineer specializing in Next.js, React Native, NestJS, Laravel, and PostgreSQL.",
  keywords: [
    "Soufiane Hamdach",
    "Hamdach Soufiane",
    "Full Stack Developer",
    "Mobile Developer",
    "React Native",
    "Next.js",
    "NestJS",
    "PostgreSQL",
    "TypeScript",
    "Tailwind CSS",
    "Docker",
    "Morocco Software Engineer",
  ],
  authors: [{ name: "Soufiane Hamdach", url: "https://soufianehamdach.me" }],
  creator: "Soufiane Hamdach",
  openGraph: {
    title: "Soufiane Hamdach — Full Stack Developer & Mobile Engineer",
    description:
      "Full Stack Developer and Mobile Engineer specializing in Next.js, React Native, NestJS, and PostgreSQL.",
    url: "https://soufianehamdach.me",
    siteName: "Soufiane Hamdach",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Soufiane Hamdach — Full Stack Developer & Mobile Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soufiane Hamdach — Full Stack Developer & Mobile Engineer",
    description:
      "Full Stack Developer and Mobile Engineer specializing in Next.js, React Native, NestJS, and PostgreSQL.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/favicon/apple-touch-icon.png",
  },
  manifest: "/favicon/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to Apple CDN used for music card album artwork */}
        <link rel="preconnect" href="https://is1-ssl.mzstatic.com" />
        <link rel="dns-prefetch" href="https://is1-ssl.mzstatic.com" />
        <link
          rel="preload"
          href="/fonts/exposure/ExposureTrial[-50].otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${satoshi.variable} ${exposure.variable}`}>
        {/* Google Tag Manager */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-P2GVBXWJ"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P2GVBXWJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Comprehensive Schema.org JSON-LD for SEO & AEO (Answer Engine Optimization) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": "https://soufianehamdach.me/#person",
                name: "Soufiane Hamdach",
                alternateName: ["Hamdach Soufiane", "Soufiane"],
                image: "https://soufianehamdach.me/avatar.jpg",
                url: "https://soufianehamdach.me",
                jobTitle: "Full Stack Developer & Mobile Engineer",
                email: "mailto:soufiane.hamdach28@gmail.com",
                telephone: "+212633900518",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Taza",
                  addressCountry: "Morocco",
                },
                description:
                  "Full Stack Developer and Mobile Engineer passionate about building scalable, high-performance web and mobile applications using Next.js, React Native, NestJS, and PostgreSQL.",
                knowsAbout: [
                  "Full Stack Web Development",
                  "Mobile Application Development",
                  "React Native",
                  "Next.js",
                  "NestJS",
                  "TypeScript",
                  "JavaScript",
                  "Laravel",
                  "PostgreSQL",
                  "MySQL",
                  "Docker",
                  "WebSockets",
                  "REST APIs",
                  "Tailwind CSS",
                  "Prisma ORM",
                ],
                alumniOf: {
                  "@type": "EducationalOrganization",
                  name: "Institut Spécialisé de Technologie Appliquée (ISTA) Taza",
                  url: "https://soufianehamdach.me",
                },
                sameAs: [
                  "https://github.com/soufianehamdach28",
                  "https://www.linkedin.com/in/soufianehamdach/",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": "https://soufianehamdach.me/#website",
                name: "Soufiane Hamdach",
                url: "https://soufianehamdach.me",
                description:
                  "Personal portfolio of Soufiane Hamdach — Full Stack Developer & Mobile Engineer.",
                publisher: {
                  "@id": "https://soufianehamdach.me/#person",
                },
                inLanguage: "en",
              },
            ]),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <div className="fixed inset-0 pointer-events-none z-0">
            <LightRaysWrapper />
          </div>
          {isMaintenanceActive ? <MaintenancePage /> : children}
        </ThemeProvider>
      </body>
    </html>
  );
}
