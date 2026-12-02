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
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import LegacyBadge from './components/LegacyBadge';
import Modal from './components/Modal';
import { ThemeContext, ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));

const PROJECTS = [
  {
    id: 1,
    title: 'APC Shuttle Tracker',
    course: 'MOBPROG',
    techStack: ['React Native', 'Firebase'],
    isCompleted: true,
  },
  {
    id: 2,
    title: 'Makati Cafeteria Queue App',
    course: 'WEBPROG',
    techStack: ['React', 'Node.js'],
    isCompleted: false,
  },
  {
    id: 3,
    title: 'SoCIT Org Portal',
    course: 'SYSARCH',
    techStack: ['React', 'Sass'],
    isCompleted: true,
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
    return PROJECTS.filter((p) => (filter === 'ALL' ? true : p.isCompleted));
  }, [filter]);

  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div
      style={{
        backgroundColor: state.darkMode ? '#071324' : '#f4f7fb',
        color: state.darkMode ? '#eef4fc' : '#142238',
        minHeight: '100vh',
      }}
    >
      <Header />

      <div className="container">
        <LegacyBadge />
      </div>

      <main className="container">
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
                  <div style={{ padding: '2rem', textAlign: 'center', fontWeight: 600 }}>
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

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject}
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
