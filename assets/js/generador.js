// BVR Studio · Generador de páginas
// Convierte la configuración (JSON) que arma el usuario en el código HTML completo de su página.
// Todo texto del usuario pasa por esc() y toda URL/imagen se valida: nunca se inserta HTML del usuario.

export const VERSION = 1;

export const FUENTES = {
  moderna:  { nombre: 'Moderna',  d: 'Bricolage Grotesque', b: 'Inter',
    files: [['Bricolage Grotesque', 800, 'bricolage-grotesque-latin-800-normal'], ['Bricolage Grotesque', 700, 'bricolage-grotesque-latin-700-normal'],
            ['Inter', 400, 'inter-latin-400-normal'], ['Inter', 600, 'inter-latin-600-normal'], ['Inter', 700, 'inter-latin-700-normal']] },
  elegante: { nombre: 'Elegante', d: 'Fraunces', b: 'Inter',
    files: [['Fraunces', 700, 'fraunces-latin-700-normal'], ['Fraunces', 600, 'fraunces-latin-600-normal'],
            ['Inter', 400, 'inter-latin-400-normal'], ['Inter', 600, 'inter-latin-600-normal'], ['Inter', 700, 'inter-latin-700-normal']] },
  amigable: { nombre: 'Amigable', d: 'Baloo 2', b: 'Nunito',
    files: [['Baloo 2', 800, 'baloo-2-latin-800-normal'], ['Baloo 2', 700, 'baloo-2-latin-700-normal'],
            ['Nunito', 400, 'nunito-latin-400-normal'], ['Nunito', 700, 'nunito-latin-700-normal']] },
};

export const FUNCIONES = [
  ['catalogo',  'Catálogo o carta',        'Tus productos o platos con foto y precio'],
  ['carrito',   'Pedidos por WhatsApp',    'Carrito de compras: el pedido te llega a tu WhatsApp'],
  ['servicios', 'Servicios',               'Lo que ofreces, con descripción y precio'],
  ['reservas',  'Reservas y citas',        'El cliente elige día, hora y te escribe por WhatsApp'],
  ['galeria',   'Galería de fotos',        'Muestra tu local, trabajos o productos'],
  ['opiniones', 'Opiniones de clientes',   'Reseñas con estrellas'],
  ['horario',   'Horario de atención',     'Muestra si estás abierto ahora mismo'],
  ['ubicacion', 'Ubicación',               'Dirección con botón a Google Maps y Waze'],
  ['pagos',     'Pagos con Yape y Plin',   'Tu número para pagar, con botón de copiar'],
  ['faq',       'Preguntas frecuentes',    'Respuestas a lo que más te preguntan'],
  ['contacto',  'Formulario de contacto',  'Te escriben desde la página a tu WhatsApp'],
  ['redes',     'Redes sociales',          'Instagram, TikTok y Facebook'],
  ['flotante',  'Botón flotante de WhatsApp', 'Siempre visible en la esquina'],
];

export const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

/* ---------- utilidades seguras ---------- */
export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const txt = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, max);
const okColor = c => /^#[0-9a-fA-F]{6}$/.test(c || '');
const okImg = s => typeof s === 'string' && s.length < 400000 && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(s);
const okTime = t => /^([01]\d|2[0-3]):[0-5]\d$/.test(t || '');
const digits = (s, max = 15) => String(s ?? '').replace(/\D/g, '').slice(0, max);
const handle = s => String(s ?? '').trim().replace(/^https?:\/\/[^/]+\//i, '').replace(/^@/, '').replace(/[/?#].*$/, '').replace(/[^A-Za-z0-9._-]/g, '').slice(0, 40);
const precio = p => { const n = Number(String(p ?? '').replace(',', '.')); return isFinite(n) && n >= 0 && n < 1e7 ? Math.round(n * 100) / 100 : null; };

export function slugify(s, max = 40) {
  return String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' y ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, max).replace(/-+$/, '');
}

/* Limpia y limita la configuración: se usa antes de generar y antes de guardar. */
export function limpiar(c = {}) {
  const f = c.f || {};
  const lista = (arr, max, fn) => (Array.isArray(arr) ? arr : []).slice(0, max).map(fn);
  const h = Array.isArray(c.horario) ? c.horario : [];
  const out = {
    v: VERSION,
    rubro: txt(c.rubro, 20),
    nombre: txt(c.nombre, 60) || 'Mi negocio',
    eslogan: txt(c.eslogan, 140),
    descripcion: txt(c.descripcion, 420),
    whatsapp: digits(c.whatsapp, 15),
    direccion: txt(c.direccion, 140),
    referencia: txt(c.referencia, 140),
    logo: okImg(c.logo) ? c.logo : '',
    portada: okImg(c.portada) ? c.portada : '',
    color: okColor(c.color) ? c.color.toUpperCase() : '#E4572E',
    tema: c.tema === 'oscuro' ? 'oscuro' : 'claro',
    fuente: FUENTES[c.fuente] ? c.fuente : 'moderna',
    f: Object.fromEntries(FUNCIONES.map(([k]) => [k, !!f[k]])),
    catalogoTitulo: txt(c.catalogoTitulo, 50) || 'Nuestros productos',
    catalogo: lista(c.catalogo, 24, i => ({ n: txt(i?.n, 60), d: txt(i?.d, 140), p: precio(i?.p), img: okImg(i?.img) ? i.img : '' })).filter(i => i.n),
    servicios: lista(c.servicios, 12, i => ({ n: txt(i?.n, 60), d: txt(i?.d, 180), p: txt(i?.p, 30) })).filter(i => i.n),
    reservaTexto: txt(c.reservaTexto, 140),
    galeria: lista(c.galeria, 8, s => s).filter(okImg),
    opiniones: lista(c.opiniones, 8, i => ({ n: txt(i?.n, 40), t: txt(i?.t, 240), e: Math.min(5, Math.max(1, parseInt(i?.e, 10) || 5)) })).filter(i => i.t),
    horario: DIAS.map((_, d) => ({ a: okTime(h[d]?.a) ? h[d].a : '09:00', c: okTime(h[d]?.c) ? h[d].c : '18:00', x: !!h[d]?.x })),
    pagos: { yape: digits(c.pagos?.yape, 9), plin: digits(c.pagos?.plin, 9), titular: txt(c.pagos?.titular, 60) },
    faq: lista(c.faq, 10, i => ({ q: txt(i?.q, 140), a: txt(i?.a, 400) })).filter(i => i.q && i.a),
    redes: { instagram: handle(c.redes?.instagram), tiktok: handle(c.redes?.tiktok).replace(/^@/, ''), facebook: handle(c.redes?.facebook) },
  };
  return out;
}

/* ---------- color ---------- */
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgb2hex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const mix = (a, b, t) => rgb2hex(hex2rgb(a).map((v, i) => v + (hex2rgb(b)[i] - v) * t));
function lum(h) {
  const [r, g, b] = hex2rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  return .2126 * r + .7152 * g + .0722 * b;
}
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };

