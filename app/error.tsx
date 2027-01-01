"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="state">
      <span className="eyebrow">Error</span>
      <p className="state__code">500</p>
      <h1>Something went wrong.</h1>
      <p>An unexpected error interrupted this page. Try again, or head back to the overview.</p>
      <div className="actions">
        <button type="button" className="btn btn--primary" onClick={retry}>
          Try again
        </button>
        <Link className="btn btn--ghost" href="/">
          Back to overview
        </Link>
      </div>
    </section>
  );
}
