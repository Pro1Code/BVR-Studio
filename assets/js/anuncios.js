// Anuncios de Google AdSense en las páginas de los usuarios (bvr-studio.com/usuario/titulo/).
// Solo cambia los dos números de abajo cuando AdSense te los dé (la guía dice cuándo).
export const ANUNCIOS = {
  cliente: 'ca-pub-9060856443480486',   // ID de editor: ca-pub- + 16 números
  bloque: '0000000000',                 // data-ad-slot del bloque «BVR - pie de pagina»
  // Páginas que NO deben mostrar anuncios (por ejemplo, si alguien publica algo que va contra las políticas
  // mientras decides si borrarla). Formato: 'usuario/titulo'
  sinAnuncios: [
    // 'usuario-ejemplo/su-pagina',
  ],
};

// Los anuncios solo salen en el dominio real: nunca en localhost, en vistas previas ni en el editor.
export function anuncioPara(usuario, slug) {
  const { cliente, bloque, sinAnuncios } = ANUNCIOS;
  if (!/^ca-pub-\d{16}$/.test(cliente) || /^ca-pub-0+$/.test(cliente) || !/^\d{6,}$/.test(bloque) || /^0+$/.test(bloque)) return null;
  if (!/(^|\.)bvr-studio\.com$/.test(location.hostname)) return null;
  if (sinAnuncios.includes(`${usuario}/${slug}`)) return null;
  const texto = `Hola BVR Studio, quiero reportar la página bvr-studio.com/${usuario}/${slug}/ porque: `;
  return { cliente, bloque, reportar: 'https://wa.me/51943373206?text=' + encodeURIComponent(texto) };
}
