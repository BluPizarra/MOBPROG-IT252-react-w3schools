import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import headerStyles from './Header.module.css';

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

        <div className={headerStyles.toggleWrapper}>
          <span className={headerStyles.toggleLabel}>
            {state.darkMode ? 'Dark' : 'Light'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={state.darkMode}
            aria-label="Toggle dark mode"
            className={`${headerStyles.slideToggle} ${
              state.darkMode ? headerStyles.slideToggleChecked : ''
            }`}
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          >
            <span className={headerStyles.slideThumb} aria-hidden="true" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
