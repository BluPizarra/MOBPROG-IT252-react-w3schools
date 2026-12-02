import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import withLogger from '../hoc/withLogger';

const LoggedProjectCard = withLogger(ProjectCard, 'FeaturedProjectCard');

const Home = ({
  projects,
  filter,
  isPending,
  onFilterChange,
  onSelectProject,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <section
        style={{
          backgroundColor: 'var(--surface, #000957)',
          border: '1px solid var(--border, #1b2d80)',
          borderTop: '4px solid #b58916',
          borderRadius: '10px',
          padding: '1.75rem',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            padding: '0.25rem 0.75rem',
            borderRadius: '999px',
            backgroundColor: '#030724',
            color: '#d4aa38',
            border: '1px solid #b58916',
            fontSize: '0.77rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          Personal Profile &bull; @BluPizarra
        </span>

        <h1
          style={{
            margin: '0 0 0.6rem',
            fontSize: '1.9rem',
            color: 'var(--apc-blue, #7b9be0)',
          }}
        >
          Bludylan Cyrus Pizarra
        </h1>

        <p
          style={{
            margin: '0 0 1.25rem',
            color: 'var(--text, #dde5f7)',
            maxWidth: '68ch',
          }}
        >
          2nd Year BS Information Technology student at Asia Pacific College in
          Magallanes, Makati City. Focused on frontend engineering, relational
          databases, UI/UX design, algorithmic problem solving, and embedded
          hardware architectures.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link
            to="/projects"
            style={{
              backgroundColor: '#1b2f8a',
              color: '#dde5f7',
              padding: '0.6rem 1.15rem',
              borderRadius: '7px',
              fontWeight: 700,
              border: '1px solid #577bc1',
            }}
          >
            Explore All Projects
          </Link>
          <Link
            to="/contact"
            style={{
              backgroundColor: '#030724',
              color: '#d4aa38',
              padding: '0.6rem 1.15rem',
              borderRadius: '7px',
              fontWeight: 700,
              border: '1px solid #b58916',
            }}
          >
            Connect with Me
          </Link>
        </div>
      </section>

      <section>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <h2 style={{ margin: 0, color: 'var(--apc-blue, #7b9be0)' }}>
            GitHub Projects
          </h2>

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
              All ({projects.length})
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
    </div>
  );
};

export default Home;
