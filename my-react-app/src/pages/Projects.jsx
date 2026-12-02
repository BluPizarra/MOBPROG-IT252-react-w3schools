import { useCallback, useMemo, useState, useTransition } from 'react';
import Modal from '../components/Modal';
import ProjectCard from '../components/ProjectCard';
import withLogger from '../hoc/withLogger';

const PROJECTS = [
  {
    id: 'shadecoded',
    title: 'Shadecoded',
    category: 'Frontend',
    status: 'Completed',
    year: '2026',
    summary:
      'Interactive UI/UX color and shade exploration web application built with structured layout principles.',
    details:
      'Designed and built for USERDES coursework with responsive grid patterns, clean typography, and accessible contrast exploration.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX'],
    repo: 'https://github.com/BluPizarra',
  },
  {
    id: 'travel-route-planner',
    title: 'Travel Route Planner',
    category: 'Algorithms',
    status: 'Featured',
    year: '2026',
    summary:
      'Graph-based transit and route optimization prototype exploring shortest-path algorithms.',
    details:
      'Models station nodes and weighted route edges to compute efficient paths and visualize step-by-step travel decisions.',
    stack: ['Python', 'Graph Theory', 'Algorithms'],
    repo: 'https://github.com/BluPizarra',
  },
  {
    id: 'travel-journal',
    title: 'Blu Travel & Nightlife Journal',
    category: 'Frontend',
    status: 'Completed',
    year: '2026',
    summary:
      'Responsive travel log showcasing curated destinations, typography hierarchy, and mobile-first layouts.',
    details:
      'Built for WEBPROG activity milestones focusing on semantic HTML structure, custom CSS layouts, and visual storytelling.',
    stack: ['HTML5', 'CSS3', 'Responsive Design'],
    repo: 'https://github.com/BluPizarra',
  },
  {
    id: 'arduino-sequencer',
    title: 'Hardware Sequencer Logic',
    category: 'Embedded',
    status: 'Academic',
    year: '2026',
    summary:
      'Digital logic and Arduino-based step sequencer demonstrating hardware-software interfacing.',
    details:
      'Combines C++ microcontroller timing loops with physical I/O patterns for CompOrg and embedded systems experimentation.',
    stack: ['Arduino', 'C++', 'Digital Logic'],
    repo: 'https://github.com/BluPizarra',
  },
  {
    id: 'mysql-inventory',
    title: 'Relational Schema & Query Suite',
    category: 'Databases',
    status: 'Academic',
    year: '2026',
    summary:
      'Normalized MySQL database schema with views, joins, and data dictionary documentation.',
    details:
      'Enforces referential integrity across normalized entities and includes analytical SQL queries for reporting.',
    stack: ['MySQL', 'ER Modeling', 'SQL'],
    repo: 'https://github.com/BluPizarra',
  },
  {
    id: 'mobprog-react-profile',
    title: 'MOBPROG Personal Profile',
    category: 'Frontend',
    status: 'Active',
    year: '2026',
    summary:
      'Comprehensive React 19 app integrating Router, Suspense, Transitions, Portals, Context, HOCs, and Sass.',
    details:
      'Demonstrates modern functional React alongside a legacy Class Component, CSS Modules, and controlled/uncontrolled form refs.',
    stack: ['React 19', 'Vite', 'React Router', 'Sass'],
    repo: 'https://github.com/BluPizarra/MOBPROG-IT252-react-w3schools',
  },
];

const CATEGORIES = ['All', 'Frontend', 'Databases', 'Algorithms', 'Embedded'];

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState(null);
  const [isPending, startTransition] = useTransition();

  const handleCategoryChange = (category) => {
    startTransition(() => {
      setSelectedCategory(category);
    });
  };

  const handleInspectProject = useCallback((project) => {
    setActiveProject(project);
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.stack.some((item) => item.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div>
            <h1 className="section-title" style={{ fontSize: '1.85rem' }}>
              Projects Showcase
            </h1>
            <p className="section-subtitle">
              Filter by category using React Transitions and click any card to
              inspect details inside a Portal modal.
            </p>
          </div>
          {isPending && (
            <span className="transition-indicator" aria-live="polite">
              Updating filter...
            </span>
          )}
        </div>

        <div className="filter-toolbar">
          <input
            type="search"
            className="search-input"
            aria-label="Search projects"
            placeholder="Search by title or tech stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="filter-pills" role="group" aria-label="Filter by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="sass-card">
            <p style={{ margin: 0 }}>
              No projects match &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
            </p>
          </div>
        ) : (
          <div className="card-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onInspect={handleInspectProject}
              />
            ))}
          </div>
        )}
      </section>

      <Modal
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        title={activeProject ? activeProject.title : ''}
      >
        {activeProject && (
          <div>
            <div className="tag-list" style={{ marginBottom: '0.85rem' }}>
              <span className="tag tag-accent">{activeProject.category}</span>
              <span className="tag">{activeProject.status}</span>
              <span className="tag">{activeProject.year}</span>
            </div>
            <p style={{ marginTop: 0 }}>{activeProject.details}</p>
            <h3 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>
              Technologies Used
            </h3>
            <div className="tag-list" style={{ marginBottom: '1.2rem' }}>
              {activeProject.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
            <div className="btn-group">
              <a
                href={activeProject.repo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                View on GitHub
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setActiveProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

const ProjectsWithLogger = withLogger(Projects, 'ProjectsPage');
export default ProjectsWithLogger;
