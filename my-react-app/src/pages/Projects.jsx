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
          <h1 style={{ margin: 0, color: 'var(--apc-blue, #7b9be0)' }}>
            GitHub Repository Showcase
          </h1>
          <p
            style={{
              margin: '0.25rem 0 0',
              color: 'var(--text-muted, #8fa6d9)',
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
              border:
                filter === 'ALL' ? '1px solid #b58916' : '1px solid #344cb7',
              backgroundColor:
                filter === 'ALL' ? '#1b2f8a' : 'var(--surface, #000957)',
              color: filter === 'ALL' ? '#d4aa38' : 'var(--text, #dde5f7)',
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
              border:
                filter === 'COMPLETED'
                  ? '1px solid #b58916'
                  : '1px solid #344cb7',
              backgroundColor:
                filter === 'COMPLETED' ? '#1b2f8a' : 'var(--surface, #000957)',
              color:
                filter === 'COMPLETED' ? '#d4aa38' : 'var(--text, #dde5f7)',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Completed Only
          </button>
          {isPending && (
            <span
              style={{
                color: 'var(--apc-gold-text, #d4aa38)',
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
