
"use client";

function CyberBackground() {
  const matrixColumns = [
    "010010101101001011",
    "101101001010110010",
    "010101101001011010",
    "110010101101001101",
    "001011010110100101",
    "101001101010011010",
  ];

  const symbols = ["{ }", "</>", "01", "0101", "=>", "[ ]"];

  return (
    <div className="cyber-background" aria-hidden="true">
      {/* Digital grid */}
      <div className="cyber-grid" />

      {/* Matrix code rain */}
      <div className="matrix-rain">
        {matrixColumns.map((code, index) => (
          <span
            className={`matrix-column matrix-column-${index + 1}`}
            key={index}
          >
            {code.split("").map((char, i) => (
              <span key={i}>{char}</span>
            ))}
          </span>
        ))}
      </div>

      {/* Floating code symbols */}
      <div className="cyber-symbols">
        {symbols.map((symbol, index) => (
          <span className={`cyber-symbol symbol-${index + 1}`} key={index}>
            {symbol}
          </span>
        ))}
      </div>

      {/* Floating particles */}
      <div className="cyber-particles">
        {Array.from({ length: 14 }).map((_, index) => (
          <span className={`particle particle-${index + 1}`} key={index} />
        ))}
      </div>

      {/* Circuit board lines */}
      <div className="circuit-lines">
        <span className="circuit circuit-1" />
        <span className="circuit circuit-2" />
        <span className="circuit circuit-3" />
        <span className="circuit circuit-4" />
      </div>

      {/* Scanning laser */}
      <div className="cyber-scanner" />
    </div>
  );
}





import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Instagram, Rocket } from "lucide-react";
import { experiences, profile, projects } from "@/data/portfolio";

const sections = [
  { id: "home", label: "HOME", number: "01" },
  { id: "about", label: "ABOUT", number: "02" },
  { id: "experience", label: "EXPERIENCE", number: "03" },
  { id: "projects", label: "PROJECTS", number: "04" },
  { id: "contact", label: "CONTACT", number: "05" },
];

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<(typeof projects)[number] | null>(null);

  // SECTION OBSERVER
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.55 },
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // MODAL SCROLL LOCK + ESCAPE
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProject]);

  // NAVIGATION
  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  // OPEN PROJECT
  const openProject = (project: (typeof projects)[number]) => {
    setSelectedProject(project);
  };

  // CLOSE PROJECT
  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
  <main className="portfolio-main">
    <CyberBackground />
      {/* NAVBAR */}
      <header className="topbar">
        <button
          className="brand"
          onClick={() => goTo("home")}
          aria-label="Kembali ke home"
        >
          <span className="brand-mark">{"<"}</span> PORTFOLIO
          <span className="brand-mark">_</span>
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Buka navigasi"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

        <nav
          className={menuOpen ? "navigation navigation-open" : "navigation"}
          aria-label="Navigasi utama"
        >
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => goTo(section.id)}
              className={
                active === section.id ? "nav-link active" : "nav-link"
              }
            >
              <span>{section.number}</span> {section.label}
            </button>
          ))}
        </nav>

        <div className="status">
          <i /> AVAILABLE FOR WORK
        </div>
      </header>

      {/* SIDE PROGRESS */}
      <div className="side-progress" aria-label="Progress halaman">
        {sections.map((section) => (
          <button
            key={section.id}
            className={
              active === section.id ? "progress-dot active" : "progress-dot"
            }
            onClick={() => goTo(section.id)}
            aria-label={`Ke halaman ${section.number}: ${section.label}`}
            title={section.label}
          />
        ))}
      </div>

      {/* HOME */}
      <section id="home" className="page-section hero-section">
        <div className="hero-grid" />

        <div className="section-index">
          <span>01</span> / 05 — INTRODUCTION
        </div>

        <div className="hero-content">
          <p className="eyebrow">HELLO WORLD, I&apos;M</p>

          <h1>
            WELCOME TO
            <br />
            <span>MY PORTFOLIO</span>
            <b className="cursor">_</b>
          </h1>

          <div className="hero-bottom">
            <div>
  <p className="hero-description">
    {profile.name}
    <br />
    <span>{profile.role}</span>
  </p>

  <div className="cv-actions">
    <a href="/cv-edgar-nadhif.pdf"
       target="_blank"
       rel="noopener noreferrer">
      VIEW CV ↗
    </a>

    <a href="/cv-edgar-nadhif.pdf" download>
      DOWNLOAD CV ↓
    </a>
  </div>
</div>

            <button className="text-link" onClick={() => goTo("about")}>
              EXPLORE MORE <span>↘</span>
            </button>
          </div>
        </div>

        <div className="portrait-wrap">
          <div className="portrait-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile.jpg"
              alt="Foto profil"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement?.classList.add(
                  "portrait-fallback",
                );
              }}
            />

            <div className="portrait-placeholder">
              <span className="placeholder-icon">[ + ]</span>
              <span>YOUR PHOTO</span>
              <small>public/profile.jpg</small>
            </div>

            <span className="frame-corner corner-tl" />
            <span className="frame-corner corner-br" />
          </div>

          <p className="portrait-caption">
            FIG 01. — THE DEVELOPER
          </p>
        </div>

        <div className="hero-footer">
          <span>SCROLL TO EXPLORE</span>
          <span>↓</span>
          <span>EST. 2025 — {profile.location.toUpperCase()}</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="page-section content-section">
        <div className="about-rocket" aria-hidden="true">
  <Rocket size={65} strokeWidth={1} />
  <span className="rocket-trail" />
