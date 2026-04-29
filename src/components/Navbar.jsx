import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const NAV_LINKS = [
  { label: 'Services', href: '/services', page: '/services' },
  { label: 'Process',  href: '/process',  page: '/process'  },
  { label: 'Team',     href: '/team',     page: '/team'     },
  { label: 'About',    href: '/about',    page: '/about'    },
  { label: 'FAQ',      href: '/faq',      page: '/faq'      },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const handleNav = (e, path) => {
    e.preventDefault();
    setMenuOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="/" className="navbar__logo" onClick={e => handleNav(e, '/')}>
          <img src="/logo.png" alt="RootX" className="navbar__logo-img" />
        </a>

        <ul className="navbar__links">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className={location.pathname === link.page ? 'navbar__link--active' : ''}
                onClick={e => handleNav(e, link.page)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/contact"
              className={`navbar__cta ${location.pathname === '/contact' ? 'navbar__cta--active' : ''}`}
              onClick={e => handleNav(e, '/contact')}
            >
              Get a Quote →
            </a>
          </li>
        </ul>

        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`navbar__mobile-menu ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(link => (
          <a
            key={link.href}
            href={link.href}
            className={location.pathname === link.page ? 'navbar__link--active' : ''}
            onClick={e => handleNav(e, link.page)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="/contact"
          style={{ color: 'var(--amber)' }}
          onClick={e => handleNav(e, '/contact')}
        >
          Get a Quote →
        </a>
      </div>
    </>
  );
}
