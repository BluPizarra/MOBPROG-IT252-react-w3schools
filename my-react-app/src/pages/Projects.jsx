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
          <h1 style={{ margin: 0, color: 'var(--apc-blue, #1d2b6f)' }}>
            GitHub Repository Showcase
          </h1>
          <p
            style={{
              margin: '0.25rem 0 0',
              color: 'var(--text-muted, #5c636a)',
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
              border: '1px solid #363a3e',
              backgroundColor:
                filter === 'ALL' ? '#363a3e' : 'var(--surface, #ffffff)',
              color: filter === 'ALL' ? '#ecc067' : 'var(--text, #2b2f33)',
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
              border: '1px solid #363a3e',
              backgroundColor:
                filter === 'COMPLETED' ? '#363a3e' : 'var(--surface, #ffffff)',
              color:
                filter === 'COMPLETED' ? '#ecc067' : 'var(--text, #2b2f33)',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Completed Only
          </button>
          {isPending && (
            <span
              style={{
                color: 'var(--apc-gold, #e0a538)',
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
