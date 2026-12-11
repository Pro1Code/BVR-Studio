// Capa de datos: Firebase (Auth + Firestore) si está configurado, o "modo demo" en el navegador.
import { firebaseConfig } from './firebase-config.js';

const V = '10.12.2';
const CDN = `https://www.gstatic.com/firebasejs/${V}`;
export const MODO = firebaseConfig.apiKey ? 'firebase' : 'demo';

export const RESERVADOS = new Set(['crear', 'assets', 'admin', 'api', 'login', 'www', 'bvr', 'bvr-studio', 'bvrstudio', 'studio',
  'soporte', 'ayuda', 'contacto', 'precios', 'planes', 'blog', 'app', 'apps', 'cuenta', 'usuario', 'usuarios', 'pagina', 'paginas',
  'index', '404', 'robots', 'sitemap', 'favicon', 'static', 'cdn', 'mail', 'correo', 'bruno', 'brunovilchez', 'cevichepos']);
export const USUARIO_RE = /^[a-z0-9](?:[a-z0-9-]{1,22}[a-z0-9])$/;
export const MAX_PAGINAS = 3;
const pid = (u, s) => `${u}__${s}`;

let api;

/* ---------------- Firebase ---------------- */
async function firebase() {
  const [{ initializeApp }, A, F] = await Promise.all([
    import(`${CDN}/firebase-app.js`), import(`${CDN}/firebase-auth.js`), import(`${CDN}/firebase-firestore.js`)]);
  const app = initializeApp(firebaseConfig);
  const auth = A.getAuth(app);
  auth.languageCode = 'es';
  const db = F.getFirestore(app);
  const errores = {
    'auth/account-exists-with-different-credential': 'Ese correo ya está registrado con otro método. Entra con Google o con correo.',
    'auth/popup-closed-by-user': 'Cerraste la ventana antes de terminar.',
    'auth/popup-blocked': 'Tu navegador bloqueó la ventana. Permite ventanas emergentes e inténtalo otra vez.',
    'auth/invalid-credential': 'Correo o contraseña incorrectos.',
    'auth/wrong-password': 'Contraseña incorrecta.',
    'auth/user-not-found': 'No hay una cuenta con ese correo.',
    'auth/email-already-in-use': 'Ese correo ya tiene cuenta. Elige «Ya tengo cuenta».',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/invalid-email': 'Ese correo no es válido.',
    'auth/unauthorized-domain': 'Falta autorizar este dominio en Firebase (Authentication → Configuración → Dominios autorizados).',
    'auth/too-many-requests': 'Demasiados intentos. Espera unos minutos.',
    'permission-denied': 'No tienes permiso para hacer eso.',
  };
  const traducir = e => new Error(errores[e?.code] || e?.message || 'Algo salió mal. Inténtalo otra vez.');
  const w = fn => async (...a) => { try { return await fn(...a); } catch (e) { throw traducir(e); } };
  const usuario = u => u && { uid: u.uid, email: u.email, nombre: u.displayName || '', foto: u.photoURL || '' };

  return {
    onAuth: cb => A.onAuthStateChanged(auth, u => cb(usuario(u))),
    google: w(() => A.signInWithPopup(auth, new A.GoogleAuthProvider())),
    github: w(() => A.signInWithPopup(auth, new A.GithubAuthProvider())),
    correo: w((email, pass, crear) => crear ? A.createUserWithEmailAndPassword(auth, email, pass) : A.signInWithEmailAndPassword(auth, email, pass)),
    recuperar: w(email => A.sendPasswordResetEmail(auth, email)),
    salir: () => A.signOut(auth),
    perfil: w(async uid => (await F.getDoc(F.doc(db, 'users', uid))).data() || null),
    disponible: w(async name => !RESERVADOS.has(name) && !(await F.getDoc(F.doc(db, 'usernames', name))).exists()),
    reservar: w(async (uid, name) => {
      const b = F.writeBatch(db);
      b.set(F.doc(db, 'usernames', name), { uid });
      b.set(F.doc(db, 'users', uid), { username: name, creado: F.serverTimestamp() });
      await b.commit();
    }),
    listar: w(async uid => (await F.getDocs(F.query(F.collection(db, 'pages'), F.where('uid', '==', uid))))
      .docs.map(d => d.data()).sort((a, b) => (b.actualizado?.seconds || 0) - (a.actualizado?.seconds || 0))),
    existe: w(async (u, s) => (await F.getDoc(F.doc(db, 'pages', pid(u, s)))).exists()),
    guardar: w(async (uid, u, s, cfg) => F.setDoc(F.doc(db, 'pages', pid(u, s)), { uid, username: u, slug: s, cfg, actualizado: F.serverTimestamp() })),
    borrar: w(async (u, s) => F.deleteDoc(F.doc(db, 'pages', pid(u, s)))),
    publica: w(async (u, s) => (await F.getDoc(F.doc(db, 'pages', pid(u, s)))).data() || null),
  };
}

/* ---------------- Modo demo (navegador) ---------------- */
function demo() {
  const K = 'bvr-demo-db', KU = 'bvr-demo-user';
  const leer = () => { try { return JSON.parse(localStorage.getItem(K)) || { users: {}, usernames: {}, pages: {} }; } catch { return { users: {}, usernames: {}, pages: {} }; } };
  const escribir = d => { try { localStorage.setItem(K, JSON.stringify(d)); } catch { throw new Error('El navegador no tiene espacio para guardar (modo demo).'); } };
  let cbs = [];
  const yo = () => { try { return JSON.parse(localStorage.getItem(KU)); } catch { return null; } };
  const entrar = (email, nombre) => { const u = { uid: 'demo-' + email.replace(/\W/g, ''), email, nombre, foto: '' }; try { localStorage.setItem(KU, JSON.stringify(u)); } catch {} cbs.forEach(c => c(u)); };
  const espera = (ms = 250) => new Promise(r => setTimeout(r, ms));
  return {
    onAuth: cb => { cbs.push(cb); setTimeout(() => cb(yo()), 0); },
    google: async () => { await espera(); entrar('demo@gmail.com', 'Usuario Demo'); },
    github: async () => { await espera(); entrar('demo@github.com', 'Usuario Demo'); },
    correo: async (email, pass) => { await espera(); if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Ese correo no es válido.'); if ((pass || '').length < 6) throw new Error('La contraseña debe tener al menos 6 caracteres.'); entrar(email, ''); },
    recuperar: async () => { await espera(); },
    salir: async () => { try { localStorage.removeItem(KU); } catch {} cbs.forEach(c => c(null)); },
    perfil: async uid => leer().users[uid] || null,
    disponible: async name => !RESERVADOS.has(name) && !leer().usernames[name],
    reservar: async (uid, name) => { const d = leer(); if (d.usernames[name]) throw new Error('Ese nombre ya está tomado.'); d.usernames[name] = { uid }; d.users[uid] = { username: name }; escribir(d); },
    listar: async uid => Object.values(leer().pages).filter(p => p.uid === uid).sort((a, b) => b.actualizado - a.actualizado),
    existe: async (u, s) => !!leer().pages[pid(u, s)],
    guardar: async (uid, u, s, cfg) => { await espera(400); const d = leer(); d.pages[pid(u, s)] = { uid, username: u, slug: s, cfg, actualizado: Date.now() }; escribir(d); },
    borrar: async (u, s) => { const d = leer(); delete d.pages[pid(u, s)]; escribir(d); },
    publica: async (u, s) => leer().pages[pid(u, s)] || null,
  };
}

export async function datos() {
  if (!api) api = MODO === 'firebase' ? await firebase() : demo();
  return api;
}