</div>
        <div className="section-index">
          <span>02</span> / 05 — WHO AM I
        </div>

        <div className="section-heading">
          <p className="eyebrow">A LITTLE INTRODUCTION</p>
          <h2>
            ABOUT <span>ME.</span>
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-number">
            {"{"}
            <br />
            &nbsp; ME
            <br />
            {"}"}
          </div>

          <div className="about-copy">
            <p className="lead">{profile.about}</p>

            <div className="about-meta">
              <div>
                <span className="meta-label">NAME</span>
                <strong>{profile.name}</strong>
              </div>

              <div>
                <span className="meta-label">ROLE</span>
                <strong>{profile.role}</strong>
              </div>

              <div>
                <span className="meta-label">BASED IN</span>
                <strong>{profile.location}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="skills-block">
          <p className="eyebrow">TECH STACK / TOOLS I USE</p>

          <div className="skills-list">
            {profile.skills.map((skill) => (
              <span className="skill-chip" key={skill}>
                {skill}
                <b>↗</b>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="page-section content-section">
        <div className="section-index">
          <span>03</span> / 05 — THE JOURNEY
        </div>

        <div className="section-heading">
          <p className="eyebrow">WHERE I&apos;VE BEEN</p>
          <h2>
            EXPERI<span>ENCE.</span>
          </h2>
        </div>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <article
              className="experience-item"
              key={`${item.company}-${item.period}`}
            >
              <span className="experience-number">
                0{index + 1}
              </span>

              <div className="experience-main">
                <p className="experience-period">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="experience-company">
                  @ {item.company}
                </p>
                <p className="experience-description">
                  {item.description}
                </p>
              </div>

              <span className="experience-arrow">↗</span>
            </article>
          ))}
        </div>

        <p className="section-footnote">
          // EVERY EXPERIENCE IS A NEW COMMIT.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="page-section content-section">
        <div className="section-index">
          <span>04</span> / 05 — SELECTED WORKS
        </div>

        <div className="section-heading">
          <p className="eyebrow">THINGS I&apos;VE BUILT</p>
          <h2>
            MY <span>PROJECTS.</span>
          </h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
              onClick={() => openProject(project)}
              role="button"
              tabIndex={0}
              aria-label={`Lihat detail ${project.name}`}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openProject(project);
                }
              }}
            >
              <div className="project-card-top">
                <span>PROJECT_{project.number}</span>
                <span>↗</span>
              </div>

              <div className="project-visual">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.image} alt={project.name} />
              </div>

              <p className="project-type">{project.type}</p>
              <p className="project-period">{project.period}</p>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                className="project-link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
                onClick={(event) => event.stopPropagation()}
              >
                VIEW SOURCE CODE <span>↗</span>
              </a>

              <div className="project-card-hint">
                CLICK TO EXPLORE PROJECT ↗
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="page-section contact-section">
        <div className="section-index">
          <span>05</span> / 05 — LET&apos;S CONNECT
        </div>

        <div className="contact-content">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            LET&apos;S
            <br />
            <span>CONNECT.</span>
          </h2>

          <p className="contact-copy">
            I'm open to discussing new projects, creative ideas,
      collaborations, and opportunities. Feel free to reach
      out through any of the channels below.
          </p>

          <a className="email-link" href={`mailto:${profile.email}`}>
            {profile.email}
            <span>↗</span>
          </a>

          
  
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={28} />
              <span>GITHUB ↗</span>
            </a>

            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={28} />
              <span>LINKEDIN ↗</span>
            </a>

            <a href={profile.instagram} target="_blank" rel="noreferrer">
              <Instagram size={28} />
              <span>INSTAGRAM ↗</span>
            </a>

            <a href={`mailto:${profile.email}`}>
              <Mail size={28} />
              <span>EMAIL ↗</span>
            </a>
          </div>
        </div>


        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>DESIGNED & BUILT WITH NEXT.JS</span>
          <button onClick={() => goTo("home")}>
            BACK TO TOP ↑
          </button>
        </footer>
      </section>

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={closeProject}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="detail-header">
              <span>
                PROJECT_{selectedProject.number} / DETAILS
              </span>

              <button
                className="detail-close"
                onClick={closeProject}
                aria-label="Close project details"
              >
                ✕
              </button>
            </div>

            {/* PROJECT TITLE */}
            <div className="detail-hero">
              <p className="eyebrow">
                {selectedProject.type}
              </p>

              <h2 id="detail-title">
                {selectedProject.name}
                <span>.</span>
              </h2>

              <p className="project-period">
                {selectedProject.period}
              </p>
            </div>

            {/* PROJECT INFORMATION */}
            <div className="detail-grid">
              <div className="detail-description">
                <p className="eyebrow">
                  01 / ABOUT THIS PROJECT
                </p>

                <p>{selectedProject.fullDescription}</p>

                <p className="eyebrow highlights-title">
                  02 / KEY FEATURES
                </p>

                <ul className="detail-highlights">
                  {selectedProject.highlights.map((item, index) => (
                    <li key={index}>
                      <span>↗</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="detail-sidebar">
                <p className="eyebrow">TECH STACK</p>

                <div className="detail-stack">
                  {selectedProject.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="detail-github"
                >
                  VIEW GITHUB REPOSITORY ↗
                </a>
              </aside>
            </div>

            {/* PROJECT GALLERY */}
            <div className="detail-gallery">
              <p className="eyebrow">
                03 / PROJECT GALLERY
              </p>

              <div className="detail-gallery-grid">
                {selectedProject.gallery.map((photo, index) => (
                  <div
                    className="detail-gallery-item"
                    key={`${photo}-${index}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt={`${selectedProject.name} screenshot ${index + 1}`}
                    />

                    <span>
                      IMAGE_0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="detail-footer">
              <span>
                END OF PROJECT_{selectedProject.number}
              </span>

              <button onClick={closeProject}>
                CLOSE WINDOW ↑
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
