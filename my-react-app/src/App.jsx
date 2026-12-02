import {
  Suspense,
  lazy,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from 'react';
import { Link, BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import LegacyBadge from './components/LegacyBadge';
import Modal from './components/Modal';
import { ThemeContext, ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));

const CURRENT_YEAR = new Date().getFullYear();

const GITHUB_PROJECTS = [
  {
    id: 1,
    title: 'MOBPROG React W3Schools Lab',
    course: 'MOBPROG-IT252',
    summary:
      'Interactive React.js laboratory and learning hub covering React Hooks, Router, Context, Portals, HOCs, and Sass.',
    techStack: ['React 19', 'Vite', 'React Router', 'Sass'],
    isCompleted: false,
    repoUrl: 'https://github.com/BluPizarra/MOBPROG-IT252-react-w3schools',
    liveUrl: 'https://blupizarra.github.io/MOBPROG-IT252-react-w3schools/',
  },
  {
    id: 2,
    title: 'Shadecoded',
    course: 'USERDES',
    summary:
      'Precision cross-brand foundation shade intelligence prototype designed for User Experience Design.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX'],
    isCompleted: true,
    repoUrl: 'https://github.com/BluPizarra/Shadecoded',
    liveUrl: 'https://blupizarra.github.io/Shadecoded/',
  },
  {
    id: 3,
    title: 'Shadecoded (Bootstrap Edition)',
    course: 'WEBPROG-IT252',
    summary:
      'Cross-brand foundation shade intelligence web system rebuilt using Bootstrap 5.3 components and responsive grid layouts.',
    techStack: ['HTML5', 'Bootstrap 5.3', 'JavaScript'],
    isCompleted: true,
    repoUrl: 'https://github.com/BluPizarra/Shadecoded-Bootstrap',
  },
  {
    id: 4,
    title: 'Blu Travel & Nightlife Journal',
    course: 'WEBPROG-IT252',
    summary:
      'Philippine Travel Escapes and Manila Nightlife responsive multi-section web journal.',
    techStack: ['HTML5', 'CSS3', 'Responsive Design'],
    isCompleted: true,
    repoUrl: 'https://github.com/BluPizarra/Blu-Travel-and-Nightlife-Journal',
  },
  {
    id: 5,
    title: 'Mini Expense Tracker',
    course: 'WEBPROG-IT252',
    summary:
      'Vanilla JavaScript app demonstrating ES6 functions, destructuring, spread syntax, and array methods (.filter, .map, .reduce).',
    techStack: ['HTML5', 'CSS3', 'JavaScript ES6'],
    isCompleted: true,
    repoUrl: 'https://github.com/BluPizarra/Mini-Expense-Tracker',
    liveUrl: 'https://blupizarra.github.io/Mini-Expense-Tracker/',
  },
  {
    id: 6,
    title: 'Profile Card Portfolio (Act 2)',
    course: 'WEBPROG-IT252',
    summary:
      'Responsive 3-page personal portfolio website built with HTML5, CSS Box Model, Flexbox, and a custom slate-blue palette.',
    techStack: ['HTML5', 'CSS3', 'Flexbox'],
    isCompleted: true,
    repoUrl: 'https://github.com/BluPizarra/Profile_Card_Act2',
  },
  {
    id: 7,
    title: 'Travel Route Planner',
    course: 'DASTRUC',
    summary:
      "Transit route optimization tool built in Python using Dijkstra's Algorithm and weighted Graph Data Structures.",
    techStack: ['Python', 'Graph Data Structure', "Dijkstra's Algorithm"],
    isCompleted: true,
    repoUrl: 'https://github.com/BluPizarra/DASTRUC-Travel-Route-Planner',
  },
  {
    id: 8,
    title: 'WasteNotApp',
    course: 'OOPROG',
    summary:
      'Food inventory and expiry tracker application built in Java to help monitor perishable items and reduce waste.',
    techStack: ['Java', 'OOP', 'Inventory Management'],
    isCompleted: true,
    repoUrl: 'https://github.com/BluPizarra/WasteNotApp',
  },
  {
    id: 9,
    title: '5x5 Electronic Parol LED Sequencer',
    course: 'COMPORG',
    summary:
      'Hardware LED matrix display sequencer built with Arduino Uno and 74xx TTL logic for Computer Organization Finals.',
    techStack: ['Arduino Uno', 'C++', '74xx TTL Logic', 'CSS'],
    isCompleted: true,
    repoUrl: 'https://github.com/BluPizarra/finals-comporg',
  },
  {
    id: 10,
    title: 'Antigravity CLI Statusline',
    course: 'Open Source Tooling',
    summary:
      'Cross-platform real-time status line renderer for Google Antigravity CLI across Windows, macOS, and Linux.',
    techStack: ['Shell', 'PowerShell', 'Cross-Platform CLI'],
    isCompleted: true,
    repoUrl: 'https://github.com/BluPizarra/antigravity-cli-statusline',
  },
];

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    document.title = state.darkMode
      ? 'Bludylan Cyrus Pizarra | APC Portfolio (Dark)'
      : 'Bludylan Cyrus Pizarra | APC Portfolio (Light)';
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return GITHUB_PROJECTS.filter((p) =>
      filter === 'ALL' ? true : p.isCompleted
    );
  }, [filter]);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div className="app-shell">
      <Header />

      <div className="container">
        <LegacyBadge />
      </div>

      <main className="app-main container">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                projects={filteredProjects}
                filter={filter}
                isPending={isPending}
                onFilterChange={handleFilterChange}
                onSelectProject={handleSelectProject}
              />
            }
          />
          <Route
            path="/projects"
            element={
              <Projects
                projects={filteredProjects}
                filter={filter}
                isPending={isPending}
                onFilterChange={handleFilterChange}
                onSelectProject={handleSelectProject}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense
                fallback={
                  <div
                    style={{
                      padding: '2rem',
                      textAlign: 'center',
                      fontWeight: 600,
                    }}
                  >
                    Loading Contact Form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-title">Bludylan Cyrus Pizarra</span>
            <span className="footer-sub">
              BS Information Technology &bull; Asia Pacific College &bull;
              Magallanes, Makati City
            </span>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
            <a
              href="https://github.com/BluPizarra"
              target="_blank"
              rel="noreferrer"
            >
              GitHub (@BluPizarra)
            </a>
          </nav>
        </div>

        <div className="footer-bottom">
          &copy; {CURRENT_YEAR} Bludylan Cyrus Pizarra &bull; Built
          with React, Vite &amp; Sass
        </div>
      </footer>

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
