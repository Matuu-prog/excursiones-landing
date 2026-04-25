const { useState, useEffect, useRef, useCallback } = React;

// ── Leaflet Map ────────────────────────────────────────────────────────────────
function LeafletMap({ lat, lng, label }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !window.L) return;
    if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; }
    const map = window.L.map(containerRef.current, { zoomControl: true, scrollWheelZoom: false })
      .setView([lat, lng], 13);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
    }).addTo(map);
    const icon = window.L.divIcon({
      className: '',
      html: `<div style="background:#c9a86c;width:14px;height:14px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.5)"></div>`,
      iconSize: [14, 14], iconAnchor: [7, 7],
    });
    window.L.marker([lat, lng], { icon }).addTo(map).bindPopup(`<b>${label}</b>`).openPopup();
    setTimeout(() => map.invalidateSize(), 200);
    mapRef.current = map;
    return () => { if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; } };
  }, [lat, lng]);

  return <div ref={containerRef} style={{ height: '260px', width: '100%', borderRadius: '8px', overflow: 'hidden' }} />;
}

// ── Photo Gallery ──────────────────────────────────────────────────────────────
function Gallery({ photos }) {
  const [idx, setIdx] = useState(0);
  if (!photos?.length) return null;
  return (
    <div className="gallery">
      <div className="gallery-main" style={{ backgroundImage: `url(${photos[idx]})` }} />
      {photos.length > 1 && (
        <div className="gallery-thumbs">
          {photos.map((p, i) => (
            <button key={i} className={`gallery-thumb${i === idx ? ' active' : ''}`}
              style={{ backgroundImage: `url(${p})` }} onClick={() => setIdx(i)} />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Excursion Modal ────────────────────────────────────────────────────────────
function ExcursionModal({ exc, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-panel">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-body">
          <div className="modal-left">
            <Gallery photos={exc.photos} />
            <div className="modal-map-wrap">
              <p className="modal-map-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
                {exc.location}
              </p>
              <LeafletMap lat={exc.lat} lng={exc.lng} label={exc.title} />
            </div>
          </div>
          <div className="modal-right">
            <span className="exc-badge">{exc.category}</span>
            <h2 className="modal-title">{exc.title}</h2>
            <p className="modal-tagline">{exc.tagline}</p>
            <p className="modal-desc">{exc.description}</p>

            <div className="modal-meta">
              {[
                { icon: '⏱', label: exc.duration },
                { icon: '👥', label: `Mín. ${exc.minPeople} ${exc.minPeople === 1 ? 'persona' : 'personas'}` },
                { icon: '📍', label: exc.location },
              ].map(({ icon, label }) => (
                <div key={label} className="meta-item"><span>{icon}</span><span>{label}</span></div>
              ))}
            </div>

            {exc.includes?.length > 0 && (
              <div className="modal-includes">
                <p className="includes-title">Incluye</p>
                <ul>{exc.includes.map((inc, i) => (
                  <li key={i}><span className="check">✓</span>{inc}</li>
                ))}</ul>
              </div>
            )}

            <div className="modal-footer">
              <div className="modal-price">
                <span className="price-from">desde</span>
                <span className="price-value">{window.formatPrice(exc.price)}</span>
                <span className="price-per">/ persona</span>
              </div>
              <a className="btn-gold btn-wa" href={window.buildWALink(exc.title)} target="_blank" rel="noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.858L.057 23.804a.5.5 0 0 0 .61.635l6.155-1.616A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.933 0-3.754-.537-5.306-1.47l-.38-.225-3.934 1.033 1.04-3.794-.247-.392A9.956 9.956 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                Reservar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Excursion Card ─────────────────────────────────────────────────────────────
function ExcursionCard({ exc, onOpen }) {
  return (
    <article className="exc-card" onClick={() => onOpen(exc)}>
      <div className="exc-img" style={{ backgroundImage: `url(${exc.photos?.[0]})` }}>
        {exc.featured && <span className="exc-featured">Destacada</span>}
        <span className="exc-category">{exc.category}</span>
      </div>
      <div className="exc-body">
        <h3 className="exc-title">{exc.title}</h3>
        <p className="exc-tagline">{exc.tagline}</p>
        <p className="exc-desc">{exc.description.slice(0, 110)}…</p>
        <div className="exc-meta-row">
          <span className="exc-location">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
            {exc.location}
          </span>
          <span className="exc-duration">⏱ {exc.duration}</span>
        </div>
        <div className="exc-footer">
          <div className="exc-price">
            <span className="from">desde</span>
            <span className="amount">{window.formatPrice(exc.price)}</span>
          </div>
          <button className="btn-card">Ver detalle →</button>
        </div>
      </div>
    </article>
  );
}

// ── Catalog Section ────────────────────────────────────────────────────────────
function CatalogSection() {
  const [excursions] = useState(() => window.getStorage('excursions', window.DEFAULT_EXCURSIONS));
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('Todas');

  const categories = ['Todas', ...Array.from(new Set(excursions.map(e => e.category)))];
  const visible = filter === 'Todas' ? excursions : excursions.filter(e => e.category === filter);

  return (
    <section className="catalog-section" id="catalog">
      <div className="section-header">
        <p className="section-eyebrow">Nuestras salidas</p>
        <h2 className="section-title">Catálogo de Excursiones</h2>
        <p className="section-sub">Cada ruta, una historia. Elegí tu próxima aventura en el NOA.</p>
      </div>

      <div className="filter-bar">
        {categories.map(cat => (
          <button key={cat} className={`filter-btn${filter === cat ? ' active' : ''}`} onClick={() => setFilter(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div className="exc-grid">
        {visible.map(exc => (
          <ExcursionCard key={exc.id} exc={exc} onOpen={setSelected} />
        ))}
      </div>

      {selected && <ExcursionModal exc={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

Object.assign(window, { CatalogSection, ExcursionCard, ExcursionModal, LeafletMap });
