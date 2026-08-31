import { useEffect, useState } from 'react';
import SocialLinks from './SocialLinks.jsx';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a className="logo" href="#home" onClick={close}>LOGO</a>

        <button
          className={`menu-button ${open ? 'is-open' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`navbar__menu ${open ? 'is-open' : ''}`}>
          <nav className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={close}>{item.label}</a>
            ))}
          </nav>
          <SocialLinks />
          <a className="outline-button" href="#connect" onClick={close}>Let's Connect</a>
        </div>
      </div>
    </header>
  );
}