export function paleta(color, tema) {
  const c = color;
  const ink = contraste(c, '#FFFFFF') >= 3.2 ? '#FFFFFF' : '#14161A';
  if (tema === 'oscuro') {
    const bg = mix('#0C0E13', c, .07), bg2 = mix('#161A22', c, .09);
    let ct = c; let k = 0; while (contraste(ct, bg) < 4.5 && k < 8) { ct = mix(ct, '#FFFFFF', .18); k++; }
    return { c, ink, ct, bg, bg2, bg3: mix('#1E232D', c, .14), fg: '#EEF0F4', mut: '#A4ABB8', line: 'rgba(255,255,255,.10)', scheme: 'dark' };
  }
  const bg = mix('#FFFFFF', c, .045), bg2 = '#FFFFFF';
  let ct = c; let k = 0; while (contraste(ct, bg) < 4.5 && k < 8) { ct = mix(ct, '#000000', .15); k++; }
  return { c, ink, ct, bg, bg2, bg3: mix('#FFFFFF', c, .10), fg: mix('#15171C', c, .10), mut: mix('#5A6170', c, .08), line: mix('#E3E6EB', c, .10), scheme: 'light' };
}

/* ---------- íconos ---------- */
const I = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.6l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h8.7a1.5 1.5 0 0 0 1.5-1.1L21 7.5H6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.3 2.2 1.6 3.6 3.8 3.8v3.1a7.3 7.3 0 0 1-3.8-1.1v6.3A5.9 5.9 0 1 1 10.6 9v3.2a2.8 2.8 0 1 0 2.8 2.8V3h3.1z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.3V2.1L14.2 2C10.8 2 10 4.5 10 6.2v2.3H7.5V12H10v10h4V12h2.9l.4-3.5H14z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>',
};

const BVR_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#1B0F3A"/><circle cx="32" cy="34" r="17" fill="#FFC24B"/><rect x="10" y="40" width="44" height="2.6" fill="#1B0F3A"/><rect x="12" y="45" width="40" height="2.6" fill="#1B0F3A"/><path d="M8 50h48" stroke="#FF3DA5" stroke-width="2"/><text x="32" y="37" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="17" fill="#fff">BVR</text></svg>';

const soles = n => 'S/ ' + Number(n).toFixed(2);

