import Image from "next/image";
import Link from "next/link";
import CopyEmail from "./CopyEmail";
import {
  education,
  featuredProject,
  highlights,
  olistCaseStudy,
  projects,
  roles,
  site,
  skillGroups,
} from "@/lib/data";

const BAND_TEXT = "Data analytics ✦ Power BI ✦ DAX ✦ Web development ✦ JavaScript ✦";

export default function Home() {
  return (
    <>
      {/* Overview */}
      <div id="overview">
        <header className="hero">
          <div className="hero__main">
            <span className="badge">{site.availability}</span>
            <h1 className="hero__name">{site.name}</h1>
            <p className="hero__headline">Data Analyst / BI</p>
            <p className="hero__secondary">Web development</p>
            <div className="actions">
              <Link className="btn btn--primary" href="/#work">
                Projects
              </Link>
              {site.resume && (
                <a className="btn" href={site.resume} download>
                  Résumé
                </a>
              )}
              <Link className="btn btn--ghost" href="/#contact">
                Contact
              </Link>
            </div>
          </div>

          <aside className="hero__aside" aria-label="At a glance">
            <span className="eyebrow">Focus</span>
            <p>
              Turning e-commerce data into readable Power BI reports, and building browser tools
              alongside.
            </p>
            <ul className="tags">
              {skillGroups[0]?.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="hero__location">{site.location}</p>
          </aside>
        </header>

        <div className="band" aria-hidden="true">
          <p>{BAND_TEXT}</p>
        </div>

        <section className="section" aria-labelledby="profile-heading">
          <div className="section__head">
            <div>
              <span className="eyebrow">About</span>
              <h2 id="profile-heading">Profile</h2>
            </div>
          </div>
          <div className="grid">
            {site.photo && (
              <div className="photo card">
                <Image
                  src={site.photo}
                  alt={`Portrait of ${site.name}`}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  priority
                />
              </div>
            )}
            <div className={`card ${site.photo ? "card--wide" : "card--full"}`}>
              <p>
                I am an engineering student at SVIT Vasad working across data analytics and web
                development. I completed a web development internship at SAM AI Technologies and led
                promotion teams for Prakarsh.
              </p>
              <div className="actions profile__actions">
                <Link className="text-link" href="/#experience">
                  Experience &amp; skills →
                </Link>
                {site.resume && (
                  <a className="text-link" href={site.resume} download>
                    Download résumé ↓
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="grid stats stats--section">
            {highlights.map(({ value, label }) => (
              <div className="card stat" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Work */}
      <section id="work" className="section" aria-labelledby="work-heading">
        <div className="section__head">
          <div>
            <span className="eyebrow">Portfolio</span>
            <h2 id="work-heading">Selected work</h2>
          </div>
        </div>

        <article className={`card feature${featuredProject.image ? "" : " feature--plain"}`}>
          {featuredProject.image && (
            <div className="feature__media">
              <Image
                src={featuredProject.image}
                alt={featuredProject.imageAlt ?? `${featuredProject.name} screenshot`}
                fill
                sizes="(max-width: 900px) 100vw, 55vw"
              />
            </div>
          )}
          <div className="feature__body">
            <span className="eyebrow">{featuredProject.kind} · Featured</span>
            <h3>{featuredProject.name}</h3>
            <p className="feature__problem">{featuredProject.problem}</p>
            <ol className="feature__pages">
              {olistCaseStudy.pages.map((page, index) => (
                <li key={page}>
                  <span className="feature__page-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span>{page}</span>
                </li>
              ))}
            </ol>
            <ul className="tags" aria-label="Technologies">
              {featuredProject.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="actions">
              <Link className="btn btn--primary" href="/work/olist">
                Read case study →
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
          </div>
        </article>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="card mini-project" key={project.slug}>
              {project.image && (
                <div className="mini-project__media">
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? `${project.name} screenshot`}
                    fill
                    sizes="(max-width: 900px) 100vw, 45vw"
                  />
                </div>
              )}
              <div className="mini-project__body">
                <span className="eyebrow">{project.kind}</span>
                <h3>{project.name}</h3>
                <dl className="project__story">
                  <dt>Problem</dt>
                  <dd>{project.problem}</dd>
                  {project.features && project.features.length > 0 && (
                    <>
                      <dt>Features</dt>
                      <dd>
                        <ul className="feature-list">
                          {project.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                      </dd>
                    </>
                  )}
                </dl>
                <ul className="tags" aria-label="Stack">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {project.source && (
                  <a
                    className="btn btn--ghost"
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <div id="experience">
        <section className="section" aria-labelledby="experience-heading">
          <div className="section__head">
            <div>
              <span className="eyebrow">Background</span>
              <h2 id="experience-heading">Experience</h2>
            </div>
          </div>
          <div className="roles">
            {roles.map((item) => (
              <article className="card role" key={`${item.role}-${item.organisation}`}>
                <div className="role__meta">
                  <h3>{item.role}</h3>
                  <span>· {item.organisation}</span>
                  {item.period && <time>{item.period}</time>}
                </div>
                {item.summary && <p className="role__summary">{item.summary}</p>}
                {item.highlights && (
                  <ul className="role__highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="education-heading">
          <div className="section__head">
            <h2 id="education-heading">Education</h2>
          </div>
          <div className="roles">
            {education.map((item) => (
              <article className="card role" key={item.role}>
                <div className="role__meta">
                  <h3>{item.role}</h3>
                  <span>· {item.organisation}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="skills-heading">
          <div className="section__head">
            <h2 id="skills-heading">Skills</h2>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="card skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Contact */}
      <section id="contact" className="section" aria-labelledby="contact-heading">
        <div className="section__head">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 id="contact-heading">Let&apos;s work together.</h2>
          </div>
          <span className="badge">{site.availability}</span>
        </div>
        <a className="contact__mail" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <div className="actions">
          <CopyEmail email={site.email} />
          <a className="btn btn--ghost" href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          {site.linkedin && (
            <a
              className="btn btn--ghost"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          )}
          {site.resume && (
            <a className="btn btn--ghost" href={site.resume} download>
              Download résumé ↓
            </a>
          )}
        </div>
        <p className="contact__note contact__location">Based in {site.location}.</p>
      </section>
    </>
  );
}
