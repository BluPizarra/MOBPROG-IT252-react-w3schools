import { useState } from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import LegacyBadge from '../components/LegacyBadge';
import Modal from '../components/Modal';
import { useTheme } from '../context/ThemeContext';
import withLogger from '../hoc/withLogger';

const SKILL_GROUPS = [
  {
    title: 'Frontend & Web Architecture',
    items: ['React', 'Vite', 'JavaScript (ES6+)', 'HTML5', 'CSS3 / Sass'],
  },
  {
    title: 'Databases & Backend',
    items: ['MySQL', 'Python', 'Java', 'Node.js', 'REST Concepts'],
  },
  {
    title: 'Hardware & Workflow',
    items: ['Arduino', 'C++', 'Git & GitHub', 'Figma', 'UI/UX Design'],
  },
];

function Home() {
  const [bioModalOpen, setBioModalOpen] = useState(false);
  const { theme, accent, compactMode, toggleCompact, resetPreferences } =
    useTheme();

  return (
    <div>
      <section className="profile-banner" aria-labelledby="profile-heading">
        <div>
          <span className="profile-eyebrow">Personal Profile • @BluPizarra</span>
          <h1 id="profile-heading" className="profile-title">
            Bludylan Cyrus Pizarra
          </h1>
          <p className="profile-subtitle">
            2nd Year BS Information Technology student at Asia Pacific College
            in Metro Manila, Philippines. Focused on modern frontend engineering,
            relational database design, interactive UI/UX, and embedded hardware
            systems.
          </p>
          <div className="btn-group">
            <Link to="/projects" className="btn btn-primary">
              Explore Projects
            </Link>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setBioModalOpen(true)}
            >
              Open Profile Bio (Portal)
            </button>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-box">
            <span className="stat-value">BS IT</span>
            <span className="stat-label">Asia Pacific College</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">2nd Year</span>
            <span className="stat-label">SOCIT Undergraduate</span>
          </div>
          <div className="stat-box">
            <span className="stat-value" style={{ textTransform: 'capitalize' }}>
              {theme} / {accent}
            </span>
            <span className="stat-label">Active Context Theme</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">Metro Manila</span>
            <span className="stat-label">Philippines</span>
          </div>
        </div>
      </section>

      <section className="section">
        <LegacyBadge
          role="BS Information Technology • 2nd Year"
          institution="Asia Pacific College"
          initialEndorsements={5}
        />
      </section>

      <section className="section" aria-labelledby="skills-heading">
        <div className="section-header">
          <div>
            <h2 id="skills-heading" className="section-title">
              Technical Toolbelt
            </h2>
            <p className="section-subtitle">
              Core languages, frameworks, and tools used across coursework and
              personal builds.
            </p>
          </div>
          <div className="btn-group">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={toggleCompact}
            >
              {compactMode ? 'Standard Spacing' : 'Compact Spacing'}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={resetPreferences}
            >
              Reset Theme Reducer
            </button>
          </div>
        </div>

        <div className="card-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.title} className="sass-card">
              <h3 className="project-title" style={{ marginTop: 0 }}>
                {group.title}
              </h3>
              <div className="tag-list">
                {group.items.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="sr-only">
          Contact Form
        </h2>
        <ContactForm />
      </section>

      <Modal
        isOpen={bioModalOpen}
        onClose={() => setBioModalOpen(false)}
        title="About Bludylan Cyrus Pizarra"
      >
        <p style={{ marginTop: 0 }}>
          I bridge software engineering, relational database management,
          user-centric interface design, and embedded hardware architectures.
        </p>
        <ul style={{ paddingLeft: '1.2rem', marginBottom: '1rem' }}>
          <li>Institution: Asia Pacific College (APC), SOCIT</li>
          <li>Program: Bachelor of Science in Information Technology</li>
          <li>Course Lab: MOBPROG-IT252 React Architecture</li>
          <li>GitHub: github.com/BluPizarra</li>
        </ul>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setBioModalOpen(false)}
        >
          Done Reading
        </button>
      </Modal>
    </div>
  );
}

const HomeWithLogger = withLogger(Home, 'HomePage');
export default HomeWithLogger;
