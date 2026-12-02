import ProjectCard from '../components/ProjectCard';
import withLogger from '../hoc/withLogger';

const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const Projects = ({
  projects,
  filter,
  isPending,
  onFilterChange,
  onSelectProject,
}) => {
  return (
    <section>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.25rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h1 style={{ margin: 0, color: 'var(--apc-blue, #344cb7)' }}>
            GitHub Repository Showcase
          </h1>
          <p
            style={{
              margin: '0.25rem 0 0',
              color: 'var(--text-muted, #4a5b87)',
            }}
          >
            Coursework, frontend systems, algorithms, CLI tools, and hardware
            builds from @BluPizarra.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            onClick={() => onFilterChange('ALL')}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '7px',
              border: '1px solid #344cb7',
              backgroundColor:
                filter === 'ALL' ? '#000957' : 'var(--surface, #ffffff)',
              color: filter === 'ALL' ? '#ffeb00' : 'var(--text, #000957)',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            All Projects
          </button>
          <button
            type="button"
            onClick={() => onFilterChange('COMPLETED')}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '7px',
              border: '1px solid #344cb7',
              backgroundColor:
                filter === 'COMPLETED' ? '#000957' : 'var(--surface, #ffffff)',
              color:
                filter === 'COMPLETED' ? '#ffeb00' : 'var(--text, #000957)',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Completed Only
          </button>
          {isPending && (
            <span
              style={{
                color: 'var(--apc-soft, #577bc1)',
                fontWeight: 700,
                fontSize: '0.9rem',
              }}
            >
              Filtering...
            </span>
          )}
        </div>
      </div>

      <div className="project-grid">
        {projects.map((proj) => (
          <LoggedProjectCard
            key={proj.id}
            {...proj}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
