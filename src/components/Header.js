import React, { useState } from 'react';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'lectura', label: 'Lectura' },
  { id: 'lunar', label: 'Fase lunar' },
  { id: 'zodiacal', label: 'Signo zodiacal' },
  { id: 'cartas', label: 'Las cartas' },
  { id: 'contacto', label: 'Contacto' },
];

const Header = ({ currentPage, setCurrentPage }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigateTo = (page) => {
    setCurrentPage(page);
    setMenuOpen(false);
    window.setTimeout(() => {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }, 0);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button type="button" className="brand-button" onClick={() => navigateTo('inicio')} aria-label="Ir al inicio de El Tarot Astral de Tim">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>El Tarot Astral de Tim</span>
        </button>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
          <span className="menu-icon" aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
        </button>

        <nav id="primary-navigation" className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={currentPage === item.id ? 'nav-link is-active' : 'nav-link'}
                  aria-current={currentPage === item.id ? 'page' : undefined}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;