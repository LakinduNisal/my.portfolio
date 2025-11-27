import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logo}>LN</Link>

        <div className={styles.desktopMenu}>
          <Link to="/" className={styles.navLink}>Home</Link>
          <Link to="/about" className={styles.navLink}>About</Link>
          <Link to="/projects" className={styles.navLink}>Projects</Link>
          <Link to="/contact" className={styles.navLink}>Contact</Link>
          <button onClick={toggleTheme} className={styles.themeBtn}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div className={styles.mobileControls}>
          <button onClick={toggleTheme} className={styles.themeBtn}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={toggleMenu} className={styles.menuBtn}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`${styles.mobileMenu} ${isOpen ? styles.open : ''}`}>
          <Link to="/" onClick={toggleMenu} className={styles.mobileNavLink}>Home</Link>
          <Link to="/about" onClick={toggleMenu} className={styles.mobileNavLink}>About</Link>
          <Link to="/projects" onClick={toggleMenu} className={styles.mobileNavLink}>Projects</Link>
          <Link to="/contact" onClick={toggleMenu} className={styles.mobileNavLink}>Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
