import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

function HomePage({ profile, navigateTo }) {
  return (
    <section className="hero page-wrap">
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
          <a
            className="button button-dark"
            href="/work"
            onClick={(event) => navigateTo(event, "/work")}
          >
            Explore my work <ArrowDownRight size={17} />
          </a>
          <a
            className="text-link"
            href="/contact"
            onClick={(event) => navigateTo(event, "/contact")}
          >
            Get in touch <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="hero-aside" aria-label="Developer profile">
        <figure className="portrait-card">
          <span className="portrait-label">MEET THE DEVELOPER</span>
          <img
            className="portrait-image"
            src="/images/fredrick-ogbodo.png"
            alt="Fredrick Ogbodo seated at a computer in a training room"
            fetchPriority="high"
          />
          <figcaption className="portrait-caption">
            <span>
              <strong>{profile.name}</strong>
              <span>Backend developer · Abuja, Nigeria</span>
            </span>
            <span className="portrait-mark" aria-hidden="true">FO.</span>
          </figcaption>
        </figure>
        <p className="hero-aside-note">Curious by nature.<br />Practical by design.</p>
      </div>

      <a
        className="scroll-cue"
        href="/about"
        onClick={(event) => navigateTo(event, "/about")}
      >
        <span>DISCOVER MY STORY</span>
        <ArrowRight size={14} />
      </a>
      <span className="hero-coordinate">09°04&apos;N&nbsp; 07°29&apos;E</span>
    </section>
  );
}

export default HomePage;
