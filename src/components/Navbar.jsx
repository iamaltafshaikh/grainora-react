
import { useState } from 'react';
import { Menu, X, Wheat } from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <span className="brand-icon">
          <Wheat size={25} />
        </span>
        <span>
          <strong>GRAINORA</strong>
          <small>FOODS & GRAINS</small>
        </span>
      </a>

      <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a
          href="#contact"
          className="nav-cta"
          onClick={() => setMenuOpen(false)}
        >
          Get in Touch
        </a>
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </header>
  );
}

export default Navbar;
