// Plantillas por rubro: textos de ejemplo, colores y funciones recomendadas.
const H = (a, c, sab, dom) => [0, 1, 2, 3, 4].map(() => ({ a, c, x: false }))
  .concat([{ a: sab?.[0] || a, c: sab?.[1] || c, x: !sab }, { a: dom?.[0] || a, c: dom?.[1] || c, x: !dom }]);

export const RUBROS = {
  restaurante: {
    nombre: 'Restaurante', color: '#E4572E', fuente: 'amigable', tema: 'claro',
    recomendadas: ['catalogo', 'carrito', 'reservas', 'galeria', 'opiniones', 'horario', 'ubicacion', 'pagos', 'redes', 'flotante'],
    eslogan: 'Sazón casera, porciones generosas', descripcion: 'Pide desde tu celular y te lo llevamos, o reserva tu mesa para comer con nosotros.',
    catalogoTitulo: 'Nuestra carta',
    catalogo: [{ n: 'Lomo saltado', d: 'Con papas fritas y arroz', p: 32 }, { n: 'Ceviche clásico', d: 'Pescado del día, leche de tigre', p: 35 }, { n: 'Ají de gallina', d: 'Con arroz y huevo', p: 26 }, { n: 'Chicha morada 1 L', d: 'Hecha en casa', p: 12 }],
    reservaTexto: 'Reserva tu mesa y te confirmamos por WhatsApp en minutos.',
    opiniones: [{ n: 'María G.', t: 'El lomo saltado está buenazo y llegó calientito.', e: 5 }, { n: 'Jorge R.', t: 'Buena atención y precios justos. Volveré.', e: 5 }],
    horario: H('12:00', '22:00', ['12:00', '23:00'], ['12:00', '17:00']),
    faq: [{ q: '¿Hacen delivery?', a: 'Sí, en la zona. Haz tu pedido desde la carta y te confirmamos el costo de envío.' }],
  },
  tienda: {
    nombre: 'Tienda / ropa', color: '#2F5BEA', fuente: 'moderna', tema: 'claro',
    recomendadas: ['catalogo', 'carrito', 'galeria', 'opiniones', 'pagos', 'faq', 'redes', 'flotante'],
    eslogan: 'Ropa de calidad, directo de fábrica', descripcion: 'Elige tus prendas, arma tu pedido y lo coordinamos por WhatsApp. Envíos a todo Lima.',
    catalogoTitulo: 'Catálogo',
    catalogo: [{ n: 'Polo oversize', d: 'Algodón pima · S a XL', p: 45 }, { n: 'Casaca denim', d: 'Azul clásico', p: 120 }, { n: 'Jogger cargo', d: 'Negro y beige', p: 79 }, { n: 'Gorra bordada', d: 'Talla única', p: 35 }],
    opiniones: [{ n: 'Lucía P.', t: 'La tela es buenísima y llegó al día siguiente.', e: 5 }],
    horario: H('10:00', '19:00', ['10:00', '20:00'], null),
    faq: [{ q: '¿Hacen envíos?', a: 'Sí, a todo Lima en 24 a 48 horas y a provincias por agencia.' }, { q: '¿Puedo cambiar una prenda?', a: 'Sí, dentro de los 7 días con su etiqueta.' }],
  },
  belleza: {
    nombre: 'Barbería / salón', color: '#1F1F24', fuente: 'elegante', tema: 'oscuro',
    recomendadas: ['servicios', 'reservas', 'galeria', 'opiniones', 'horario', 'ubicacion', 'pagos', 'redes', 'flotante'],
    eslogan: 'Tu mejor versión empieza aquí', descripcion: 'Cortes, barba y tratamientos con cita. Separa tu turno en segundos.',
    servicios: [{ n: 'Corte clásico', d: 'Lavado y peinado incluidos', p: 'S/ 30' }, { n: 'Corte + barba', d: 'Perfilado con toalla caliente', p: 'S/ 45' }, { n: 'Tinte', d: 'Consulta el color en tienda', p: 'desde S/ 60' }],
    reservaTexto: 'Elige tu día y hora. Te confirmamos tu turno por WhatsApp.',
    opiniones: [{ n: 'Diego M.', t: 'El mejor fade que me han hecho. Puntuales con la cita.', e: 5 }],
    horario: H('10:00', '20:00', ['09:00', '21:00'], ['10:00', '15:00']),
  },
  salud: {
    nombre: 'Consultorio', color: '#0F9D8A', fuente: 'moderna', tema: 'claro',
    recomendadas: ['servicios', 'reservas', 'opiniones', 'horario', 'ubicacion', 'faq', 'contacto', 'flotante'],
    eslogan: 'Atención cercana y profesional', descripcion: 'Agenda tu cita en línea y recibe la confirmación por WhatsApp.',
    servicios: [{ n: 'Consulta general', d: 'Evaluación completa', p: 'S/ 80' }, { n: 'Control', d: 'Seguimiento de tratamiento', p: 'S/ 50' }],
    reservaTexto: 'Elige el día y la hora de tu cita.',
    opiniones: [{ n: 'Rosa T.', t: 'Muy amables y explican todo con paciencia.', e: 5 }],
    horario: H('08:00', '18:00', ['08:00', '13:00'], null),
    faq: [{ q: '¿Atienden con seguro?', a: 'Consúltanos por WhatsApp con el nombre de tu seguro.' }],
  },
  servicios: {
    nombre: 'Servicios / oficios', color: '#F29F05', fuente: 'moderna', tema: 'claro',
    recomendadas: ['servicios', 'galeria', 'opiniones', 'ubicacion', 'faq', 'contacto', 'redes', 'flotante'],
    eslogan: 'Trabajos garantizados a domicilio', descripcion: 'Cuéntanos qué necesitas y te enviamos un presupuesto sin costo.',
    servicios: [{ n: 'Instalaciones eléctricas', d: 'Tomacorrientes, luminarias, tableros', p: 'Cotiza gratis' }, { n: 'Gasfitería', d: 'Fugas, griferías y desagües', p: 'Cotiza gratis' }, { n: 'Pintura', d: 'Interiores y exteriores', p: 'por m²' }],
    opiniones: [{ n: 'Carlos V.', t: 'Llegaron a la hora y dejaron todo limpio.', e: 5 }],
    horario: H('08:00', '18:00', ['08:00', '14:00'], null),
    faq: [{ q: '¿Cobran por la visita?', a: 'La visita para cotizar es gratis dentro de la zona.' }],
  },
  bodega: {
    nombre: 'Bodega / minimarket', color: '#1E8E3E', fuente: 'amigable', tema: 'claro',
    recomendadas: ['catalogo', 'carrito', 'horario', 'ubicacion', 'pagos', 'flotante'],
    eslogan: 'Todo lo que necesitas, a una cuadra', descripcion: 'Haz tu pedido por aquí y te lo llevamos o pasas a recoger.',
    catalogoTitulo: 'Productos',
    catalogo: [{ n: 'Arroz 5 kg', p: 21.9 }, { n: 'Aceite 1 L', p: 9.5 }, { n: 'Leche (six pack)', p: 24 }, { n: 'Pan (10 un.)', p: 3 }],
    horario: H('07:00', '22:00', ['07:00', '22:00'], ['08:00', '14:00']),
  },
  otro: {
    nombre: 'Otro', color: '#6C4CE0', fuente: 'moderna', tema: 'claro',
    recomendadas: ['servicios', 'galeria', 'opiniones', 'contacto', 'redes', 'flotante'],
    eslogan: 'Lo que hacemos, bien hecho', descripcion: 'Conoce lo que ofrecemos y escríbenos para cotizar.',
    servicios: [{ n: 'Servicio principal', d: 'Describe aquí lo que ofreces', p: '' }],
    horario: H('09:00', '18:00', null, null),
  },
};

export function nuevaConfig(rubro = 'restaurante', nombre = '') {
  const r = RUBROS[rubro] || RUBROS.otro;
  const f = {};
  r.recomendadas.forEach(k => (f[k] = true));
  return {
    rubro, nombre: nombre || '', eslogan: r.eslogan, descripcion: r.descripcion,
    whatsapp: '', direccion: '', referencia: '', logo: '', portada: '',
    color: r.color, tema: r.tema, fuente: r.fuente, f,
    catalogoTitulo: r.catalogoTitulo || 'Nuestros productos',
    catalogo: structuredClone(r.catalogo || []), servicios: structuredClone(r.servicios || []),
    reservaTexto: r.reservaTexto || '', galeria: [], opiniones: structuredClone(r.opiniones || []),
    horario: structuredClone(r.horario), pagos: { yape: '', plin: '', titular: '' },
    faq: structuredClone(r.faq || []), redes: { instagram: '', tiktok: '', facebook: '' },
  };
}
