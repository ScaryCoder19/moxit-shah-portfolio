import type { Metadata } from "next";
import Link from "next/link";
import { featuredProject, olistCaseStudy, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Olist Command Center — Case study",
  description: `Power BI case study by ${site.name}: a three-page report on the public Olist e-commerce dataset covering Business Overview, Delivery & Reviews, and Sellers & Customers.`,
};

export default function OlistCaseStudyPage() {
  const { pages, question, data, model, findings, decisions } = olistCaseStudy;

  return (
    <article className="case-study">
      <Link className="text-link case-study__back" href="/#work">
        ← Back to selected work
      </Link>
      <span className="eyebrow">{featuredProject.kind} · Case study</span>
      <h1 className="case-study__title">{featuredProject.name}</h1>
      <p className="page-lead">{featuredProject.problem}</p>

      <div className="actions">
        <Link className="btn btn--primary" href="/#work">
          All projects
        </Link>
        {featuredProject.source && (
          <a
            className="btn btn--ghost"
            href={featuredProject.source}
            target="_blank"
            rel="noopener noreferrer"
          >
            View source ↗
          </a>
        )}
      </div>

      <section className="section" aria-labelledby="cs-pages">
        <h2 id="cs-pages">Report pages</h2>
        <ol className="case-study__pages">
          {pages.map((page, index) => (
            <li className="card" key={page}>
              <span className="feature__page-num" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>{page}</h3>
            </li>
          ))}
        </ol>
        <ul className="tags" aria-label="Technologies">
          {featuredProject.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {question && (
        <section className="section" aria-labelledby="cs-question">
          <h2 id="cs-question">Question</h2>
          <p>{question}</p>
        </section>
      )}

      {data && (
        <section className="section" aria-labelledby="cs-data">
          <h2 id="cs-data">Data</h2>
          <p>{data}</p>
        </section>
      )}

      {model && (
        <section className="section" aria-labelledby="cs-model">
          <h2 id="cs-model">Model &amp; DAX</h2>
          <p>{model}</p>
        </section>
      )}

      {findings && findings.length > 0 && (
        <section className="section" aria-labelledby="cs-findings">
          <h2 id="cs-findings">Findings</h2>
          <ul className="feature-list">
            {findings.map((finding) => (
              <li key={finding}>{finding}</li>
            ))}
          </ul>
        </section>
      )}

      {decisions && decisions.length > 0 && (
        <section className="section" aria-labelledby="cs-decisions">
          <h2 id="cs-decisions">Decisions</h2>
          <ul className="feature-list">
            {decisions.map((decision) => (
              <li key={decision}>{decision}</li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
