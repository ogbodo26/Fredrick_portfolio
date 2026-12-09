import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
} from "lucide-react";

const navigation = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

function SectionHeading({ index, title, note }) {
  return (
    <div className="section-heading">
      <div className="section-heading-main">
        <span className="section-index">{index}</span>
        <h2>{title}</h2>
      </div>
      {note && <span className="section-note">{note}</span>}
    </div>
  );
}

function App() {
  const [profile, setProfile] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [formStatus, setFormStatus] = useState({ kind: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/v1/portfolio/", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Portfolio data could not be loaded.");
        return response.json();
      })
      .then(setProfile)
      .catch((error) => {
        if (error.name !== "AbortError") {
          setLoadError("We couldn’t load the portfolio right now. Please refresh to try again.");
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "about", "work", "experience", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [profile]);

  useEffect(() => {
    if (!profile) return undefined;

    function syncFromHash() {
      const sectionId = window.location.hash.slice(1);
      if (!sectionId) return;

      const section = document.getElementById(sectionId);
      if (section) {
        setActiveSection(sectionId);
        window.requestAnimationFrame(() => {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }

    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [profile]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  async function handleContactSubmit(event) {
    event.preventDefault();
    setIsSending(true);
    setFormStatus({ kind: "", message: "" });

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/v1/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        const detail = Object.values(result).flat().join(" ");
        throw new Error(detail || "Your message could not be sent. Please try again.");
      }

      form.reset();
      setFormStatus({ kind: "success", message: "Thanks for reaching out. I’ll be in touch soon." });
    } catch (error) {
      setFormStatus({ kind: "error", message: error.message || "Something went wrong. Please try again." });
    } finally {
      setIsSending(false);
    }
  }

  function navigateTo(event, sectionId) {
    event.preventDefault();
    setActiveSection(sectionId);
    setMenuOpen(false);
    window.history.pushState(null, "", `#${sectionId}`);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (!profile && !loadError) {
    return (
      <main className="loading-screen" aria-live="polite">
        <span className="loading-mark">FO.</span>
        <span>Loading portfolio</span>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="error-screen" role="alert">
        <span className="eyebrow">PORTFOLIO / UNAVAILABLE</span>
        <h1>One moment, please.</h1>
        <p>{loadError}</p>
        <button className="button button-dark" onClick={() => window.location.reload()}>
          Try again <ArrowRight size={16} />
        </button>
      </main>
    );
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={(event) => navigateTo(event, "home")} aria-label="Fredrick Ogbodo, home">
          FO<span>.</span>
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={activeSection === href.slice(1) ? "is-active" : ""}
              onClick={(event) => navigateTo(event, href.slice(1))}
            >
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={(event) => navigateTo(event, "contact")}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main>
        <section className="hero page-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              OPEN TO BACKEND OPPORTUNITIES
            </div>
            <p className="hero-kicker">BACKEND DEVELOPER <span>·</span> ABUJA, NIGERIA</p>
            <h1>
              I build the
              <br />
              <span className="headline-accent">logic behind</span>
              <br />
              the experience.
            </h1>
            <p className="hero-intro">
              I’m {profile.name.split(" ")[0]}, a backend developer focused on
              thoughtful APIs, dependable systems, and useful software.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work" onClick={(event) => navigateTo(event, "work")}>
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a className="text-link" href={`mailto:${profile.email}`}>
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="hero-aside" aria-label="Developer profile">
            <div className="orbit-card">
              <span className="orbit-label">CURRENTLY LEARNING & BUILDING</span>
              <div className="orbit-graphic">
                <span className="orbit orbit-one" />
                <span className="orbit orbit-two" />
                <span className="orbit orbit-three" />
                <span className="orbit-core">FO</span>
                <span className="orbit-chip chip-python">Py</span>
                <span className="orbit-chip chip-django">Dj</span>
                <span className="orbit-chip chip-go">Go</span>
              </div>
              <div className="orbit-caption">
                <span>Building with intention</span>
                <ArrowDownRight size={17} />
              </div>
            </div>
            <p className="hero-aside-note">Curious by nature.<br />Practical by design.</p>
          </div>

          <a className="scroll-cue" href="#about" onClick={(event) => navigateTo(event, "about")}>
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>
          <span className="hero-coordinate">09°04&apos;N&nbsp; 07°29&apos;E</span>
        </section>

        <section className="intro-band" id="about">
          <div className="page-wrap intro-grid">
            <SectionHeading index="01 /" title="A little about me" note="THE PERSON BEHIND THE CODE" />
            <div className="intro-content">
              <p className="intro-statement">
                Good software starts with <span>good foundations.</span>
              </p>
              <p className="body-copy">{profile.summary}</p>
              <div className="intro-meta">
                <span><MapPin size={15} /> {profile.location}</span>
                <a href={`mailto:${profile.email}`}><Mail size={15} /> {profile.email}</a>
                {profile.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone}`}><Phone size={15} /> {phone}</a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="work-section page-wrap" id="work">
          <SectionHeading index="02 /" title="Selected work" note="A FEW THINGS I’VE BEEN WORKING ON" />
          <div className="project-list">
            {profile.projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-topline">
                  <span className="project-number">{project.number}</span>
                  <span className="project-type">BACKEND APPLICATION</span>
                  <a
                    className="project-link-icon"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>
                <div className="project-body">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="project-footer">
                    <div className="tag-list">
                      {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
                    </div>
                    <a className="project-repo" href={project.url} target="_blank" rel="noreferrer">
                      View repository <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <a className="all-projects-link" href={profile.github} target="_blank" rel="noreferrer">
            More on GitHub <ArrowRight size={16} />
          </a>
        </section>

        <section className="skills-section">
          <div className="page-wrap">
            <SectionHeading index="03 /" title="Tools of the trade" note="MY TECHNICAL TOOLKIT" />
            <div className="skills-grid">
              {profile.skills.map((group, index) => (
                <article className="skill-group" key={group.category}>
                  <span className="skill-count">0{index + 1}</span>
                  <h3>{group.category}</h3>
                  <div className="skill-items">
                    {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section page-wrap" id="experience">
          <SectionHeading index="04 /" title="The journey so far" note="EXPERIENCE & GROWTH" />
          <div className="timeline">
            {profile.experience.map((job, index) => (
              <article className="timeline-item" key={`${job.company}-${job.period}`}>
                <div className="timeline-marker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="timeline-content">
                  <div className="timeline-heading">
                    <div>
                      <h3>{job.role}</h3>
                      <p className="timeline-company">{job.company} <span>·</span> {job.location}</p>
                    </div>
                    <span className="timeline-period">{job.period}</span>
                  </div>
                  <ul>
                    {job.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="education-section">
          <div className="page-wrap education-grid">
            <SectionHeading index="05 /" title="Foundations" note="EDUCATION, CERTIFICATIONS & LEADERSHIP" />
            <div className="foundation-content">
              <article className="education-card">
                <span className="eyebrow">EDUCATION <span className="education-period">{profile.education.period}</span></span>
                <h3>{profile.education.degree}</h3>
                <p>{profile.education.institution} · {profile.education.location}</p>
                <span className="education-result">{profile.education.result}</span>
              </article>
              <div className="credential-grid">
                <div className="credential-block">
                  <span className="eyebrow">CERTIFICATIONS</span>
                  {profile.certifications.map((cert) => <p key={cert}>{cert}</p>)}
                </div>
                <div className="credential-block">
                  <span className="eyebrow">LEADERSHIP</span>
                  <p>{profile.leadership}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section page-wrap" id="contact">
          <div className="contact-copy">
            <span className="eyebrow">06 / HAVE A PROJECT IN MIND?</span>
            <h2>Let’s make<br /><span>it work.</span></h2>
            <p>I’m always interested in meaningful projects, fresh ideas, and good conversations.</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email} <ArrowUpRight size={17} />
            </a>
            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <CodeXml size={17} /> GitHub
              </a>
              <a href={`tel:${profile.phones[0]}`} aria-label="Call Fredrick">
                <Phone size={17} /> Call me
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <label>
              <span>Your name</span>
              <input name="name" type="text" placeholder="How should I address you?" maxLength="100" required />
            </label>
            <label>
              <span>Email address</span>
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              <span>Your message</span>
              <textarea name="message" rows="4" maxLength="3000" placeholder="Tell me a little about what you have in mind..." required />
            </label>
            <button className="button button-light" type="submit" disabled={isSending}>
              {isSending ? "Sending..." : "Send message"} <Send size={15} />
            </button>
            <p className={`form-status ${formStatus.kind}`} aria-live="polite">
              {formStatus.message}
            </p>
          </form>
        </section>
      </main>

      <footer className="site-footer page-wrap">
        <a className="wordmark" href="#home" onClick={(event) => navigateTo(event, "home")}>FO<span>.</span></a>
        <span>Designed & built with care by Fredrick Ogbodo</span>
        <a className="back-top" href="#home" onClick={(event) => navigateTo(event, "home")}>Back to top <ArrowUpRight size={14} /></a>
        <span className="footer-year">© {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}

export default App;