/* ---------- generador ---------- */
export function generarHTML(cfgIn, opts = {}) {
  const c = limpiar(cfgIn);
  const base = (opts.base || '').replace(/\/$/, '');
  const marca = opts.marca !== false;
  // Anuncio (solo en páginas publicadas en bvr-studio.com): { cliente: 'ca-pub-…', bloque: '…', reportar: 'https://…' }
  const ad = opts.anuncio && /^ca-pub-\d{16}$/.test(opts.anuncio.cliente) && /^\d{6,}$/.test(opts.anuncio.bloque) ? opts.anuncio : null;
  const P = paleta(c.color, c.tema);
  const F = FUENTES[c.fuente];
  const f = c.f;
  const wa = c.whatsapp ? (c.whatsapp.length === 9 ? '51' + c.whatsapp : c.whatsapp) : '';
  const waLink = (msg) => wa ? `https://wa.me/${wa}?text=${encodeURIComponent(msg)}` : '#contacto';
  const N = esc(c.nombre);
  const tieneCatalogo = f.catalogo && c.catalogo.length;
  const carrito = tieneCatalogo && f.carrito && wa;

  const nav = [];
  const S = [];

  // HERO
  const heroImg = c.portada
    ? `<div class="hero-img"><img src="${c.portada}" alt="Foto de ${N}"></div>`
    : `<div class="hero-img hero-arte" aria-hidden="true"><span>${esc(c.nombre.trim().charAt(0) || 'N')}</span></div>`;
  const ctaPrincipal = carrito ? `<a class="btn" href="#catalogo">${I.cart}Hacer mi pedido</a>`
    : f.reservas && wa ? `<a class="btn" href="#reservas">Reservar ahora</a>`
    : wa ? `<a class="btn" href="${esc(waLink('Hola ' + c.nombre + ', vi su página web y quiero más información'))}" target="_blank" rel="noopener">${I.wa}Escríbenos por WhatsApp</a>` : '';
  const primeraSec = tieneCatalogo ? '#catalogo' : f.servicios && c.servicios.length ? '#servicios' : '';
  const ctaSec = primeraSec && !(carrito && primeraSec === '#catalogo') ? `<a class="btn btn-2" href="${primeraSec}">Ver ${tieneCatalogo ? esc(c.catalogoTitulo.toLowerCase()) : 'servicios'}</a>` : '';
  S.push(`<section class="hero"><div class="w hero-g">
  <div class="hero-t">
    ${f.horario ? '<p class="estado" id="estado" hidden></p>' : ''}
    <h1>${N}</h1>
    ${c.eslogan ? `<p class="lead">${esc(c.eslogan)}</p>` : ''}
    ${c.descripcion ? `<p class="desc">${esc(c.descripcion)}</p>` : ''}
    <div class="ctas">${ctaPrincipal}${ctaSec}</div>
  </div>
  ${heroImg}
</div></section>`);

  if (tieneCatalogo) {
    nav.push(['catalogo', c.catalogoTitulo]);
    const cards = c.catalogo.map((it, i) => {
      const img = it.img ? `<img src="${it.img}" alt="${esc(it.n)}" loading="lazy">` : `<div class="ph" aria-hidden="true">${esc(it.n.charAt(0))}</div>`;
      const btn = carrito ? `<button class="add" data-add="${i}" type="button" aria-label="Agregar ${esc(it.n)} al pedido">Agregar</button>`
        : wa ? `<a class="add" href="${esc(waLink('Hola, quiero pedir: ' + it.n))}" target="_blank" rel="noopener">Pedir</a>` : '';
      return `<article class="item">${img}<div class="item-b"><h3>${esc(it.n)}</h3>${it.d ? `<p>${esc(it.d)}</p>` : ''}<div class="item-f">${it.p != null ? `<strong class="precio">${soles(it.p)}</strong>` : '<span></span>'}${btn}</div></div></article>`;
    }).join('');
    S.push(`<section id="catalogo"><div class="w"><div class="sec-h"><h2>${esc(c.catalogoTitulo)}</h2>${carrito ? '<p>Arma tu pedido y envíalo por WhatsApp.</p>' : ''}</div><div class="grid-items">${cards}</div></div></section>`);
  }

  if (f.servicios && c.servicios.length) {
    nav.push(['servicios', 'Servicios']);
    S.push(`<section id="servicios" class="alt"><div class="w"><div class="sec-h"><h2>Servicios</h2></div><div class="grid-serv">${c.servicios.map(s => `<article class="serv"><div class="serv-h"><h3>${esc(s.n)}</h3>${s.p ? `<span class="tag">${esc(s.p)}</span>` : ''}</div>${s.d ? `<p>${esc(s.d)}</p>` : ''}</article>`).join('')}</div></div></section>`);
  }

  if (f.reservas && wa) {
    nav.push(['reservas', 'Reservas']);
    S.push(`<section id="reservas"><div class="w res-g"><div class="sec-h"><h2>${c.rubro === 'restaurante' ? 'Reserva tu mesa' : 'Reserva tu cita'}</h2><p>${esc(c.reservaTexto || 'Elige el día y la hora. Te confirmamos por WhatsApp.')}</p></div>
<form class="card form" id="f-res"><label>Tu nombre<input name="nombre" required maxlength="60" autocomplete="name"></label><div class="dos"><label>Día<input type="date" name="fecha" required></label><label>Hora<input type="time" name="hora" required></label></div><label>Personas<input type="number" name="personas" min="1" max="50" value="2"></label><label>Comentario (opcional)<input name="nota" maxlength="140"></label><button class="btn" type="submit">${I.wa}Enviar reserva por WhatsApp</button></form></div></section>`);
  }

  if (f.galeria && c.galeria.length) {
    nav.push(['galeria', 'Galería']);
    S.push(`<section id="galeria" class="alt"><div class="w"><div class="sec-h"><h2>Galería</h2></div><div class="gal">${c.galeria.map((g, i) => `<img src="${g}" alt="Foto ${i + 1} de ${N}" loading="lazy">`).join('')}</div></div></section>`);
  }

  if (f.opiniones && c.opiniones.length) {
    nav.push(['opiniones', 'Opiniones']);
    S.push(`<section id="opiniones"><div class="w"><div class="sec-h"><h2>Lo que dicen nuestros clientes</h2></div><div class="grid-op">${c.opiniones.map(o => `<figure class="op"><div class="stars" aria-label="${o.e} de 5 estrellas">${I.star.repeat(o.e)}</div><blockquote>${esc(o.t)}</blockquote>${o.n ? `<figcaption>${esc(o.n)}</figcaption>` : ''}</figure>`).join('')}</div></div></section>`);
  }

  if (f.horario || (f.ubicacion && c.direccion)) {
    nav.push(['visitanos', 'Visítanos']);
    const hor = f.horario ? `<div class="card"><h3>${I.clock}Horario</h3><ul class="hor">${c.horario.map((d, i) => `<li data-dia="${i}"><span>${DIAS[i]}</span><span>${d.x ? 'Cerrado' : `${d.a} – ${d.c}`}</span></li>`).join('')}</ul></div>` : '';
    const q = encodeURIComponent(c.direccion);
    const ubi = f.ubicacion && c.direccion ? `<div class="card"><h3>${I.pin}Ubicación</h3><p class="dir">${esc(c.direccion)}</p>${c.referencia ? `<p class="ref">${esc(c.referencia)}</p>` : ''}<div class="ctas"><a class="btn" href="https://www.google.com/maps/search/?api=1&amp;query=${q}" target="_blank" rel="noopener">Abrir en Google Maps</a><a class="btn btn-2" href="https://waze.com/ul?q=${q}" target="_blank" rel="noopener">Ir con Waze</a></div></div>` : '';
    S.push(`<section id="visitanos" class="alt"><div class="w"><div class="sec-h"><h2>Visítanos</h2></div><div class="grid-vis">${hor}${ubi}</div></div></section>`);
  }

  if (f.pagos && (c.pagos.yape || c.pagos.plin)) {
    const m = (k, n, col) => c.pagos[k] ? `<div class="pago"><span class="pago-l" style="background:${col}">${n}</span><div><strong class="num">${c.pagos[k].replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')}</strong>${c.pagos.titular ? `<span>${esc(c.pagos.titular)}</span>` : ''}</div><button class="btn btn-2 copiar" type="button" data-copiar="${c.pagos[k]}">Copiar</button></div>` : '';
    S.push(`<section id="pagos"><div class="w"><div class="sec-h"><h2>Formas de pago</h2><p>Paga desde tu celular y envíanos la captura.</p></div><div class="grid-pagos">${m('yape', 'Yape', '#742284')}${m('plin', 'Plin', '#00B4C5')}</div></div></section>`);
  }

  if (f.faq && c.faq.length) {
    nav.push(['faq', 'Preguntas']);
    S.push(`<section id="faq" class="alt"><div class="w faq-w"><div class="sec-h"><h2>Preguntas frecuentes</h2></div>${c.faq.map(q => `<details><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('')}</div></section>`);
  }

  if (f.contacto && wa) {
    nav.push(['contacto', 'Contacto']);
    S.push(`<section id="contacto"><div class="w res-g"><div class="sec-h"><h2>Escríbenos</h2><p>Déjanos tu mensaje y te respondemos por WhatsApp.</p></div><form class="card form" id="f-con"><label>Tu nombre<input name="nombre" required maxlength="60" autocomplete="name"></label><label>Mensaje<textarea name="msg" required maxlength="500" rows="4"></textarea></label><button class="btn" type="submit">${I.wa}Enviar mensaje</button></form></div></section>`);
  }

  const redes = f.redes ? [
    c.redes.instagram && `<a href="https://instagram.com/${esc(c.redes.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>`,
    c.redes.tiktok && `<a href="https://www.tiktok.com/@${esc(c.redes.tiktok)}" target="_blank" rel="noopener" aria-label="TikTok">${I.tt}</a>`,
    c.redes.facebook && `<a href="https://facebook.com/${esc(c.redes.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a>`,
  ].filter(Boolean).join('') : '';

  const logo = c.logo ? `<img class="logo" src="${c.logo}" alt="">` : `<span class="logo logo-l" aria-hidden="true">${esc(c.nombre.trim().charAt(0) || 'N')}</span>`;
  const fontCss = F.files.map(([fam, w, file]) => `@font-face{font-family:"${fam}";src:url(${base}/assets/fonts/${file}.woff2) format("woff2");font-weight:${w};font-display:swap}`).join('\n');

  const datos = { wa, n: c.nombre, items: carrito ? c.catalogo.map(i => ({ n: i.n, p: i.p })) : [], horario: f.horario ? c.horario : null };
  const datosJSON = JSON.stringify(datos).replace(/</g, '\\u003c');

  const dispUrl = opts.usuario && opts.slug ? `bvr-studio.com/${opts.usuario}/${opts.slug}/` : 'bvr-studio.com';

  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${N}${c.eslogan ? ' | ' + esc(c.eslogan.slice(0, 60)) : ''}</title>
<meta name="description" content="${esc((c.descripcion || c.eslogan || c.nombre).slice(0, 155))}">
<meta property="og:title" content="${N}">
<meta property="og:description" content="${esc((c.eslogan || c.descripcion).slice(0, 155))}">
<meta name="generator" content="BVR Studio · bvr-studio.com">
${ad ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ad.cliente}" crossorigin="anonymous"></script>` : ''}
${c.logo ? `<link rel="icon" href="${c.logo}">` : ''}
<style>
${fontCss}
:root{--c:${P.c};--ink:${P.ink};--ct:${P.ct};--bg:${P.bg};--bg2:${P.bg2};--bg3:${P.bg3};--fg:${P.fg};--mut:${P.mut};--line:${P.line};
--fd:"${F.d}",system-ui,sans-serif;--fb:"${F.b}",system-ui,-apple-system,"Segoe UI",sans-serif;color-scheme:${P.scheme}}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:76px}
body{margin:0;background:var(--bg);color:var(--fg);font:400 16px/1.6 var(--fb);-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}a{color:inherit}
h1,h2,h3{font-family:var(--fd);line-height:1.05;margin:0;letter-spacing:-.02em;text-wrap:balance}
p{margin:0}
.w{max-width:1120px;margin:0 auto;padding-left:max(18px,env(safe-area-inset-left,0px));padding-right:max(18px,env(safe-area-inset-right,0px))}
:focus-visible{outline:3px solid var(--ct);outline-offset:2px;border-radius:6px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;background:var(--c);color:var(--ink);border:0;border-radius:12px;padding:13px 20px;font:700 15px var(--fb);text-decoration:none;cursor:pointer;transition:transform .15s,filter .15s}
.btn:hover{transform:translateY(-1px);filter:brightness(1.06)}
.btn svg{width:19px;height:19px;flex:none}
.btn-2{background:transparent;color:var(--fg);box-shadow:inset 0 0 0 1.5px var(--line)}
header{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:20px;height:66px}
.marca{display:flex;align-items:center;gap:10px;text-decoration:none;font:800 19px var(--fd);margin-right:auto;min-width:0}
.marca b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.logo{width:38px;height:38px;border-radius:10px;object-fit:cover;flex:none}
.logo-l{display:grid;place-items:center;background:var(--c);color:var(--ink);font:800 19px var(--fd)}
.links{display:flex;gap:22px;font-size:15px;font-weight:600}
.links a{text-decoration:none;color:var(--mut)}.links a:hover{color:var(--fg)}
.mbtn{display:none;background:none;border:1.5px solid var(--line);color:var(--fg);border-radius:10px;padding:7px 12px;font:600 14px var(--fb)}
@media(max-width:820px){.links{display:none;position:absolute;top:66px;left:0;right:0;flex-direction:column;gap:0;background:var(--bg2);border-bottom:1px solid var(--line);padding:6px 18px 12px}.links.open{display:flex}.links a{padding:12px 0;border-bottom:1px solid var(--line);color:var(--fg)}.mbtn{display:block}}
section{padding:60px 0}section.alt{background:var(--bg3)}
.hero{padding:48px 0 28px}
.hero-g{display:grid;grid-template-columns:1.05fr 1fr;gap:48px;align-items:center}
.hero h1{font-size:clamp(40px,6.4vw,76px);font-weight:800}
.lead{font-size:clamp(18px,2vw,22px);margin-top:16px;color:var(--ct);font-weight:600}
.desc{margin-top:14px;color:var(--mut);max-width:52ch}
.ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.hero-img{aspect-ratio:5/4;border-radius:26px;overflow:hidden;max-width:100%;box-shadow:0 30px 60px -30px rgba(0,0,0,.35)}
.hero-img img{width:100%;height:100%;object-fit:cover}
.hero-arte{display:grid;place-items:center;background:radial-gradient(circle at 30% 25%,color-mix(in srgb,var(--c) 55%,#fff),var(--c) 55%,color-mix(in srgb,var(--c) 70%,#000));}
.hero-arte span{font:800 clamp(110px,16vw,200px)/1 var(--fd);color:var(--ink);opacity:.9}
.estado{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:700;padding:6px 12px;border-radius:99px;background:var(--bg3);margin-bottom:16px}
.estado::before{content:"";width:8px;height:8px;border-radius:50%;background:#9AA1AE}
.estado.on::before{background:#1FB45A;box-shadow:0 0 0 4px rgba(31,180,90,.18)}
@media(max-width:820px){.hero-g{grid-template-columns:1fr;gap:30px}.hero{padding:34px 0 48px}section{padding:56px 0}}
.sec-h{margin-bottom:28px;display:grid;gap:8px}
.sec-h h2{font-size:clamp(28px,3.6vw,42px);font-weight:800}
.sec-h p{color:var(--mut)}
.grid-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}
.item{background:var(--bg2);border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column}
.item img,.item .ph{aspect-ratio:4/3;width:100%;object-fit:cover}
.ph{display:grid;place-items:center;background:var(--bg3);color:var(--ct);font:800 54px var(--fd)}
.item-b{padding:16px;display:flex;flex-direction:column;gap:6px;flex:1}
.item h3{font-size:19px}.item p{color:var(--mut);font-size:14px}
.item-f{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:10px}
.precio{font:800 19px var(--fd);font-variant-numeric:tabular-nums}
.add{background:var(--c);color:var(--ink);border:0;border-radius:10px;padding:9px 14px;font:700 14px var(--fb);cursor:pointer;text-decoration:none}
.add.ok{background:var(--fg);color:var(--bg)}
.grid-serv{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.serv{background:var(--bg2);border:1px solid var(--line);border-radius:18px;padding:22px;display:grid;gap:8px;align-content:start}
.serv-h{display:flex;justify-content:space-between;align-items:start;gap:12px}.serv h3{font-size:20px}.serv p{color:var(--mut)}
.tag{background:var(--bg3);color:var(--ct);font-weight:700;font-size:14px;padding:4px 10px;border-radius:99px;white-space:nowrap}
.card{background:var(--bg2);border:1px solid var(--line);border-radius:20px;padding:24px}
.card h3{display:flex;align-items:center;gap:10px;font-size:22px;margin-bottom:14px}.card h3 svg{width:22px;height:22px;color:var(--ct)}
.res-g{display:grid;grid-template-columns:1fr 1.1fr;gap:40px;align-items:start}
@media(max-width:820px){.res-g{grid-template-columns:1fr;gap:8px}}
.form{display:grid;gap:14px}.form label{display:grid;gap:6px;font-size:14px;font-weight:600}
.form input,.form textarea{font:inherit;color:var(--fg);background:var(--bg);border:1.5px solid var(--line);border-radius:10px;padding:11px 12px;width:100%}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.gal{columns:3 220px;column-gap:14px}.gal img{width:100%;border-radius:14px;margin-bottom:14px;break-inside:avoid}
.grid-op{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.op{margin:0;background:var(--bg2);border:1px solid var(--line);border-radius:18px;padding:22px;display:grid;gap:12px;align-content:start}
.stars{display:flex;gap:2px;color:#F5B400}.stars svg{width:18px;height:18px}
.op blockquote{margin:0;font-size:16px}.op figcaption{color:var(--mut);font-weight:600;font-size:14px}
.grid-vis{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:18px}
.hor{list-style:none;margin:0;padding:0;display:grid}
.hor li{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
.hor li.hoy{font-weight:800;color:var(--ct)}
.dir{font-weight:700;font-size:18px}.ref{color:var(--mut);margin-top:4px}
.grid-pagos{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:16px}
.pago{display:flex;align-items:center;gap:14px;background:var(--bg2);border:1px solid var(--line);border-radius:18px;padding:16px}
.pago>div{display:grid;flex:1;min-width:0}.pago span:not(.pago-l){color:var(--mut);font-size:14px}
.pago-l{color:#fff;font:800 15px var(--fb);padding:12px 10px;border-radius:12px;min-width:58px;text-align:center}
.num{font:800 21px var(--fd);font-variant-numeric:tabular-nums;letter-spacing:.02em}
.pago .btn{padding:9px 14px}
.faq-w{max-width:780px}
details{background:var(--bg2);border:1px solid var(--line);border-radius:14px;padding:4px 18px;margin-bottom:10px}
summary{cursor:pointer;font-weight:700;padding:13px 0;list-style-position:outside}
details p{color:var(--mut);padding-bottom:14px}
footer{border-top:1px solid var(--line);padding:34px 0 110px}
.pub{border-top:1px solid var(--line);padding:26px 0 30px}
.pub small{display:block;text-align:center;color:var(--mut);font:600 11px/1 var(--fb);letter-spacing:.12em;text-transform:uppercase;margin-bottom:12px}
.pub ins{display:block;max-width:970px;min-height:90px;margin:0 auto}
.pub:has(ins[data-ad-status="unfilled"]){display:none}
.legal{font-size:13px!important}.legal a{color:var(--mut)}
.pie{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;align-items:center}
.pie p{color:var(--mut);font-size:14px}
.redes{display:flex;gap:10px}.redes a{width:42px;height:42px;display:grid;place-items:center;border-radius:12px;border:1.5px solid var(--line)}.redes svg{width:20px;height:20px}
.flot{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:max(18px,env(safe-area-inset-bottom,0px));display:grid;gap:12px;z-index:30;justify-items:end}
.fbtn{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;border:0;cursor:pointer;box-shadow:0 10px 26px -8px rgba(0,0,0,.45);position:relative;text-decoration:none}
.fbtn svg{width:28px;height:28px}
.fwa{background:#25D366;color:#fff}.fcart{background:var(--c);color:var(--ink)}
.fcart b{position:absolute;top:-4px;right:-4px;background:var(--fg);color:var(--bg);min-width:24px;height:24px;border-radius:12px;font:800 13px/24px var(--fb);text-align:center;padding:0 6px}
.drawer{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.45);display:flex;justify-content:flex-end}
.drawer[hidden]{display:none}
.dpanel{width:min(420px,100%);height:100%;background:var(--bg2);padding:22px;display:flex;flex-direction:column;gap:14px;overflow:auto}
.dpanel h2{font-size:26px}.dclose{margin-left:auto;background:none;border:1.5px solid var(--line);color:var(--fg);border-radius:10px;padding:6px 12px;font:600 14px var(--fb);cursor:pointer}
.linea{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}
.linea span{flex:1;min-width:0}.linea small{display:block;color:var(--mut)}
.q{display:flex;align-items:center;gap:6px}.q button{width:30px;height:30px;border-radius:8px;border:1.5px solid var(--line);background:var(--bg);color:var(--fg);font:700 16px var(--fb);cursor:pointer}
.total{display:flex;justify-content:space-between;font:800 22px var(--fd);margin-top:auto;padding-top:12px}
[hidden]{display:none!important}
.bvr{position:fixed;left:max(14px,env(safe-area-inset-left,0px));bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:35;display:flex;align-items:center;gap:8px;background:#120A2A;color:#fff;text-decoration:none;font:600 12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif;padding:7px 12px 7px 7px;border-radius:99px;box-shadow:0 8px 22px -8px rgba(0,0,0,.5);border:1px solid rgba(255,194,75,.45)}
.bvr svg{width:22px;height:22px}.bvr b{color:#FFC24B}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}
</style>
</head>
<body>
<header><div class="w nav"><a class="marca" href="#">${logo}<b>${N}</b></a>${nav.length ? `<nav class="links" id="links">${nav.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join('')}</nav><button class="mbtn" id="mbtn" type="button" aria-expanded="false" aria-controls="links">Menú</button>` : ''}</div></header>
<main>
${S.join('\n')}
</main>
${ad ? `<aside class="pub" aria-label="Publicidad"><div class="w"><small>Publicidad</small><ins class="adsbygoogle" data-ad-client="${ad.cliente}" data-ad-slot="${ad.bloque}" data-ad-format="auto" data-full-width-responsive="true"></ins></div></aside><script>(adsbygoogle=window.adsbygoogle||[]).push({});</script>` : ''}
<footer><div class="w pie"><div><strong>${N}</strong><p>${c.direccion && f.ubicacion ? esc(c.direccion) + ' · ' : ''}© ${new Date().getFullYear()}</p>${marca ? '<p>Página creada con <a href="https://bvr-studio.com/" target="_blank" rel="noopener">BVR Studio</a></p>' : ''}${ad ? `<p class="legal"><a href="https://bvr-studio.com/privacidad/" target="_blank" rel="noopener">Privacidad y anuncios</a>${ad.reportar ? ` · <a href="${esc(ad.reportar)}" target="_blank" rel="noopener">Reportar esta página</a>` : ''}</p>` : ''}</div>${redes ? `<div class="redes">${redes}</div>` : ''}</div></footer>
<div class="flot">${carrito ? `<button class="fbtn fcart" id="fcart" type="button" aria-label="Ver mi pedido">${I.cart}<b id="cuenta" hidden>0</b></button>` : ''}${f.flotante && wa ? `<a class="fbtn fwa" href="${esc(waLink('Hola ' + c.nombre + ', vi su página web'))}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${I.wa}</a>` : ''}</div>
${carrito ? `<div class="drawer" id="drawer" hidden><div class="dpanel" role="dialog" aria-modal="true" aria-labelledby="dt"><div style="display:flex;align-items:center"><h2 id="dt">Mi pedido</h2><button class="dclose" id="dclose" type="button">Cerrar</button></div><div id="lineas"></div><p id="vacio" style="color:var(--mut)">Todavía no agregaste nada.</p><div class="total"><span>Total</span><span id="total">S/ 0.00</span></div><form class="form" id="f-ped"><label>Tu nombre<input name="nombre" required maxlength="60" autocomplete="name"></label><label>Entrega o recojo<input name="entrega" maxlength="140" placeholder="Dirección o «recojo en tienda»"></label><button class="btn" type="submit">${I.wa}Enviar pedido por WhatsApp</button></form></div></div>` : ''}
${marca ? `<a class="bvr" href="https://bvr-studio.com/?ref=${encodeURIComponent(dispUrl)}" target="_blank" rel="noopener" title="Crea tu página gratis en bvr-studio.com">${BVR_SVG}Hecha con <b>BVR Studio</b></a>` : ''}
<script type="application/json" id="bvr-datos">${datosJSON}</script>
<script>${SCRIPT_PAGINA}</script>
</body>
</html>`;
}

/* Script que va dentro de cada página generada (fijo, no lo escribe el usuario). */
const SCRIPT_PAGINA = `(function(){
var D=JSON.parse(document.getElementById('bvr-datos').textContent);
function $(s){return document.querySelector(s)}
function wa(t){var u='https://wa.me/'+D.wa+'?text='+encodeURIComponent(t);var w=window.open(u,'_blank','noopener');if(!w)location.href=u}
function S(n){return 'S/ '+Number(n).toFixed(2)}
var mb=$('#mbtn'),lk=$('#links');if(mb){mb.onclick=function(){var o=lk.classList.toggle('open');mb.setAttribute('aria-expanded',o)};lk.onclick=function(e){if(e.target.tagName==='A'){lk.classList.remove('open')}}}
if(D.horario){try{var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Lima',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());var g={};p.forEach(function(x){g[x.type]=x.value});
var di=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(g.weekday);var m=(+g.hour%24)*60+(+g.minute);var h=D.horario[di];
var li=document.querySelector('.hor li[data-dia="'+di+'"]');if(li)li.classList.add('hoy');
var e=$('#estado');if(e&&h){var a=h.a.split(':'),c=h.c.split(':');var am=+a[0]*60+(+a[1]),cm=+c[0]*60+(+c[1]);var on=!h.x&&(cm>am?(m>=am&&m<cm):(m>=am||m<cm));e.textContent=on?'Abierto ahora · cierra '+h.c:(h.x?'Hoy cerrado':'Cerrado ahora · abre '+h.a);e.classList.toggle('on',on);e.hidden=false}}catch(_){}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-copiar]');if(!b)return;var t=b.getAttribute('data-copiar');function ok(){b.textContent='Copiado';setTimeout(function(){b.textContent='Copiar'},1600)}
if(navigator.clipboard){navigator.clipboard.writeText(t).then(ok,function(){})}else{ok()}});
var fr=$('#f-res');if(fr){var fd=fr.fecha;var hoy=new Date();fd.min=hoy.toISOString().slice(0,10);fr.onsubmit=function(e){e.preventDefault();var x=fr.elements;wa('Hola, quiero reservar:\\n• Nombre: '+x.nombre.value+'\\n• Día: '+x.fecha.value.split('-').reverse().join('/')+'\\n• Hora: '+x.hora.value+'\\n• Personas: '+x.personas.value+(x.nota.value?'\\n• Comentario: '+x.nota.value:''))}}
var fc=$('#f-con');if(fc){fc.onsubmit=function(e){e.preventDefault();wa('Hola, soy '+fc.elements.nombre.value+'. '+fc.elements.msg.value)}}
if(D.items&&D.items.length&&$('#fcart')){var q={};var dr=$('#drawer');
function pintar(){var n=0,t=0,h='';Object.keys(q).forEach(function(i){var it=D.items[i];n+=q[i];t+=q[i]*(it.p||0);h+='<div class="linea"><span>'+it.n.replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})+'<small>'+(it.p!=null?S(it.p):'')+'</small></span><div class="q"><button type="button" data-m="'+i+'" aria-label="Quitar uno">−</button><b>'+q[i]+'</b><button type="button" data-p="'+i+'" aria-label="Agregar uno">+</button></div></div>'});
$('#lineas').innerHTML=h;$('#vacio').hidden=n>0;$('#total').textContent=S(t);var c=$('#cuenta');c.textContent=n;c.hidden=!n}
document.addEventListener('click',function(e){var a=e.target.closest('[data-add]');if(a){var i=a.getAttribute('data-add');q[i]=(q[i]||0)+1;pintar();a.classList.add('ok');a.textContent='Agregado ✓';setTimeout(function(){a.classList.remove('ok');a.textContent='Agregar'},1200);return}
var p=e.target.closest('[data-p]');if(p){q[p.getAttribute('data-p')]++;pintar();return}
var m=e.target.closest('[data-m]');if(m){var k=m.getAttribute('data-m');if(--q[k]<=0)delete q[k];pintar()}});
$('#fcart').onclick=function(){dr.hidden=false};$('#dclose').onclick=function(){dr.hidden=true};dr.onclick=function(e){if(e.target===dr)dr.hidden=true};
document.addEventListener('keydown',function(e){if(e.key==='Escape')dr.hidden=true});
$('#f-ped').onsubmit=function(e){e.preventDefault();var ks=Object.keys(q);if(!ks.length){$('#vacio').textContent='Agrega al menos un producto.';return}var t=0,l=ks.map(function(i){var it=D.items[i];t+=q[i]*(it.p||0);return '• '+q[i]+' x '+it.n+(it.p!=null?' ('+S(q[i]*it.p)+')':'')});var x=e.target.elements;
wa('Hola '+D.n+', quiero hacer este pedido:\\n'+l.join('\\n')+'\\n\\nTotal: '+S(t)+'\\nNombre: '+x.nombre.value+(x.entrega.value?'\\nEntrega: '+x.entrega.value:''))}}
})();`;
