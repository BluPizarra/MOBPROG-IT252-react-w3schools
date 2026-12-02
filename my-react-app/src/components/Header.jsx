import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import styles from './Header.module.css';

function Header({ onNavigateWithTransition, isNavigating }) {
  const { theme, accent, toggleTheme, setAccent } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (event, path) => {
    setMenuOpen(false);
    if (onNavigateWithTransition) {
      event.preventDefault();
      onNavigateWithTransition(path);
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brandGroup}>
          <span className={styles.avatar} aria-hidden="true">
            BP
          </span>
          <div className={styles.brandText}>
            <span className={styles.brandName}>Bludylan Cyrus Pizarra</span>
            <span className={styles.brandRole}>
              BS IT Student • Personal Profile
              {isNavigating ? ' (Switching...)' : ''}
            </span>
          </div>
        </div>

        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <div
          className={`${styles.navWrapper} ${
            menuOpen ? styles.navWrapperOpen : ''
          }`}
        >
          <nav className={styles.nav} aria-label="Main navigation">
            <NavLink
              to="/"
              end
              onClick={(e) => handleLinkClick(e, '/')}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.activeLink : ''}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/projects"
              onClick={(e) => handleLinkClick(e, '/projects')}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.activeLink : ''}`
              }
            >
              Projects
            </NavLink>
          </nav>

          <div className={styles.controls}>
            <label htmlFor="accent-picker" className="sr-only">
              Accent color
            </label>
            <select
              id="accent-picker"
              aria-label="Accent color theme"
              className={styles.accentSelect}
              value={accent}
              onChange={(e) => setAccent(e.target.value)}
            >
              <option value="slate">Slate</option>
              <option value="indigo">Indigo</option>
              <option value="teal">Teal</option>
            </select>

            <button
              type="button"
              className={styles.themeBtn}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
