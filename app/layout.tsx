import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import Nav from "./Nav";
import { site, siteUrl } from "@/lib/data";
import "./globals.css";

const font = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Data Analyst / BI & Web Developer`,
    description: site.description,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Data Analyst / BI & Web Developer`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#130a2a",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="scroll-progress" aria-hidden="true" />
        <header className="site-header">
          <Link className="brand" href="/#overview" aria-label={`${site.name} — back to top`}>
            <span className="brand__mark" aria-hidden="true">
              {site.initials}
            </span>
            <span>{site.name}</span>
          </Link>
          <Nav />
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} {site.name} · {site.location}
          </span>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </footer>
      </body>
    </html>
  );
}
