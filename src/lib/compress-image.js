/* Görseli sunucuya gitmeden ÖNCE, tarayıcıda küçültür:
   1) çerçevenin oranına göre ortadan kırpar  2) en uzun kenarı sınıra indirir (büyütmez)
   3) WebP'ye çevirir  4) hedef boyuta inene kadar kaliteyi kademeli düşürür.
   Tarayıcı canvas ile WebP yazamıyorsa (Safari) küçük bir WebAssembly kodlayıcı yalnız o anda indirilir;
   o da olmazsa JPEG kullanılır. */

const MAX_INPUT = 40 * 1024 * 1024;

async function decode(file) {
  if (file.size > MAX_INPUT) throw new Error('Bu görsel çok büyük (en fazla 40 MB).');
  if ('createImageBitmap' in self) { try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch { /* <img> ile denenir */ } }
  const url = URL.createObjectURL(file);
  try { const im = new Image(); im.src = url; await im.decode(); return im; }
  catch { throw new Error('Bu dosya açılamadı. JPG, PNG veya WebP bir görsel seçin.'); }
  finally { setTimeout(() => URL.revokeObjectURL(url), 0); }
}

const tuval = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const toBlob = (c, type, q) => new Promise((ok) => c.toBlob(ok, type, q));

/** Yalnız boyut hesabı: test edilebilsin diye ayrı */
export function targetSize(w, h, aspect, maxEdge) {
  let sw = w, sh = h;
  if (aspect) { if (w / h > aspect) sw = h * aspect; else sh = w / aspect; }
  const k = Math.min(1, maxEdge / Math.max(sw, sh));
  return { sx: (w - sw) / 2, sy: (h - sh) / 2, sw, sh, dw: Math.max(1, Math.round(sw * k)), dh: Math.max(1, Math.round(sh * k)) };
}

async function encode(canvas, quality) {
  const b = await toBlob(canvas, 'image/webp', quality);
  if (b && b.type === 'image/webp') return b;
  try {
    const { default: enc } = await import('@jsquash/webp/encode');
    const px = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
    return new Blob([await enc(px, { quality: Math.round(quality * 100) })], { type: 'image/webp' });
  } catch (e) { console.warn('WebP kodlayıcı yüklenemedi, JPEG kullanılıyor:', e); }
  const j = await toBlob(canvas, 'image/jpeg', quality);
  if (!j) throw new Error('Görsel dönüştürülemedi.');
  return j;
}

export async function compressImage(file, { aspect = null, maxEdge = 1024, quality = 0.82, targetBytes = maxEdge <= 512 ? 60_000 : 160_000 } = {}) {
  const im = await decode(file);
  const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height;
  const t = targetSize(w, h, aspect, maxEdge);
  /* çok büyük fotoğraf tek adımda küçültülürse pürüzlenir: yarı yarıya inilir */
  let src = im, { sx, sy, sw, sh } = t;
  while (sw / 2 > t.dw) {
    const c = tuval(Math.round(sw / 2), Math.round(sh / 2)), g = c.getContext('2d');
    g.imageSmoothingQuality = 'high'; g.drawImage(src, sx, sy, sw, sh, 0, 0, c.width, c.height);
    if (src !== im) src.width = 0; src = c; sx = sy = 0; sw = c.width; sh = c.height;
  }
  const out = tuval(t.dw, t.dh), g = out.getContext('2d', { willReadFrequently: true });
  g.fillStyle = '#fff'; g.fillRect(0, 0, t.dw, t.dh); /* saydam PNG'ler siyaha dönmesin */
  g.imageSmoothingQuality = 'high'; g.drawImage(src, sx, sy, sw, sh, 0, 0, t.dw, t.dh);
  if (im.close) im.close(); if (src !== im) src.width = 0;

  let q = quality, blob = await encode(out, q);
  while (blob.size > targetBytes && q > 0.5) { q -= 0.1; blob = await encode(out, q); }
  out.width = 0; /* iOS canvas belleğini hemen geri verir */
  const oz = new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()));
  return { blob, width: t.dw, height: t.dh, ext: blob.type === 'image/webp' ? 'webp' : 'jpg', hash: [...oz].map((x) => x.toString(16).padStart(2, '0')).join(''), before: file.size };
}
