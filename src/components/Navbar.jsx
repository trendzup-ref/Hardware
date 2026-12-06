import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import ButtonLabel from './ButtonLabel';

const links = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/#about' },
  { label: 'Pages', href: '/#products' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-nav">
      <nav className="nav-inner" aria-label="Main navigation">
        <Link className="wordmark" to="/" onClick={closeMenu}>Hardware</Link>
        <div className={`nav-links${menuOpen ? ' open' : ''}`}>
          {links.map(({ label, href }) => (
            <Link key={label} to={href} onClick={closeMenu}><ButtonLabel>{label}</ButtonLabel></Link>
          ))}
          <div className="mobile-actions">
            {user
              ? <Link className="lime-button" to="/dashboard" onClick={closeMenu}><ButtonLabel>My account</ButtonLabel></Link>
              : <Link className="lime-button" to="/login" onClick={closeMenu}><ButtonLabel>Login</ButtonLabel></Link>}
          </div>
        </div>
        <div className="nav-actions">
          {user ? (
            <Link className="lime-button" to="/dashboard"><ButtonLabel>My account</ButtonLabel></Link>
          ) : (
            <Link className="lime-button" to="/login"><ButtonLabel>Login</ButtonLabel></Link>
          )}
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
