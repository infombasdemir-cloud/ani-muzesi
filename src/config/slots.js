/* Müzede özelleştirilebilen yerlerin listesi. Buradaki sıra ve numaralar 3B sahnedeki yerlerle eşleşir. */

/** Ana salondaki 16 tablo: `engine` motorun içindeki tablo numarası, `name` düzenleyicide görünen yer */
export const PAINTINGS = [
  { id: 'p01', engine: 14, name: 'Karşı duvar 1 (en sol)' },
  { id: 'p02', engine: 0, name: 'Karşı duvar 2' },
  { id: 'p03', engine: 15, name: 'Karşı duvar 3' },
  { id: 'p04', engine: 1, name: 'Karşı duvar 4' },
  { id: 'p05', engine: 16, name: 'Karşı duvar 5' },
  { id: 'p06', engine: 2, name: 'Karşı duvar 6 (en sağ)' },
  { id: 'p07', engine: 3, name: 'Sol duvar, giriş tarafı' },
  { id: 'p08', engine: 5, name: 'Sol duvar, uç taraf' },
  { id: 'p09', engine: 4, name: 'Sağ duvar, giriş tarafı' },
  { id: 'p10', engine: 6, name: 'Sağ duvar, uç taraf' },
  { id: 'p11', engine: 20, name: 'Giriş duvarı 1 (en sol)' },
  { id: 'p12', engine: 12, name: 'Giriş duvarı 2' },
  { id: 'p13', engine: 19, name: 'Giriş duvarı 3' },
  { id: 'p14', engine: 21, name: 'Giriş duvarı 4' },
  { id: 'p15', engine: 13, name: 'Giriş duvarı 5' },
  { id: 'p16', engine: 22, name: 'Giriş duvarı 6 (en sağ)' },
];

/** 5x5 plak duvarı: çift numaralılar kare zarflı ve çalınabilir, tekler dönen görsel plak */
export const VINYLS = Array.from({ length: 25 }, (_, i) => ({
  id: 'v' + String(i + 1).padStart(2, '0'),
  engine: i,
  sleeved: i % 2 === 0,
}));

/** Lahdin çevresindeki U duvar yazısı: `engine` motorun kullandığı ad */
export const U_WALL = [
  { id: 'left', engine: 'nich2', name: 'Sol duvar', count: 2 },
  { id: 'center', engine: 'nich3', name: 'Orta duvar', count: 3 },
  { id: 'right', engine: 'nich', name: 'Sağ duvar', count: 2 },
];

/** Yüklenen görsellerin kırpılacağı oran (en/boy) ve en uzun kenarı */
export const IMAGE_SPECS = {
  painting: { aspect: 3.2 / 2.28, maxEdge: 1024 },
  lounge: { aspect: 1.9 / 0.85, maxEdge: 1024 },
  mosaic: { aspect: 512 / 656, maxEdge: 1024 },
  sleeve: { aspect: 1, maxEdge: 512 },
  disc: { aspect: 1, maxEdge: 512 },
  tomb: { aspect: null, maxEdge: 1024 },
};

/** Hazır müzik kitaplığı: motorun kendi ürettiği ezgiler; dosya indirmez, telif sorunu yok */
export const MELODIES = ['Gece', 'Sabah', 'Hüzün', 'Yolculuk'];
