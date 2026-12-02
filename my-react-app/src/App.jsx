import { Suspense, lazy, useEffect, useState, useTransition } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import Header from './components/Header';
import { ThemeProvider, useTheme } from './context/ThemeContext';

const HomePage = lazy(() => import('./pages/Home'));
const ProjectsPage = lazy(() => import('./pages/Projects'));

function AppLayout() {
  const { compactMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isPending, startTransition] = useTransition();
  const [routeVisits, setRouteVisits] = useState(1);

  useEffect(() => {
    const pageLabel = location.pathname === '/projects' ? 'Projects' : 'Profile';
    document.title = `Bludylan Cyrus Pizarra | ${pageLabel}`;
  }, [location.pathname]);

  const handleNavigateWithTransition = (path) => {
    if (path === location.pathname) return;
    setRouteVisits((count) => count + 1);
    startTransition(() => {
      navigate(path);
    });
  };

  return (
    <div className={`app-shell ${compactMode ? 'compact' : ''}`}>
      <Header
        onNavigateWithTransition={handleNavigateWithTransition}
        isNavigating={isPending}
      />

      <main className="main-content">
        <Suspense
          fallback={
            <div className="suspense-fallback" role="status">
              Loading view...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="app-footer">
        Bludylan Cyrus Pizarra • MOBPROG-IT252 Personal Profile • Route views:{' '}
        {routeVisits}
      </footer>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
