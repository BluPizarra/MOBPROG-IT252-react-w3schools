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
          backgroundColor: 'var(--surface, #001840)',
          border: '1px solid var(--border, #102a71)',
          borderTop: '4px solid #f5c400',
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
            backgroundColor: '#102a71',
            color: '#ffdc5f',
            border: '1px solid #f5c400',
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
            color: 'var(--apc-heading, #ffdc5f)',
          }}
        >
          Bludylan Cyrus Pizarra
        </h1>

        <p
          style={{
            margin: '0 0 1.25rem',
            color: 'var(--text, #fffdf0)',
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
              backgroundColor: '#102a71',
              color: '#fffdf0',
              padding: '0.6rem 1.15rem',
              borderRadius: '7px',
              fontWeight: 700,
              border: '1px solid #ffdc5f',
            }}
          >
            Explore All Projects
          </Link>
          <Link
            to="/contact"
            style={{
              backgroundColor: '#f5c400',
              color: '#001840',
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
          <h2 style={{ margin: 0, color: 'var(--apc-heading, #ffdc5f)' }}>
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
                  filter === 'ALL'
                    ? '1px solid #f5c400'
                    : '1px solid var(--border, #d5def0)',
                backgroundColor:
                  filter === 'ALL' ? '#102a71' : 'var(--surface, #ffffff)',
                color: filter === 'ALL' ? '#ffdc5f' : 'var(--text, #001840)',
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
                    ? '1px solid #f5c400'
                    : '1px solid var(--border, #d5def0)',
                backgroundColor:
                  filter === 'COMPLETED' ? '#102a71' : 'var(--surface, #ffffff)',
                color:
                  filter === 'COMPLETED' ? '#ffdc5f' : 'var(--text, #001840)',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Completed Only
            </button>
            {isPending && (
              <span
                style={{
                  color: 'var(--apc-gold, #f5c400)',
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
