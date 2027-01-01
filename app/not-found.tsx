import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <section className="state">
      <span className="eyebrow">Error</span>
      <p className="state__code">404</p>
      <h1>That page doesn&apos;t exist.</h1>
      <p>The link may have changed, or the address might contain a typo.</p>
      <div className="actions">
        <Link className="btn btn--primary" href="/">
          Back to overview
        </Link>
        <Link className="btn btn--ghost" href="/contact">
          Contact me
        </Link>
      </div>
    </section>
  );
}
