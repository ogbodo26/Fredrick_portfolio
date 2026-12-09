import { ArrowRight, ArrowUpRight } from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

function WorkPage({ profile }) {
  return (
    <section className="work-section page-wrap">
      <SectionHeading index="01 /" title="Selected work" note="A FEW THINGS I’VE BEEN WORKING ON" />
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
  );
}

export default WorkPage;
