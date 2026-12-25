/* Cihaz sınıfı: düşük donanımlı telefonlarda piksel oranı ve eşzamanlı indirme sınırlanır.
   deviceMemory yalnız Chromium'da vardır; iPhone'larda motorun yükleme ekranındaki kendi ölçümü devreye girer. */
export function deviceProfile() {
  const touch = matchMedia('(pointer:coarse)').matches;
  const mem = navigator.deviceMemory || 0, cores = navigator.hardwareConcurrency || 8;
  const save = !!(navigator.connection && navigator.connection.saveData);
  const low = touch && ((mem && mem <= 4) || cores <= 4);
  return { touch, low, maxPixelRatio: low ? 1.25 : 2, imageConcurrency: low || save ? 2 : 4 };
}
