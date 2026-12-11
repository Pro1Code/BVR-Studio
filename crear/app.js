// BVR Studio · Mi Página Web — creador de páginas sin código
import { datos, MODO, USUARIO_RE, MAX_PAGINAS, RESERVADOS } from '/assets/js/datos.js';
import { generarHTML, limpiar, slugify, FUNCIONES, FUENTES, DIAS, esc } from '/assets/js/generador.js';
import { RUBROS, nuevaConfig } from '/assets/js/rubros.js';

const raiz = document.getElementById('raiz');
const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/;
const LIMITE = 950000;
const COLORES = ['#E4572E', '#D7263D', '#F29F05', '#1E8E3E', '#0F9D8A', '#2F5BEA', '#6C4CE0', '#C2185B', '#1F1F24', '#8D6E63'];
const IC = {
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m6 9 6 6 6-6"/></svg>',
  pc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  cel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
  img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 4 4 3-3 4 4"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  del: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 8-5 4 5 4M15 8l5 4-5 4"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>',
  google: '<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.7-2.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
};

const st = { user: null, username: null, paso: 0, vista: 'editar', disp: 'pc', cfg: null, slug: '', slugManual: false, pubSlug: null, publicada: null, paginas: [] };
let api;
const $ = (s, el = document) => el.querySelector(s);

/* ---------------- utilidades ---------------- */
function toast(t) {
  document.querySelectorAll('.toast').forEach(x => x.remove());
  const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t;
  document.body.append(d); setTimeout(() => d.remove(), 2600);
}
const firma = () => JSON.stringify([limpiar(st.cfg), st.slug]);
const bytes = () => new Blob([JSON.stringify(limpiar(st.cfg))]).size;
const urlPublica = (u = st.username, s = st.slug) => `${location.origin}/${u}/${s}/`;
const urlCorta = (u = st.username, s = st.slug) => `${location.host}/${u}/${s || '…'}/`;
function guardarBorrador() {
  try { localStorage.setItem('bvr-borrador-' + st.user.uid, JSON.stringify({ cfg: st.cfg, slug: st.slug, slugManual: st.slugManual, pubSlug: st.pubSlug, publicada: st.publicada })); } catch {}
}
function leerBorrador() { try { return JSON.parse(localStorage.getItem('bvr-borrador-' + st.user.uid)); } catch { return null; } }

async function comprimir(file, max, q, png = false) {
  if (!file || !file.type.startsWith('image/')) throw new Error('Elige un archivo de imagen (JPG, PNG o WebP).');
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  let url = cv.toDataURL('image/webp', q);
  if (!url.startsWith('data:image/webp')) url = png ? cv.toDataURL('image/png') : cv.toDataURL('image/jpeg', q);
  return url;
}

/* ---------------- arranque ---------------- */
async function iniciar() {
  try { api = await datos(); } catch (e) {
    raiz.innerHTML = `<div class="cargando"><p class="msg">No se pudo conectar con el servidor. Revisa tu internet y recarga la página.</p></div>`; return;
  }
  api.onAuth(async u => {
    st.user = u;
    if (!u) return pantallaAcceso();
    raiz.innerHTML = '<div class="cargando"><span class="spin"></span></div>';
    try {
      const p = await api.perfil(u.uid);
      if (!p) return pantallaUsuario();
      st.username = p.username;
      await entrarEditor();
    } catch (e) { raiz.innerHTML = `<div class="cargando"><p class="msg">${esc(e.message)}</p></div>`; }
  });
}

async function entrarEditor() {
  st.paginas = await api.listar(st.user.uid);
  const b = leerBorrador();
  if (b?.cfg) Object.assign(st, { cfg: b.cfg, slug: b.slug || '', slugManual: !!b.slugManual, pubSlug: b.pubSlug || null, publicada: b.publicada || null });
  else if (st.paginas[0]) cargarPagina(st.paginas[0]);
  else nuevaPagina();
  pantallaEditor();
}
function cargarPagina(p) { Object.assign(st, { cfg: p.cfg, slug: p.slug, slugManual: true, pubSlug: p.slug, paso: 0 }); st.publicada = firma(); }
function nuevaPagina(rubro = 'restaurante') { Object.assign(st, { cfg: nuevaConfig(rubro), slug: '', slugManual: false, pubSlug: null, publicada: null, paso: 0 }); }

