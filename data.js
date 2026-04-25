// ─── Global config ────────────────────────────────────────────────────────────
window.WA_NUMBER   = '5493876036672';
window.BRAND_NAME  = 'Excursiones Argentina';
window.ADMIN_PASS  = '123';

// ─── Storage helpers ──────────────────────────────────────────────────────────
window.getStorage = (key, fallback) => {
  try { const v = localStorage.getItem('ea_' + key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
};
window.setStorage = (key, value) => {
  localStorage.setItem('ea_' + key, JSON.stringify(value));
};

// ─── Formatting ───────────────────────────────────────────────────────────────
window.formatPrice = (p) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(p);

window.buildWALink = (title) => {
  const msg = encodeURIComponent(`¡Hola! Me interesa la excursión *"${title}"*. ¿Podrían darme más información y disponibilidad? ¡Gracias!`);
  return `https://wa.me/${window.WA_NUMBER}?text=${msg}`;
};
window.buildWAGeneral = () => {
  const msg = encodeURIComponent('¡Hola! Quisiera obtener información sobre sus excursiones. ¿Podrían ayudarme?');
  return `https://wa.me/${window.WA_NUMBER}?text=${msg}`;
};

// ─── Default data ─────────────────────────────────────────────────────────────
window.DEFAULT_HERO_SLIDES = [
  { id: 1, image: 'https://picsum.photos/seed/noa-hero-a/1920/1080', title: 'Descubrí el Norte Argentino', subtitle: 'Experiencias únicas en Salta y Jujuy' },
  { id: 2, image: 'https://picsum.photos/seed/noa-hero-b/1920/1080', title: 'Paisajes que te dejan sin palabras', subtitle: 'Quebradas, salinas y pueblos mágicos' },
  { id: 3, image: 'https://picsum.photos/seed/noa-hero-c/1920/1080', title: 'Viví la aventura de tu vida', subtitle: 'Con guías expertos del norte argentino' },
  { id: 4, image: 'https://picsum.photos/seed/noa-hero-d/1920/1080', title: '+10 Años creando memorias', subtitle: 'Más de 5.000 viajeros felices' },
];

window.DEFAULT_EXCURSIONS = [
  {
    id: 1, title: 'Quebrada de Humahuaca', category: 'Patrimonio UNESCO', tagline: 'El corazón del norte andino',
    description: 'Recorrido por la majestuosa Quebrada de Humahuaca, declarada Patrimonio de la Humanidad. Visitarás Tilcara, Humahuaca y la mítica Pucará de Tilcara, con sus riquezas arqueológicas y paisajes de colores que cambian con la luz del día.',
    price: 18000, duration: 'Día completo', minPeople: 2, location: 'Jujuy',
    lat: -23.2061, lng: -65.3507,
    photos: ['https://picsum.photos/seed/humahuaca-a/900/600', 'https://picsum.photos/seed/humahuaca-b/900/600'],
    includes: ['Transporte', 'Guía bilingüe', 'Almuerzo típico'], featured: true,
  },
  {
    id: 2, title: 'Cerro de los 7 Colores', category: 'Naturaleza', tagline: 'Un arco iris hecho montaña',
    description: 'Explorá las increíbles formaciones multicolores de Purmamarca, un fenómeno geológico único en el mundo. Recorrida por el Paseo de los Colorados con vistas panorámicas de las siete tonalidades de la montaña andina.',
    price: 12000, duration: 'Medio día', minPeople: 1, location: 'Purmamarca, Jujuy',
    lat: -23.7500, lng: -65.4983,
    photos: ['https://picsum.photos/seed/purmamarca-a/900/600', 'https://picsum.photos/seed/purmamarca-b/900/600'],
    includes: ['Transporte', 'Guía local'], featured: true,
  },
  {
    id: 3, title: 'Salinas Grandes', category: 'Aventura', tagline: 'El espejo del cielo en la tierra',
    description: 'Visitá uno de los salares más grandes de Argentina, ubicado a 3.450 msnm. Un paisaje de blancura infinita que refleja el cielo. Paradas en la Cuesta de Lipán con vistas impresionantes al valle.',
    price: 15000, duration: 'Día completo', minPeople: 2, location: 'Jujuy / Salta',
    lat: -23.6334, lng: -65.9156,
    photos: ['https://picsum.photos/seed/salinas-a/900/600', 'https://picsum.photos/seed/salinas-b/900/600'],
    includes: ['Transporte 4×4', 'Guía', 'Snack regional'], featured: false,
  },
  {
    id: 4, title: 'Valle de Cafayate', category: 'Cultura & Vino', tagline: 'Torrontés, bodegas y quebradas',
    description: 'Recorrido por la Quebrada de Cafayate con sus formaciones rocosas únicas (Anfiteatro, Castillos, Garganta del Diablo), visita a bodegas boutique y degustación del famoso Torrontés de altura.',
    price: 22000, duration: 'Día completo', minPeople: 2, location: 'Cafayate, Salta',
    lat: -26.0723, lng: -65.9736,
    photos: ['https://picsum.photos/seed/cafayate-a/900/600', 'https://picsum.photos/seed/cafayate-b/900/600'],
    includes: ['Transporte', 'Guía', 'Degustación de vinos', 'Almuerzo'], featured: true,
  },
  {
    id: 5, title: 'Tren a las Nubes', category: 'Experiencia Única', tagline: 'El tren que toca el cielo',
    description: 'Una de las experiencias ferroviarias más impresionantes del mundo. El ramal C14 asciende desde Salta hasta el viaducto La Polvorilla a 4.220 msnm, cruzando 29 puentes, 21 túneles y 13 viaductos.',
    price: 35000, duration: 'Día completo', minPeople: 1, location: 'Salta Capital',
    lat: -24.7859, lng: -65.4117,
    photos: ['https://picsum.photos/seed/tren-a/900/600', 'https://picsum.photos/seed/tren-b/900/600'],
    includes: ['Pasaje en tren', 'Guía a bordo', 'Almuerzo'], featured: true,
  },
  {
    id: 6, title: 'Cachi y Valles Calchaquíes', category: 'Naturaleza', tagline: 'El pueblo blanco de los Andes',
    description: 'Atravesando la Cuesta del Obispo llegarás a Cachi, un hermoso pueblo colonial a 2.280 msnm rodeado de cactus cardón. Recorrida por la Plaza 9 de Julio y el Museo Arqueológico.',
    price: 20000, duration: 'Día completo', minPeople: 2, location: 'Cachi, Salta',
    lat: -25.1193, lng: -66.1593,
    photos: ['https://picsum.photos/seed/cachi-a/900/600', 'https://picsum.photos/seed/cachi-b/900/600'],
    includes: ['Transporte 4×4', 'Guía bilingüe', 'Almuerzo regional'], featured: false,
  },
  {
    id: 7, title: 'Iruya: el pueblo perdido', category: 'Aventura', tagline: 'Un paraíso escondido en la montaña',
    description: 'Por caminos de cornisa que cortan el aliento llegarás a Iruya, un pueblo de piedra enclavado a 2.780 msnm. Calles empedradas, iglesia colonial y el silencio absoluto de los Andes.',
    price: 24000, duration: 'Día completo', minPeople: 2, location: 'Iruya, Salta',
    lat: -22.7887, lng: -65.2051,
    photos: ['https://picsum.photos/seed/iruya-a/900/600', 'https://picsum.photos/seed/iruya-b/900/600'],
    includes: ['Transporte 4×4', 'Guía', 'Almuerzo'], featured: false,
  },
  {
    id: 8, title: 'Laguna de los Pozuelos', category: 'Naturaleza', tagline: 'El lago de los flamencos rosados',
    description: 'Visitá esta laguna de la Puna jujeña, reserva de Biósfera y hogar de miles de flamencos rosados. Un paisaje de alta montaña donde el tiempo parece detenerse.',
    price: 19000, duration: 'Día completo', minPeople: 2, location: 'Puna, Jujuy',
    lat: -22.3624, lng: -65.6118,
    photos: ['https://picsum.photos/seed/pozuelos-a/900/600', 'https://picsum.photos/seed/pozuelos-b/900/600'],
    includes: ['Transporte 4×4', 'Guía naturalista', 'Snack'], featured: false,
  },
];

window.DEFAULT_TESTIMONIALS = [
  { id: 1, name: 'María González', city: 'Buenos Aires', rating: 5, text: 'La excursión a Humahuaca fue simplemente mágica. El guía conocía cada rincón y cada historia del lugar. ¡Volvería mil veces!', excursion: 'Quebrada de Humahuaca' },
  { id: 2, name: 'Carlos Méndez', city: 'Rosario', rating: 5, text: 'El Tren a las Nubes es una experiencia de vida. Todo estuvo perfectamente organizado. Los chicos se ocupan de absolutamente todo.', excursion: 'Tren a las Nubes' },
  { id: 3, name: 'Laura Peretti', city: 'Córdoba', rating: 5, text: 'Fuimos a Iruya con toda la familia y fue el punto más alto del viaje. Gracias Excursiones Argentina por esos momentos tan especiales.', excursion: 'Iruya' },
  { id: 4, name: 'Diego Rojas', city: 'Mendoza', rating: 5, text: 'Las Salinas Grandes en el atardecer: no hay palabras para describirlo. Gracias por crear esos momentos que quedan para toda la vida.', excursion: 'Salinas Grandes' },
];

window.DEFAULT_ABOUT = {
  description: 'Somos una empresa con +10 años haciendo realidad los viajes de nuestros clientes por el norte de Argentina. Conocemos cada sendero, cada pueblo y cada historia del NOA. Nuestro compromiso es brindarte una experiencia auténtica, segura y memorable en cada salida.',
};
