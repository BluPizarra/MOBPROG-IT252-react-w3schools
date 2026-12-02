import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import headerStyles from './Header.module.css';

const SunIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const MoonIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const Header = () => {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <nav className={headerStyles.navbar} aria-label="Main navigation">
      <div className={headerStyles.brand}>Bludylan Cyrus Pizarra | APC</div>

      <div className={headerStyles.navLinks}>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        <button
          type="button"
          role="switch"
          aria-checked={state.darkMode}
          aria-label={state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className={`${headerStyles.slideToggle} ${
            state.darkMode ? headerStyles.slideToggleChecked : ''
          }`}
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
        >
          <span className={headerStyles.trackIcon} aria-hidden="true">
            <SunIcon size={12} />
          </span>
          <span className={headerStyles.trackIcon} aria-hidden="true">
            <MoonIcon size={12} />
          </span>
          <span className={headerStyles.slideThumb} aria-hidden="true">
            {state.darkMode ? <MoonIcon size={13} /> : <SunIcon size={13} />}
          </span>
        </button>
      </div>
    </nav>
  );
};

export default Header;
