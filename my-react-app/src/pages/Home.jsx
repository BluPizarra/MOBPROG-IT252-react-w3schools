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
          border: '1px solid var(--border, #cdd9ea)',
          borderLeft: '5px solid #003366',
          borderRadius: '12px',
          padding: '1.75rem',
          boxShadow: '0 6px 18px rgba(0, 34, 68, 0.08)',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            padding: '0.25rem 0.7rem',
            borderRadius: '999px',
            backgroundColor: '#003366',
            color: '#f2a900',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          Personal Profile &bull; @BluPizarra
        </span>

        <h1 style={{ margin: '0 0 0.6rem', fontSize: '1.9rem', color: 'var(--apc-blue, #003366)' }}>
          Bludylan Cyrus Pizarra
        </h1>

        <p style={{ margin: '0 0 1.25rem', color: 'var(--text, #142238)', maxWidth: '68ch' }}>
          2nd Year BS Information Technology student at Asia Pacific College in
          Magallanes, Makati City. Focused on React frontend architecture,
          relational databases, UI/UX design, and practical systems development.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link
            to="/projects"
            style={{
              backgroundColor: '#003366',
              color: '#f2a900',
              padding: '0.6rem 1.1rem',
              borderRadius: '8px',
              fontWeight: 700,
            }}
          >
            Explore All Projects
          </Link>
          <Link
            to="/contact"
            style={{
              backgroundColor: '#f2a900',
              color: '#002244',
              padding: '0.6rem 1.1rem',
              borderRadius: '8px',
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
          <h2 style={{ margin: 0, color: 'var(--apc-blue, #003366)' }}>
            Academic Projects
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onFilterChange('ALL')}
              style={{
                padding: '0.45rem 0.9rem',
                borderRadius: '6px',
                border: '1px solid #003366',
                backgroundColor: filter === 'ALL' ? '#003366' : 'transparent',
                color: filter === 'ALL' ? '#f2a900' : 'var(--text, #142238)',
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
                borderRadius: '6px',
                border: '1px solid #003366',
                backgroundColor: filter === 'COMPLETED' ? '#003366' : 'transparent',
                color: filter === 'COMPLETED' ? '#f2a900' : 'var(--text, #142238)',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Completed Only
            </button>
            {isPending && (
              <span style={{ color: '#f2a900', fontWeight: 700, fontSize: '0.9rem' }}>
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
