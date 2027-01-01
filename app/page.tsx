import Image from "next/image";
import CopyEmail from "./CopyEmail";
import Name from "./Name";
import { education, highlights, projects, roles, site, skillGroups } from "@/lib/data";

const MARQUEE = "Web development ✦ Data analytics ✦ Power BI ✦ JavaScript ✦ ";

export default function Home() {
  return (
    <>
      {/* Overview */}
      <div id="overview">
        <header className="hero">
          <span className="badge">{site.availability}</span>
          <Name />
          <p className="hero__tagline">{site.tagline}</p>
          <p className="hero__lead">
            {site.role} based in {site.location}. I turn messy data into clear dashboards and build
            practical, thoughtful browser interfaces.
          </p>
          <div className="actions">
            <a className="btn btn--primary" href="#work">
              See selected work
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </header>

        <div className="band" aria-hidden="true">
          <div className="band__track">
            <p>{MARQUEE}</p>
            <p>{MARQUEE}</p>
          </div>
        </div>

        <section className="section" aria-labelledby="profile-heading">
          <div className="section__head">
            <div>
              <span className="eyebrow">About</span>
              <h2 id="profile-heading">Profile</h2>
            </div>
          </div>
          <div className="grid">
            <div className="photo card rise">
              {site.photo ? (
                <Image
                  src={site.photo}
                  alt={`Portrait of ${site.name}`}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  priority
                />
              ) : (
                <span className="photo__monogram" aria-hidden="true">
                  {site.initials}
                </span>
              )}
            </div>
            <div className="card card--wide rise">
              <h3>Engineering student building for the web and working with data.</h3>
              <p>
                I am an engineering student at SVIT Vasad, working across web development and data
                analytics. I completed a web development internship at SAM AI Technologies and led
                promotion teams for Prakarsh.
              </p>
              <p>
                My focus is on practical tools: dashboards that answer real questions and browser
                apps that keep things simple and private.
              </p>
              <div className="actions profile__actions">
                <a className="text-link" href="#experience">
                  Experience &amp; skills →
                </a>
                {site.resume && (
                  <a className="text-link" href={site.resume} download>
                    Download résumé ↓
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-label="Highlights">
          <div className="grid">
            {highlights.map(({ value, label }) => (
              <div className="card stat rise" key={label}>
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
        <p className="page-lead">
          Projects spanning data visualisation and browser-based tools. Each one is built to solve a
          concrete problem with a clean, usable interface.
        </p>

        <div className="projects">
          {projects.map((project) => (
            <article className="project rise" key={project.slug}>
              <div className="project__media">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? `${project.name} screenshot`}
                    fill
                    sizes="(max-width: 900px) 100vw, 55vw"
                  />
                ) : (
                  <div className="project__placeholder">
                    <b>{project.name}</b>
                    <span>Screenshot coming soon</span>
                  </div>
                )}
              </div>

              <div className="project__body">
                <span className="eyebrow">{project.kind}</span>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <ul className="project__highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ul className="tags" aria-label="Technologies">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="actions">
                  {project.source && (
                    <a
                      className="btn btn--primary"
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View source ↗
                    </a>
                  )}
                  {project.live && (
                    <a
                      className="btn"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo ↗
                    </a>
                  )}
                </div>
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
          <p className="page-lead">
            Hands-on web development, data analytics, and team leadership across internships and
            campus initiatives.
          </p>
          <div className="roles">
            {roles.map((item) => (
              <article className="card role rise" key={`${item.role}-${item.organisation}`}>
                <div className="role__meta">
                  <h3>{item.role}</h3>
                  <span>· {item.organisation}</span>
                  {item.period && <time>{item.period}</time>}
                </div>
                <p className="role__summary">{item.summary}</p>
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
              <article className="card role rise" key={item.role}>
                <div className="role__meta">
                  <h3>{item.role}</h3>
                  <span>· {item.organisation}</span>
                  {item.period && <time>{item.period}</time>}
                </div>
                <p className="role__summary">{item.summary}</p>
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
              <div className="card skill-group rise" key={group.title}>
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
        <p className="page-lead contact__note">
          I am open to internships and full-time roles in web development and data analytics. The
          fastest way to reach me is email — I usually reply within a couple of days.
        </p>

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
