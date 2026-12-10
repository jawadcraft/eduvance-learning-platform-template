import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AppProviders } from "@/components/providers/AppProviders";
import { AUTHOR, GITHUB_URL, SITE_URL } from "@/lib/site";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@/styles/variables.css";
import "@/styles/themes.css";
import "@/styles/globals.css";
import "@/styles/components.css";
import "@/styles/layout.css";
import "@/styles/workspace-menu.css";
import "@/styles/dashboard.css";
import "@/styles/courses.css";
import "@/styles/animations.css";
import "@/styles/account.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "EDUVANCE · Free Open-Source LMS & Dashboard Template",
    template: "%s · EDUVANCE",
  },
  description:
    "A free, open-source learning management system and premium dashboard template built with Next.js. Download the full source: student portal, instructor studio, admin console, course player, quizzes, analytics, and a complete design system.",
  applicationName: "EDUVANCE",
  keywords: [
    "free LMS",
    "free learning management system",
    "open source LMS",
    "LMS template",
    "Next.js LMS",
    "Next.js dashboard template",
    "free dashboard template",
    "free admin dashboard",
    "dashboard website download",
    "free website template",
    "education website template",
    "student dashboard",
    "instructor dashboard",
    "admin dashboard",
    "React dashboard template",
    "TypeScript dashboard",
    "course platform",
    "online learning platform",
    "EDUVANCE",
  ],
  authors: [{ name: AUTHOR.name, url: AUTHOR.site }],
  creator: AUTHOR.name,
  publisher: AUTHOR.name,
  category: "Education",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "EDUVANCE",
    title: "EDUVANCE · Free Open-Source LMS & Dashboard Template",
    description:
      "Download a complete free LMS and dashboard built with Next.js: student portal, instructor studio, admin console, and a premium design system.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "EDUVANCE · Free LMS and dashboard template" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EDUVANCE · Free Open-Source LMS & Dashboard Template",
    description:
      "Download a complete free LMS and dashboard built with Next.js: student portal, instructor studio, admin console, and a premium design system.",
    images: ["/opengraph-image"],
  },
  other: {
    "github:repo": GITHUB_URL,
    "author:website": AUTHOR.site,
    "author:email": AUTHOR.email,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F3EC" },
    { media: "(prefers-color-scheme: dark)", color: "#11150F" },
  ],
};

const themeScript = `(function(){try{var stored=localStorage.getItem('eduvance-theme');var theme=stored==='light'||stored==='dark'?stored:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',theme);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
