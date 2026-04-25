const { useState, useEffect, useRef } = React;

function HeroSlider() {
  const slides = window.getStorage('heroSlides', window.DEFAULT_HERO_SLIDES);
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    if (animating || idx === current) return;
    setAnimating(true);
    setPrev(current);
    setCurrent(idx);
    setTimeout(() => { setPrev(null); setAnimating(false); }, 800);
  };

  const next = () => goTo((current + 1) % slides.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 5500);
    return () => clearInterval(timerRef.current);
  }, [current, slides.length]);

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      {slides.map((slide, i) => (
        <div
          key={slide.id || i}
          className={`hero-slide${i === current ? ' active' : ''}${i === prev ? ' exiting' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-eyebrow">Noroeste Argentino · Salta &amp; Jujuy</p>
        <h1 className="hero-title">{slides[current]?.title}</h1>
        <p className="hero-subtitle">{slides[current]?.subtitle}</p>
        <div className="hero-actions">
          <button className="btn-gold" onClick={scrollToCatalog}>Ver Excursiones</button>
          <a className="btn-outline" href={window.buildWAGeneral()} target="_blank" rel="noreferrer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.858L.057 23.804a.5.5 0 0 0 .61.635l6.155-1.616A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.933 0-3.754-.537-5.306-1.47l-.38-.225-3.934 1.033 1.04-3.794-.247-.392A9.956 9.956 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
            Consultá ahora
          </a>
        </div>
      </div>
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button key={i} className={`dot${i === current ? ' active' : ''}`} onClick={() => goTo(i)} aria-label={`Slide ${i+1}`} />
        ))}
      </div>
      <button className="hero-scroll-arrow" onClick={scrollToCatalog} aria-label="Scroll">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
      </button>
    </section>
  );
}

Object.assign(window, { HeroSlider });