/* ---------------- acceso ---------------- */
function pantallaAcceso(modo = 'entrar') {
  const crear = modo === 'crear';
  raiz.innerHTML = `<main class="acceso"><div class="acc-card">
  <div class="acc-top"><img src="/assets/img/logo-bvr.svg" alt="" width="48" height="48"><div><span>BVR Studio</span><small>Mi Página Web</small></div></div>
  <div><h1>${crear ? 'Crea tu cuenta gratis' : 'Crea la página de tu negocio'}</h1><p class="sub" style="margin-top:8px">Elige tu rubro, activa funciones con un botón y publícala en bvr-studio.com. Sin tocar código.</p><p class="sub" style="margin-top:6px;font-size:13px">Es gratis: tu página muestra un anuncio discreto al final. <a href="/privacidad/" target="_blank" rel="noopener" style="color:inherit">Más información</a></p></div>
  ${MODO === 'demo' ? '<p class="demo">Modo demo: Firebase aún no está configurado. Puedes probar todo; se guarda solo en este navegador.</p>' : ''}
  <div class="prov"><button class="btn b-google" data-p="google" type="button">${IC.google}Continuar con Google</button><button class="btn b-github" data-p="github" type="button">${IC.github}Continuar con GitHub</button></div>
  <div class="sep">o con tu correo</div>
  <form class="prov" id="f-mail" novalidate>
    <label class="campo">Correo<input class="inp" id="a-mail" type="email" autocomplete="email" required placeholder="tunegocio@gmail.com"></label>
    <label class="campo">Contraseña<input class="inp" id="a-pass" type="password" autocomplete="${crear ? 'new-password' : 'current-password'}" required minlength="6" placeholder="Mínimo 6 caracteres"></label>
    <p class="msg" id="a-msg" hidden></p>
    <button class="btn b-pri" type="submit">${crear ? 'Crear cuenta' : 'Entrar'}</button>
  </form>
  <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
    <button class="btn b-txt" id="a-modo" type="button">${crear ? 'Ya tengo cuenta' : 'No tengo cuenta, crear una'}</button>
    ${crear ? '' : '<button class="btn b-txt" id="a-olvido" type="button">Olvidé mi contraseña</button>'}
  </div>
  <p class="legal">Al continuar aceptas que tu página sea pública en bvr-studio.com con la marca de BVR Studio.</p>
</div></main>`;
  const msg = (t, ok) => { const m = $('#a-msg'); m.textContent = t; m.hidden = !t; m.classList.toggle('ok', !!ok); };
  const ocupado = async (btn, fn) => { const t = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spin"></span>'; try { await fn(); } catch (e) { msg(e.message); btn.disabled = false; btn.innerHTML = t; } };
  raiz.querySelectorAll('[data-p]').forEach(b => b.onclick = () => ocupado(b, () => api[b.dataset.p]()));
  $('#f-mail').onsubmit = e => { e.preventDefault(); ocupado(e.submitter || $('#f-mail .b-pri'), () => api.correo($('#a-mail').value.trim(), $('#a-pass').value, crear)); };
  $('#a-modo').onclick = () => pantallaAcceso(crear ? 'entrar' : 'crear');
  const ol = $('#a-olvido'); if (ol) ol.onclick = async () => {
    const m = $('#a-mail').value.trim(); if (!m) return msg('Escribe tu correo arriba y vuelve a tocar «Olvidé mi contraseña».');
    try { await api.recuperar(m); msg('Te enviamos un correo para cambiar tu contraseña.', true); } catch (e) { msg(e.message); }
  };
}

/* ---------------- nombre de usuario ---------------- */
function pantallaUsuario() {
  const sug = slugify((st.user.email || '').split('@')[0] || st.user.nombre, 24).replace(/^-|-$/g, '');
  raiz.innerHTML = `<main class="acceso"><div class="acc-card">
  <div class="acc-top"><img src="/assets/img/logo-bvr.svg" alt="" width="48" height="48"><div><span>BVR Studio</span><small>Paso 1 de 1</small></div></div>
  <div><h1>Elige tu nombre de usuario</h1><p class="sub" style="margin-top:8px">Va en la dirección de todas tus páginas. No se puede cambiar después.</p></div>
  <form class="prov" id="f-u">
    <label class="campo">Nombre de usuario<div class="pref"><span>${esc(location.host)}/</span><input class="inp" id="u-in" maxlength="24" autocomplete="off" spellcheck="false" value="${esc(sug)}"></div><small>Solo minúsculas, números y guiones. De 3 a 24 caracteres.</small></label>
    <p class="mono" id="u-ej" style="color:var(--muted)"></p>
    <p class="msg" id="u-msg" hidden></p>
    <button class="btn b-pri" id="u-ok" type="submit" disabled>Continuar</button>
  </form>
  <button class="btn b-txt" id="u-salir" type="button">Usar otra cuenta</button>
</div></main>`;
  const inp = $('#u-in'), ok = $('#u-ok'), m = $('#u-msg');
  let t, ultimo = '';
  const decir = (x, bien) => { m.textContent = x; m.hidden = !x; m.classList.toggle('ok', !!bien); };
  const revisar = () => {
    const v = inp.value = inp.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
    $('#u-ej').textContent = `Ejemplo: ${location.host}/${v || 'tunombre'}/mi-negocio/`;
    ok.disabled = true; clearTimeout(t);
    if (!USUARIO_RE.test(v)) return decir(v ? 'Usa de 3 a 24 caracteres: minúsculas, números o guiones (sin guion al inicio ni al final).' : '');
    if (RESERVADOS.has(v)) return decir('Ese nombre está reservado. Prueba con otro.');
    decir('Revisando…', true); ultimo = v;
    t = setTimeout(async () => {
      try { const libre = await api.disponible(v); if (v !== ultimo) return; decir(libre ? `«${v}» está libre.` : 'Ese nombre ya está tomado. Prueba con otro.', libre); ok.disabled = !libre; }
      catch (e) { decir(e.message); }
    }, 350);
  };
  inp.oninput = revisar; revisar();
  $('#f-u').onsubmit = async e => {
    e.preventDefault(); ok.disabled = true; ok.innerHTML = '<span class="spin"></span>';
    try { await api.reservar(st.user.uid, inp.value); st.username = inp.value; await entrarEditor(); }
    catch (er) { decir(/permission|permiso/i.test(er.message) ? 'Ese nombre acaba de ser tomado. Prueba con otro.' : er.message); ok.innerHTML = 'Continuar'; }
  };
  $('#u-salir').onclick = () => api.salir();
}

/* ---------------- editor ---------------- */
function pantallaEditor() {
  const ini = (st.user.nombre || st.user.email || '?').trim().charAt(0).toUpperCase();
  raiz.innerHTML = `<div class="app">
<header class="top">
  <a class="marca" href="/" title="Ir a bvr-studio.com"><img src="/assets/img/logo-bvr.svg" alt="BVR Studio" width="34" height="34"><span>Mi Página Web</span></a>
  <button class="pag-btn" id="b-pags" type="button" title="Mis páginas"><b id="pag-nom"></b>${IC.chev}</button>
  <div class="esp"></div>
  <div class="disp" role="group" aria-label="Vista"><button type="button" data-disp="pc" title="Computadora">${IC.pc}</button><button type="button" data-disp="cel" title="Celular">${IC.cel}</button></div>
  <button class="btn b-sec" id="b-codigo" type="button">${IC.code}Ver código</button>
  <button class="btn b-pri" id="b-pub" type="button">${IC.up}Publicar</button>
  <button class="avatar" id="b-yo" type="button" aria-label="Mi cuenta">${st.user.foto ? `<img src="${esc(st.user.foto)}" alt="" referrerpolicy="no-referrer">` : esc(ini)}</button>
</header>
<div class="cuerpo" id="cuerpo" data-vista="${st.vista}">
  <section class="panel" aria-label="Editor">
    <div class="pasos" role="tablist">${['Negocio', 'Diseño', 'Funciones'].map((p, i) => `<button role="tab" type="button" data-paso="${i}"><span>PASO ${i + 1}</span><b>${p}</b></button>`).join('')}</div>
    <div class="scroll" id="scroll"></div>
    <div class="pie-panel"><div class="medidor"><span id="med-t"></span><i><b id="med-b"></b></i></div><button class="btn b-sec" id="b-sig" type="button"></button></div>
  </section>
  <section class="escenario" aria-label="Vista previa">
    <div class="est-h"><span class="estado" id="estado"></span><span class="mono" style="color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Así se verá tu página</span></div>
    <div class="marco" id="marco"><div class="barra"><i><b></b><b></b><b></b></i><div class="url">${IC.lock}<span id="url"></span></div></div><iframe id="vista" title="Vista previa de tu página" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms"></iframe></div>
  </section>
</div>
<nav class="movil-tabs"><button type="button" data-vista="editar">Editar</button><button type="button" data-vista="ver">Vista previa</button></nav>
</div>`;

  raiz.querySelectorAll('[data-paso]').forEach(b => b.onclick = () => irPaso(+b.dataset.paso));
  raiz.querySelectorAll('[data-disp]').forEach(b => b.onclick = () => { st.disp = b.dataset.disp; pintarDisp(); });
  raiz.querySelectorAll('[data-vista]').forEach(b => b.onclick = () => { st.vista = b.dataset.vista; $('#cuerpo').dataset.vista = st.vista; pintarTabs(); if (st.vista === 'ver') previsualizar(); });
  $('#b-sig').onclick = () => st.paso < 2 ? irPaso(st.paso + 1) : publicar();
  $('#b-pub').onclick = publicar;
  $('#b-codigo').onclick = verCodigo;
  $('#b-pags').onclick = misPaginas;
  $('#b-yo').onclick = menuCuenta;

  const sc = $('#scroll');
  sc.addEventListener('input', onInput);
  sc.addEventListener('change', onChange);
  sc.addEventListener('click', onClick);
  sc.addEventListener('focusout', e => { if (e.target.id === 'slug') { st.slug = slugify(e.target.value); e.target.value = st.slug; cambio(); } });

  pintarDisp(); pintarTabs(); irPaso(st.paso); previsualizar();
}

function pintarDisp() {
  raiz.querySelectorAll('[data-disp]').forEach(b => b.setAttribute('aria-pressed', b.dataset.disp === st.disp));
  $('#marco').classList.toggle('cel', st.disp === 'cel');
}
function pintarTabs() { raiz.querySelectorAll('.movil-tabs [data-vista]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vista === st.vista)); }
function irPaso(n) {
  st.paso = n;
  raiz.querySelectorAll('[data-paso]').forEach(b => b.setAttribute('aria-selected', +b.dataset.paso === n));
  $('#b-sig').innerHTML = n < 2 ? `Siguiente: ${['Diseño', 'Funciones'][n]}` : `${IC.up}Publicar`;
  $('#b-sig').className = 'btn ' + (n < 2 ? 'b-sec' : 'b-pri');
  pintarPanel(); $('#scroll').scrollTop = 0;
}

function pintarCabecera() {
  $('#pag-nom').textContent = st.cfg.nombre || 'Página sin nombre';
  $('#url').textContent = urlCorta();
  const e = $('#estado');
  const sucia = st.publicada !== firma();
  e.className = 'estado ' + (!st.pubSlug ? '' : sucia ? 'cam' : 'pub');
  e.textContent = !st.pubSlug ? 'Borrador' : sucia ? 'Cambios sin publicar' : 'Publicada';
  const b = bytes(), pct = Math.min(100, Math.round(b / LIMITE * 100));
  $('#med-t').textContent = `Espacio usado: ${pct}%`;
  const bar = $('#med-b'); bar.style.width = pct + '%'; bar.style.background = pct > 90 ? 'var(--bad)' : pct > 70 ? 'var(--signal)' : 'var(--ok)';
}

/* ---------- panel ---------- */
const campo = (label, input, ayuda = '') => `<label class="campo">${label}${input}${ayuda ? `<small>${ayuda}</small>` : ''}</label>`;
const inp = (k, v, attrs = '') => `<input class="inp" data-k="${k}" value="${esc(v)}" ${attrs}>`;
const subir = (k, titulo, ayuda, src) => `<label class="subir"><span class="th">${src ? `<img src="${src}" alt="">` : IC.img}</span><div><b>${titulo}</b><small>${src ? 'Toca para cambiarla' : ayuda}</small></div><input type="file" accept="image/*" data-img="${k}">${src ? `<button class="b-del" type="button" data-act="quitar-img" data-k="${k}" aria-label="Quitar">${IC.del}</button>` : ''}</label>`;

function pintarPanel() {
  const c = st.cfg, sc = $('#scroll');
  if (st.paso === 0) {
    sc.innerHTML = `
<div class="grupo"><h3>Tipo de negocio</h3><div class="chips">${Object.entries(RUBROS).map(([k, r]) => `<button type="button" class="chip" data-act="rubro" data-v="${k}" aria-pressed="${c.rubro === k}">${r.nombre}</button>`).join('')}</div>
<p class="nota">Al cambiar el rubro te ponemos textos y funciones de ejemplo. Tu nombre, WhatsApp y fotos se mantienen.</p></div>
<div class="grupo"><h3>Datos principales</h3>
${campo('Nombre del negocio', inp('nombre', c.nombre, 'maxlength="60" placeholder="Ej.: Pollería El Buen Sabor"'))}
${campo('Dirección de tu página', `<div class="pref"><span>${esc(location.host)}/${esc(st.username)}/</span><input class="inp" id="slug" value="${esc(st.slug)}" maxlength="40" spellcheck="false" placeholder="mi-negocio"></div>`, st.pubSlug ? 'Si la cambias, la dirección anterior dejará de funcionar al publicar.' : 'Se crea sola con el nombre. Puedes cambiarla.')}
${campo('Frase corta (eslogan)', inp('eslogan', c.eslogan, 'maxlength="140"'))}
${campo('Descripción', `<textarea class="inp" data-k="descripcion" maxlength="420" rows="3">${esc(c.descripcion)}</textarea>`)}
${campo('WhatsApp del negocio', `<div class="pref"><span>+51</span><input class="inp" data-k="whatsapp" value="${esc(c.whatsapp)}" inputmode="numeric" maxlength="12" placeholder="987 654 321"></div>`, 'Aquí te llegan los pedidos, reservas y mensajes.')}
</div>
<div class="grupo"><h3>Fotos</h3>
${subir('logo', 'Logo', 'Cuadrado, PNG o JPG', c.logo)}
${subir('portada', 'Foto principal', 'Tu local, tu producto estrella o tu equipo', c.portada)}
</div>`;
  } else if (st.paso === 1) {
    sc.innerHTML = `
<div class="grupo"><h3>Color de tu marca</h3><div class="swatches">${COLORES.map(col => `<button type="button" class="sw" style="background:${col}" data-act="color" data-v="${col}" aria-pressed="${c.color.toUpperCase() === col}" aria-label="Color ${col}"></button>`).join('')}
<label class="sw-custom" title="Otro color"><input type="color" data-k="color" value="${esc(c.color)}" aria-label="Elegir otro color"></label></div></div>
<div class="grupo"><h3>Fondo</h3><div class="seg">${[['claro', 'Claro'], ['oscuro', 'Oscuro']].map(([v, t]) => `<button type="button" data-act="tema" data-v="${v}" aria-pressed="${c.tema === v}">${t}</button>`).join('')}</div></div>
<div class="grupo"><h3>Estilo de letra</h3><div class="fuentes">${Object.entries(FUENTES).map(([k, F]) => `<button type="button" class="fuente" data-act="fuente" data-v="${k}" aria-pressed="${c.fuente === k}"><b style="font-family:'${F.d}';font-weight:${k === 'elegante' ? 700 : 800}">Aa</b><span>${F.nombre}</span></button>`).join('')}</div></div>
<p class="nota">Mira el resultado a la derecha${matchMedia('(max-width:900px)').matches ? ' (toca «Vista previa» abajo)' : ''}. Todo se puede cambiar cuando quieras.</p>`;
  } else {
    const r = RUBROS[c.rubro] || RUBROS.otro;
    const faltan = r.recomendadas.filter(k => !c.f[k]);
    sc.innerHTML = `
<div class="reco"><p>Para <b>${esc(r.nombre.toLowerCase())}</b> recomendamos ${r.recomendadas.length} funciones.${faltan.length ? ` Te faltan ${faltan.length}.` : ' Ya las tienes todas.'}</p>${faltan.length ? '<button class="btn b-pri" type="button" data-act="recomendadas">Activar las recomendadas</button>' : ''}</div>
${FUNCIONES.map(([k, t, d]) => {
  const on = !!c.f[k];
  return `<div class="fn${on ? ' on' : ''}" id="fn-${k}"><div class="fn-h"><div><b>${t}${r.recomendadas.includes(k) ? '<span class="tag-r">RECOMENDADA</span>' : ''}</b><small>${d}</small></div>
<span class="sw-t"><input type="checkbox" data-fn="${k}" ${on ? 'checked' : ''} aria-label="${t}"><i></i></span></div>${on ? `<div class="fn-b">${editorFn(k)}</div>` : ''}</div>`;
}).join('')}`;
  }
  pintarCabecera();
}

function filaLista(l, i, campos, conImg) {
  const it = st.cfg[l][i];
  return `<div class="it${conImg ? '' : ' sin-img'}">${conImg ? `<label class="mini" title="Foto">${it.img ? `<img src="${it.img}" alt="">` : IC.img}<input type="file" accept="image/*" data-img="${l}:${i}"></label>` : ''}<div class="campos">${campos}</div><button class="b-del" type="button" data-act="del" data-l="${l}" data-i="${i}" aria-label="Eliminar">${IC.del}</button></div>`;
}
const li = (l, i, f, ph, extra = '') => `<input class="inp" data-l="${l}" data-i="${i}" data-f="${f}" value="${esc(st.cfg[l][i][f] ?? '')}" placeholder="${ph}" ${extra}>`;

function editorFn(k) {
  const c = st.cfg; const sinWa = !c.whatsapp ? '<p class="nota warn">Agrega tu WhatsApp en el paso 1 para que esto funcione.</p>' : '';
  switch (k) {
    case 'catalogo': return `${campo('Título de la sección', inp('catalogoTitulo', c.catalogoTitulo, 'maxlength="50"'))}<div class="lista">${c.catalogo.map((_, i) => filaLista('catalogo', i, `<div class="dos">${li('catalogo', i, 'n', 'Nombre', 'maxlength="60"')}${li('catalogo', i, 'p', 'Precio S/', 'inputmode="decimal" maxlength="9"')}</div>${li('catalogo', i, 'd', 'Descripción corta (opcional)', 'maxlength="140"')}`, true)).join('')}</div>${c.catalogo.length < 24 ? '<button class="b-add" type="button" data-act="add" data-l="catalogo">+ Agregar producto</button>' : ''}`;
    case 'carrito': return `<p class="nota">Tus clientes agregan productos del catálogo y te mandan el pedido completo, con el total, a tu WhatsApp.</p>${!c.f.catalogo ? '<p class="nota warn">Activa también «Catálogo o carta».</p>' : ''}${sinWa}`;
    case 'servicios': return `<div class="lista">${c.servicios.map((_, i) => filaLista('servicios', i, `<div class="dos">${li('servicios', i, 'n', 'Servicio', 'maxlength="60"')}${li('servicios', i, 'p', 'Precio', 'maxlength="30"')}</div>${li('servicios', i, 'd', 'Descripción (opcional)', 'maxlength="180"')}`)).join('')}</div>${c.servicios.length < 12 ? '<button class="b-add" type="button" data-act="add" data-l="servicios">+ Agregar servicio</button>' : ''}`;
    case 'reservas': return `${campo('Texto de la sección', inp('reservaTexto', c.reservaTexto, 'maxlength="140" placeholder="Elige el día y la hora…"'))}<p class="nota">El cliente llena nombre, día, hora y personas, y te llega por WhatsApp.</p>${sinWa}`;
    case 'galeria': return `<div class="gal">${c.galeria.map((g, i) => `<div class="g"><img src="${g}" alt=""><button type="button" data-act="del-gal" data-i="${i}" aria-label="Quitar foto">×</button></div>`).join('')}${c.galeria.length < 8 ? '<label title="Agregar fotos">+<input type="file" accept="image/*" multiple data-img="galeria"></label>' : ''}</div><p class="nota">Hasta 8 fotos. Las comprimimos para que tu página cargue rápido.</p>`;
    case 'opiniones': return `<div class="lista">${c.opiniones.map((o, i) => filaLista('opiniones', i, `<div class="dos">${li('opiniones', i, 'n', 'Nombre del cliente', 'maxlength="40"')}<select class="inp" data-l="opiniones" data-i="${i}" data-f="e" aria-label="Estrellas">${[5, 4, 3].map(n => `<option value="${n}" ${+o.e === n ? 'selected' : ''}>${'★'.repeat(n)}</option>`).join('')}</select></div><textarea class="inp" data-l="opiniones" data-i="${i}" data-f="t" maxlength="240" rows="2" placeholder="Lo que dijo">${esc(o.t)}</textarea>`)).join('')}</div>${c.opiniones.length < 8 ? '<button class="b-add" type="button" data-act="add" data-l="opiniones">+ Agregar opinión</button>' : ''}`;
    case 'horario': return `<div class="hor">${DIAS.map((d, i) => { const h = c.horario[i]; return `<div class="d${h.x ? ' x' : ''}"><span title="${d}">${d.slice(0, 3)}</span><input class="inp" type="time" data-h="${i}" data-f="a" value="${h.a}" aria-label="${d} abre"><input class="inp" type="time" data-h="${i}" data-f="c" value="${h.c}" aria-label="${d} cierra"><label><input type="checkbox" data-h="${i}" data-f="x" ${h.x ? 'checked' : ''}>Cerrado</label></div>`; }).join('')}</div><p class="nota">Tu página mostrará «Abierto ahora» o «Cerrado» según la hora de Lima.</p>`;
    case 'ubicacion': return `${campo('Dirección', inp('direccion', c.direccion, 'maxlength="140" placeholder="Av. Arequipa 1234, Lince"'))}${campo('Referencia (opcional)', inp('referencia', c.referencia, 'maxlength="140" placeholder="Frente al parque"'))}`;
    case 'pagos': return `<div class="fila">${campo('Número de Yape', inp('pagos.yape', c.pagos.yape, 'inputmode="numeric" maxlength="9" placeholder="987654321"'))}${campo('Número de Plin', inp('pagos.plin', c.pagos.plin, 'inputmode="numeric" maxlength="9" placeholder="Opcional"'))}</div>${campo('A nombre de', inp('pagos.titular', c.pagos.titular, 'maxlength="60" placeholder="Nombre que aparece en Yape"'))}`;
    case 'faq': return `<div class="lista">${c.faq.map((_, i) => filaLista('faq', i, `${li('faq', i, 'q', 'Pregunta', 'maxlength="140"')}<textarea class="inp" data-l="faq" data-i="${i}" data-f="a" maxlength="400" rows="2" placeholder="Respuesta">${esc(c.faq[i].a)}</textarea>`)).join('')}</div>${c.faq.length < 10 ? '<button class="b-add" type="button" data-act="add" data-l="faq">+ Agregar pregunta</button>' : ''}`;
    case 'contacto': return `<p class="nota">Un formulario con nombre y mensaje que te llega a tu WhatsApp.</p>${sinWa}`;
    case 'redes': return `${campo('Instagram', inp('redes.instagram', c.redes.instagram, 'placeholder="@tunegocio"'))}${campo('TikTok', inp('redes.tiktok', c.redes.tiktok, 'placeholder="@tunegocio"'))}${campo('Facebook', inp('redes.facebook', c.redes.facebook, 'placeholder="tunegocio"'))}`;
    case 'flotante': return `<p class="nota">Un botón verde de WhatsApp en la esquina de tu página.</p>${sinWa}`;
  }
  return '';
}

/* ---------- eventos del panel ---------- */
function setPath(obj, path, v) { const p = path.split('.'); const last = p.pop(); p.reduce((o, k) => (o[k] ??= {}), obj)[last] = v; }
let tPrev, tBorr;
function cambio(seccion) {
  pintarCabecera();
  clearTimeout(tPrev); tPrev = setTimeout(() => previsualizar(seccion), 280);
  clearTimeout(tBorr); tBorr = setTimeout(guardarBorrador, 500);
}

function onInput(e) {
  const t = e.target, c = st.cfg;
  if (t.id === 'slug') { st.slugManual = true; st.slug = t.value.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40); return cambio(); }
  if (t.dataset.k) {
    let v = t.value;
    if (t.dataset.k === 'whatsapp' || t.dataset.k.startsWith('pagos.') && t.dataset.k !== 'pagos.titular') v = v.replace(/\D/g, '');
    setPath(c, t.dataset.k, v);
    if (t.dataset.k === 'nombre' && !st.slugManual) { st.slug = slugify(v); const s = $('#slug'); if (s) s.value = st.slug; }
    if (t.dataset.k === 'color') raiz.querySelectorAll('[data-act="color"]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    return cambio();
  }
  if (t.dataset.l) { c[t.dataset.l][+t.dataset.i][t.dataset.f] = t.value; return cambio(); }
  if (t.dataset.h && t.type === 'time') { c.horario[+t.dataset.h][t.dataset.f] = t.value; return cambio('visitanos'); }
}

async function onChange(e) {
  const t = e.target, c = st.cfg;
  if (t.dataset.fn) {
    const k = t.dataset.fn; c.f[k] = t.checked;
    if (t.checked && k === 'carrito') c.f.catalogo = true;
    if (t.checked && (k === 'catalogo' || k === 'carrito') && !c.catalogo.length) c.catalogo.push({ n: 'Producto 1', d: '', p: 10 });
    if (t.checked && k === 'servicios' && !c.servicios.length) c.servicios.push({ n: 'Servicio 1', d: '', p: '' });
    if (t.checked && k === 'faq' && !c.faq.length) c.faq.push({ q: '¿Hacen envíos?', a: 'Sí, escríbenos por WhatsApp.' });
    if (t.checked && k === 'opiniones' && !c.opiniones.length) c.opiniones.push({ n: 'Cliente feliz', t: 'Excelente atención.', e: 5 });
    const y = $('#scroll').scrollTop; pintarPanel(); $('#scroll').scrollTop = y;
    const ids = { catalogo: 'catalogo', carrito: 'catalogo', servicios: 'servicios', reservas: 'reservas', galeria: 'galeria', opiniones: 'opiniones', horario: 'visitanos', ubicacion: 'visitanos', pagos: 'pagos', faq: 'faq', contacto: 'contacto' };
    return cambio(t.checked ? ids[k] : null);
  }
  if (t.dataset.h && t.type === 'checkbox') { c.horario[+t.dataset.h].x = t.checked; t.closest('.d').classList.toggle('x', t.checked); return cambio('visitanos'); }
  if (t.dataset.img) {
    const files = [...t.files]; if (!files.length) return;
    const k = t.dataset.img;
    try {
      if (k === 'logo') c.logo = await comprimir(files[0], 320, .85, true);
      else if (k === 'portada') c.portada = await comprimir(files[0], 1400, .72);
      else if (k === 'galeria') { for (const f of files.slice(0, 8 - c.galeria.length)) c.galeria.push(await comprimir(f, 1100, .7)); }
      else { const [l, i] = k.split(':'); c[l][+i].img = await comprimir(files[0], 640, .7); }
    } catch (er) { toast(er.message || 'No pudimos leer esa imagen.'); }
    const y = $('#scroll').scrollTop; pintarPanel(); $('#scroll').scrollTop = y;
    cambio(k === 'galeria' ? 'galeria' : k.startsWith('catalogo') ? 'catalogo' : null);
  }
}

function onClick(e) {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const c = st.cfg, a = b.dataset.act;
  if (a === 'quitar-img') { e.preventDefault(); c[b.dataset.k] = ''; }
  else if (a === 'rubro') {
    const n = nuevaConfig(b.dataset.v);
    for (const k of ['nombre', 'whatsapp', 'direccion', 'referencia', 'logo', 'portada', 'pagos', 'redes', 'galeria']) n[k] = c[k];
    if (c.galeria.length) n.f.galeria = true;
    st.cfg = n;
  }
  else if (a === 'color') c.color = b.dataset.v;
  else if (a === 'tema') c.tema = b.dataset.v;
  else if (a === 'fuente') c.fuente = b.dataset.v;
  else if (a === 'recomendadas') { (RUBROS[c.rubro] || RUBROS.otro).recomendadas.forEach(k => c.f[k] = true); if (!c.catalogo.length && c.f.catalogo) c.catalogo.push({ n: 'Producto 1', d: '', p: 10 }); toast('Funciones recomendadas activadas'); }
  else if (a === 'add') { const vac = { catalogo: { n: '', d: '', p: '' }, servicios: { n: '', d: '', p: '' }, opiniones: { n: '', t: '', e: 5 }, faq: { q: '', a: '' } }; c[b.dataset.l].push(vac[b.dataset.l]); }
  else if (a === 'del') c[b.dataset.l].splice(+b.dataset.i, 1);
  else if (a === 'del-gal') c.galeria.splice(+b.dataset.i, 1);
  else return;
  const y = $('#scroll').scrollTop; pintarPanel(); $('#scroll').scrollTop = y;
  if (a === 'add') { const ins = [...$('#scroll').querySelectorAll(`[data-l="${b.dataset.l}"][data-f]`)]; ins.at(-1)?.focus(); ins.at(-1)?.scrollIntoView({ block: 'nearest' }); }
  cambio();
}

/* ---------- vista previa ---------- */
function previsualizar(seccion) {
  const fr = $('#vista'); if (!fr) return;
  let y = 0; try { y = fr.contentWindow.scrollY; } catch {}
  fr.onload = () => { try { const w = fr.contentWindow; const el = seccion && w.document.getElementById(seccion); if (el) el.scrollIntoView({ behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); else w.scrollTo(0, y); } catch {} };
  fr.srcdoc = generarHTML(st.cfg, { base: location.origin, usuario: st.username, slug: st.slug || 'mi-negocio' });
}

/* ---------- publicar ---------- */
function ventana(html, ancho = false) {
  document.querySelector('.velo')?.remove();
  const v = document.createElement('div'); v.className = 'velo';
  v.innerHTML = `<div class="modal${ancho ? ' ancho' : ''}" role="dialog" aria-modal="true">${html}</div>`;
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-cerrar]')) v.remove(); });
  document.body.append(v);
  const esc_ = e => { if (e.key === 'Escape') { v.remove(); document.removeEventListener('keydown', esc_); } };
  document.addEventListener('keydown', esc_);
  v.querySelector('button, a, input')?.focus();
  return v;
}
const cerrarX = '<button class="btn b-sec" type="button" data-cerrar>Cerrar</button>';

async function copiar(t, btn) {
  try { await navigator.clipboard.writeText(t); btn.textContent = 'Copiado'; setTimeout(() => btn.textContent = 'Copiar', 1500); }
  catch { toast('Selecciona el texto y cópialo'); }
}

async function publicar() {
  const c = st.cfg;
  st.slug = slugify(st.slug || c.nombre); const s = $('#slug'); if (s) s.value = st.slug;
  const err = !c.nombre?.trim() ? 'Ponle nombre a tu negocio en el paso 1.'
    : !SLUG_RE.test(st.slug) ? 'Escribe una dirección para tu página en el paso 1 (letras, números y guiones).'
    : bytes() > LIMITE ? 'Tu página pesa demasiado. Quita algunas fotos de la galería o del catálogo.' : '';
  if (err) { toast(err); if (!c.nombre?.trim() || !SLUG_RE.test(st.slug)) irPaso(0); return; }
  const btns = [$('#b-pub'), $('#b-sig')]; btns.forEach(b => b.disabled = true);
  const t0 = $('#b-pub').innerHTML; $('#b-pub').innerHTML = '<span class="spin"></span>Publicando';
  try {
    const nuevo = st.pubSlug !== st.slug;
    if (nuevo) {
      if (await api.existe(st.username, st.slug)) throw new Error('Ya tienes otra página con esa dirección. Cámbiala en el paso 1.');
      if (!st.pubSlug && st.paginas.length >= MAX_PAGINAS) throw new Error(`Puedes tener hasta ${MAX_PAGINAS} páginas. Elimina una en «Mis páginas».`);
    }
    await api.guardar(st.user.uid, st.username, st.slug, limpiar(c));
    if (st.pubSlug && st.pubSlug !== st.slug) await api.borrar(st.username, st.pubSlug);
    st.pubSlug = st.slug; st.publicada = firma(); guardarBorrador();
    st.paginas = await api.listar(st.user.uid);
    pintarCabecera();
    const url = urlPublica();
    const v = ventana(`<div class="modal-h"><h2>¡Tu página está publicada!</h2></div>
<p style="color:var(--muted)">Cualquier persona puede verla en esta dirección. Compártela en tus redes y por WhatsApp.</p>
<div class="link-pub"><code>${esc(url.replace(/^https?:\/\//, ''))}</code><button class="btn b-sec" type="button" id="m-copiar">Copiar</button></div>
${MODO === 'demo' ? '<p class="demo">Modo demo: este enlace solo funciona en este navegador hasta que configures Firebase.</p>' : ''}
<div class="acciones">${cerrarX}<a class="btn b-pri" href="${esc(url)}" target="_blank" rel="noopener">Abrir mi página</a></div>`);
    $('#m-copiar', v).onclick = e => copiar(url, e.currentTarget);
  } catch (e) { toast(e.message); }
  finally { btns.forEach(b => b.disabled = false); $('#b-pub').innerHTML = t0; }
}

/* ---------- código ---------- */
function verCodigo() {
  const html = generarHTML(st.cfg, { base: 'https://bvr-studio.com', usuario: st.username, slug: st.slug || 'mi-negocio' });
  const v = ventana(`<div class="modal-h"><h2>Código de tu página</h2><span class="mono" style="color:var(--muted)">${(html.length / 1024).toFixed(0)} KB · HTML</span></div>
<p style="color:var(--muted)">Nuestro sistema escribe este código por ti cada vez que cambias algo. No necesitas tocarlo.</p>
<pre class="codigo" tabindex="0">${esc(html.replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+/=]{60,}/g, m => m.slice(0, 48) + '…'))}</pre>
<div class="acciones">${cerrarX}<button class="btn b-sec" type="button" id="m-copiar">Copiar</button><a class="btn b-pri" id="m-bajar" download="${esc(st.slug || 'mi-pagina')}.html">Descargar .html</a></div>`, true);
  $('#m-copiar', v).onclick = e => copiar(html, e.currentTarget);
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  $('#m-bajar', v).href = url;
}

/* ---------- mis páginas ---------- */
function misPaginas(confirmar = null) {
  const sucia = st.publicada !== firma();
  const v = ventana(`<div class="modal-h"><h2>Mis páginas</h2><span class="mono" style="color:var(--muted)">${st.paginas.length} de ${MAX_PAGINAS}</span></div>
<div class="pags">${st.paginas.map(p => `<div class="pg${p.slug === st.pubSlug ? ' act' : ''}"><div><b>${esc(p.cfg.nombre)}</b><small>${esc(location.host)}/${esc(p.username)}/${esc(p.slug)}/</small></div>
${p.slug === st.pubSlug ? '<span class="estado pub">Abierta</span>' : `<button class="btn b-sec" type="button" data-editar="${esc(p.slug)}">Editar</button>`}
<a class="btn b-txt" href="${esc(urlPublica(p.username, p.slug))}" target="_blank" rel="noopener">Ver</a>
<button class="b-del" type="button" data-borrar="${esc(p.slug)}" aria-label="Eliminar ${esc(p.cfg.nombre)}">${IC.del}</button></div>
${confirmar === p.slug ? `<div class="confirma"><span style="flex:1">¿Eliminar «${esc(p.cfg.nombre)}»? Su dirección dejará de funcionar.</span><button class="btn b-sec" type="button" data-no>Cancelar</button><button class="btn b-pri" type="button" data-si="${esc(p.slug)}" style="background:var(--bad);color:#fff">Eliminar</button></div>` : ''}`).join('') || '<p style="color:var(--muted)">Todavía no publicas ninguna página.</p>'}</div>
${!st.pubSlug ? '<p class="nota">La página que estás editando aún no está publicada.</p>' : ''}
${sucia ? '<p class="nota warn">Tienes cambios sin publicar. Si abres otra página, se pierden.</p>' : ''}
<div class="acciones">${cerrarX}${st.paginas.length < MAX_PAGINAS || !st.pubSlug ? '<button class="btn b-pri" type="button" id="m-nueva">+ Nueva página</button>' : ''}</div>`);
  v.addEventListener('click', async e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.id === 'm-nueva') { nuevaPagina(); guardarBorrador(); v.remove(); pantallaEditor(); toast('Página nueva: empieza eligiendo tu rubro'); }
    else if (t.dataset.editar) { cargarPagina(st.paginas.find(p => p.slug === t.dataset.editar)); guardarBorrador(); v.remove(); pantallaEditor(); }
    else if (t.dataset.borrar) misPaginas(t.dataset.borrar);
    else if ('no' in t.dataset) misPaginas();
    else if (t.dataset.si) {
      t.disabled = true;
      try {
        await api.borrar(st.username, t.dataset.si);
        if (t.dataset.si === st.pubSlug) { st.pubSlug = null; st.publicada = null; guardarBorrador(); }
        st.paginas = await api.listar(st.user.uid); misPaginas(); pintarCabecera(); toast('Página eliminada');
      } catch (er) { toast(er.message); t.disabled = false; }
    }
  });
}

function menuCuenta() {
  const ya = document.querySelector('.menu'); if (ya) return ya.remove();
  const m = document.createElement('div'); m.className = 'menu';
  m.innerHTML = `<p>${esc(st.user.email || '')}<br><b style="color:var(--paper)">@${esc(st.username)}</b></p><button type="button" data-m="pags">Mis páginas</button><a href="/" target="_blank" rel="noopener">Ir a bvr-studio.com</a><button type="button" data-m="salir">Cerrar sesión</button>`;
  document.body.append(m);
  m.onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; m.remove(); if (b.dataset.m === 'pags') misPaginas(); else api.salir(); };
  setTimeout(() => document.addEventListener('click', function f(e) { if (!m.contains(e.target)) { m.remove(); document.removeEventListener('click', f); } }), 0);
}

iniciar();
