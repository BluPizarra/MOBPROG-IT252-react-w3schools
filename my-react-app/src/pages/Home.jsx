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
          backgroundColor: 'var(--surface, #ffffff)',
          border: '1px solid var(--border, #dce1e7)',
          borderTop: '3px solid #e0a538',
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
            backgroundColor: '#363a3e',
            color: '#ecc067',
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
            color: 'var(--apc-blue, #1d2b6f)',
          }}
        >
          Bludylan Cyrus Pizarra
        </h1>

        <p
          style={{
            margin: '0 0 1.25rem',
            color: 'var(--text, #2b2f33)',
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
              backgroundColor: '#1d2b6f',
              color: '#ffffff',
              padding: '0.6rem 1.15rem',
              borderRadius: '7px',
              fontWeight: 700,
            }}
          >
            Explore All Projects
          </Link>
          <Link
            to="/contact"
            style={{
              backgroundColor: '#e0a538',
              color: '#232629',
              padding: '0.6rem 1.15rem',
              borderRadius: '7px',
              fontWeight: 700,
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
          <h2 style={{ margin: 0, color: 'var(--apc-blue, #1d2b6f)' }}>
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
                border: '1px solid #363a3e',
                backgroundColor:
                  filter === 'ALL' ? '#363a3e' : 'var(--surface, #ffffff)',
                color: filter === 'ALL' ? '#ecc067' : 'var(--text, #2b2f33)',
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
    </div>
  );
};

export default Home;
