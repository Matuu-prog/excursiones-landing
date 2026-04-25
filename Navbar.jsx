const { useState, useEffect } = React;

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="nav-inner">
        <button className="nav-brand" onClick={() => scrollTo('hero')}>
          <span className="brand-gem">◈</span>
          <span>{window.BRAND_NAME}</span>
        </button>
        <div className={`nav-links${menuOpen ? ' open' : ''}`}>
          {[['about','Nosotros'],['catalog','Excursiones'],['testimonials','Testimonios'],['contact','Contacto']].map(([id, label]) => (
            <button key={id} className="nav-link" onClick={() => scrollTo(id)}>{label}</button>
          ))}
          <a href="admin.html" className="nav-link nav-admin">Admin ↗</a>
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(m => !m)} aria-label="Menú">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}

Object.assign(window, { Navbar });
