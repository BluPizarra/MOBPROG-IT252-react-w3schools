import { memo } from 'react';

function ProjectCard({ project, onInspect }) {
  return (
    <article className="sass-card project-card">
      <div>
        <div className="project-card-top">
          <span className="project-category">{project.category}</span>
          <span className="tag tag-accent">{project.status}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.summary}</p>
      </div>

      <div>
        <div className="tag-list" style={{ marginBottom: '0.9rem' }}>
          {project.stack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <span className="legacy-badge-meta">{project.year}</span>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onInspect(project)}
          >
            Inspect Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(ProjectCard);
