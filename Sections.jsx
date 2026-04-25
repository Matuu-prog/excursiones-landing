const { useState, useRef } = React;

// ── About ──────────────────────────────────────────────────────────────────────
function AboutSection() {
  const about = window.getStorage('about', window.DEFAULT_ABOUT);
  const stats = [
    { value: '+10', label: 'Años de experiencia' },
    { value: '+5K', label: 'Viajeros felices' },
    { value: '8+', label: 'Destinos del NOA' },
    { value: '100%', label: 'Guías certificados' },
  ];
  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        <div className="about-left">
          <p className="section-eyebrow">Quiénes somos</p>
          <h2 className="section-title">Expertos del Norte Argentino</h2>
          <p className="about-desc">{about.description}</p>
          <a className="btn-gold" href={window.buildWAGeneral()} target="_blank" rel="noreferrer">Hablá con nosotros</a>
        </div>
        <div className="about-right">
          <div className="stats-grid">
            {stats.map(({ value, label }) => (
              <div className="stat-card" key={label}>
                <span className="stat-value">{value}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ───────────────────────────────────────────────────────────────
function TestimonialsSection() {
  const items = window.getStorage('testimonials', window.DEFAULT_TESTIMONIALS);
  const [active, setActive] = useState(0);

  const stars = (n) => Array.from({ length: 5 }, (_, i) => (
    <span key={i} style={{ color: i < n ? '#c9a86c' : '#3a3530' }}>★</span>
  ));

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="section-header">
        <p className="section-eyebrow">Lo que dicen nuestros viajeros</p>
        <h2 className="section-title">Testimonios</h2>
      </div>
      <div className="testi-grid">
        {items.map((t, i) => (
          <div key={t.id} className={`testi-card${i === active ? ' active-card' : ''}`}
            onClick={() => setActive(i)}>
            <div className="testi-stars">{stars(t.rating)}</div>
            <p className="testi-text">"{t.text}"</p>
            <div className="testi-author">
              <div className="testi-avatar">{t.name.charAt(0)}</div>
              <div>
                <p className="testi-name">{t.name}</p>
                <p className="testi-meta">{t.city} · {t.excursion}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Contact Form ───────────────────────────────────────────────────────────────
function ContactForm() {
  const excursions = window.getStorage('excursions', window.DEFAULT_EXCURSIONS);
  const [form, setForm] = useState({ name: '', email: '', phone: '', excursion: '', message: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Requerido';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido';
    if (!form.message.trim()) e.message = 'Requerido';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const excName = form.excursion || 'consulta general';
    const parts = [
      `Hola! Mi nombre es *${form.name}*.`,
      form.excursion ? `Me interesa la excursión *"${excName}"*.` : 'Quiero hacer una consulta general.',
      form.phone ? `Mi teléfono es ${form.phone}.` : '',
      form.message ? `Mensaje: ${form.message}` : '',
      `Mi email: ${form.email}`,
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${window.WA_NUMBER}?text=${encodeURIComponent(parts)}`, '_blank');
    setSent(true);
  };

  const field = (id, label, type = 'text', extra = {}) => (
    <div className="form-field" key={id}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id} type={type} value={form[id]}
        onChange={e => { set(id, e.target.value); setErrors(er => ({ ...er, [id]: '' })); }}
        className={errors[id] ? 'error' : ''} {...extra}
      />
      {errors[id] && <span className="field-error">{errors[id]}</span>}
    </div>
  );

  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <div className="contact-left">
          <p className="section-eyebrow">Escribinos</p>
          <h2 className="section-title">¿Listo para partir?</h2>
          <p className="contact-desc">Completá el formulario y te respondemos a la brevedad por WhatsApp.</p>
          <div className="contact-info">
            <div className="info-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a86c" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.4 18.9a19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>{window.WA_NUMBER.replace('549','0')}</span>
            </div>
            <div className="info-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a86c" strokeWidth="2"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              <span>Salta y Jujuy, Argentina</span>
            </div>
          </div>
        </div>
        <div className="contact-right">
          {sent ? (
            <div className="form-success">
              <span className="success-icon">✓</span>
              <h3>¡Mensaje enviado!</h3>
              <p>Te redirigimos a WhatsApp. ¡Nos vemos pronto en el NOA!</p>
              <button className="btn-gold" onClick={() => setSent(false)}>Nueva consulta</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate={true}>
              <div className="form-row">
                {field('name', 'Nombre completo *', 'text', { placeholder: 'Tu nombre' })}
                {field('email', 'Email *', 'email', { placeholder: 'tu@email.com' })}
              </div>
              <div className="form-row">
                {field('phone', 'Teléfono', 'tel', { placeholder: '+54 387 ...' })}
                <div className="form-field">
                  <label htmlFor="excursion">Excursión de interés</label>
                  <select id="excursion" value={form.excursion} onChange={e => set('excursion', e.target.value)}>
                    <option value="">— Seleccioná una —</option>
                    {excursions.map(exc => <option key={exc.id} value={exc.title}>{exc.title}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="message">Mensaje *</label>
                <textarea id="message" rows="4" value={form.message}
                  placeholder="¿En qué fecha viajás? ¿Cuántas personas?"
                  onChange={e => { set('message', e.target.value); setErrors(er => ({ ...er, message: '' })); }}
                  className={errors.message ? 'error' : ''}
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>
              <button type="submit" className="btn-gold btn-full">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.858L.057 23.804a.5.5 0 0 0 .61.635l6.155-1.616A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.933 0-3.754-.537-5.306-1.47l-.38-.225-3.934 1.033 1.04-3.794-.247-.392A9.956 9.956 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                Enviar por WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────────
function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
  };
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-gem">◈</span>
          <span className="footer-name">{window.BRAND_NAME}</span>
          <p className="footer-tagline">Expertos en el norte argentino desde hace más de 10 años.</p>
        </div>
        <div className="footer-links">
          <p className="footer-col-title">Navegación</p>
          {[['about','Nosotros'],['catalog','Excursiones'],['testimonials','Testimonios'],['contact','Contacto']].map(([id, label]) => (
            <button key={id} className="footer-link" onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </div>
        <div className="footer-contact">
          <p className="footer-col-title">Contacto directo</p>
          <a href={window.buildWAGeneral()} target="_blank" rel="noreferrer" className="footer-wa-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.858L.057 23.804a.5.5 0 0 0 .61.635l6.155-1.616A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.933 0-3.754-.537-5.306-1.47l-.38-.225-3.934 1.033 1.04-3.794-.247-.392A9.956 9.956 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
            Escribinos al WhatsApp
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 {window.BRAND_NAME}. Todos los derechos reservados.</p>
        <a href="admin.html" className="footer-admin-link">Panel Admin →</a>
      </div>
    </footer>
  );
}

// ── WhatsApp FAB ───────────────────────────────────────────────────────────────
function WhatsAppFAB() {
  const [visible, setVisible] = useState(false);
  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a href={window.buildWAGeneral()} target="_blank" rel="noreferrer"
      className={`wa-fab${visible ? ' visible' : ''}`} aria-label="WhatsApp">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.858L.057 23.804a.5.5 0 0 0 .61.635l6.155-1.616A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.933 0-3.754-.537-5.306-1.47l-.38-.225-3.934 1.033 1.04-3.794-.247-.392A9.956 9.956 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
    </a>
  );
}

Object.assign(window, { AboutSection, TestimonialsSection, ContactForm, Footer, WhatsAppFAB });
