import SectionHeading from "../components/SectionHeading.jsx";

function ExperiencePage({ profile }) {
  return (
    <section className="experience-section page-wrap">
      <SectionHeading index="01 /" title="The journey so far" note="EXPERIENCE & GROWTH" />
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
  );
}

export default ExperiencePage;
