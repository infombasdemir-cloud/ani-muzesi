/* Karıştırılan harfler (0/o, 1/l/i) çıkarılmış 31 harflik alfabe; 10 harf ≈ 8×10^14 olasılık: adres tahmin edilemez */
const ALFABE = '23456789abcdefghjkmnpqrstuvwxyz';
export function newMuseumId(n = 10) {
  let s = '';
  while (s.length < n) for (const b of crypto.getRandomValues(new Uint8Array(n * 2))) if (b < 248 && s.length < n) s += ALFABE[b % 31];
  return s;
}
export const isMuseumId = (s) => /^[2-9a-hjkmnp-z]{10}$/.test(s);
