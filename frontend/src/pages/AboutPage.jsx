import { Mail, MapPin, Phone } from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

function AboutPage({ profile }) {
  return (
    <>
      <section className="intro-band">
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

      <section className="skills-section">
        <div className="page-wrap">
          <SectionHeading index="02 /" title="Tools of the trade" note="MY TECHNICAL TOOLKIT" />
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

      <section className="education-section">
        <div className="page-wrap education-grid">
          <SectionHeading index="03 /" title="Foundations" note="EDUCATION, CERTIFICATIONS & LEADERSHIP" />
          <div className="foundation-content">
            <article className="education-card">
              <span className="eyebrow">
                EDUCATION <span className="education-period">{profile.education.period}</span>
              </span>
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
    </>
  );
}

export default AboutPage;
