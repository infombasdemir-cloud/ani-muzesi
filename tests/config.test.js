import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultConfig, normalizeConfig, parseYouTubeId, parseMediaLink, splitTitle, imageRefs, mapImages, engineTexts } from '../src/config/museum-config.js';

test('varsayılan yapılandırma süzgeçten değişmeden geçer', () => assert.deepEqual(normalizeConfig(defaultConfig()), defaultConfig()));
test('bozuk veri varsayılana döner', () => { for (const x of [null, 5, 'a', [], { paintings: 'x', vinyls: [null, 3], uWall: 7 }]) assert.deepEqual(normalizeConfig(x), defaultConfig()); });
test('zararlı adresler ve tanınmayan alanlar atılır', () => {
  const c = defaultConfig();
  c.paintings[0].img = 'javascript:alert(1)'; c.mosaic.img = 'https://kotu.site/a.webp'; c.vinyls[0].music = { type: 'file', ref: 'http://a.b/c.mp3' };
  c.projection = { type: 'youtube', ref: '"><script>' }; c.signs.tomb.accent = 'red;background:url(x)'; c.kotu = 1; c.museum.title = 'x'.repeat(999);
  const n = normalizeConfig(c);
  assert.equal(n.paintings[0].img, null); assert.equal(n.mosaic.img, null); assert.equal(n.vinyls[0].music.type, 'melody');
  assert.equal(n.projection.type, 'none'); assert.equal(n.signs.tomb.accent, '#c9a24a'); assert.equal(n.kotu, undefined); assert.equal(n.museum.title.length, 40);
});
test('YouTube adresleri', () => {
  for (const u of ['https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3', 'https://youtu.be/dQw4w9WgXcQ?si=1', 'https://m.youtube.com/shorts/dQw4w9WgXcQ', 'https://music.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ']) assert.equal(parseYouTubeId(u), 'dQw4w9WgXcQ');
  for (const u of ['https://kotu.com/watch?v=dQw4w9WgXcQ', 'https://youtube.com.kotu.com/watch?v=dQw4w9WgXcQ', '']) assert.equal(parseYouTubeId(u), null);
  assert.equal(parseMediaLink('https://a.com/x.mp3', 'video'), null);
  assert.equal(parseMediaLink('https://a.com/x.mp4', 'video').type, 'file');
});
test('tabela bölme ve görsel adresleri', () => {
  assert.deepEqual(splitTitle('ANI MÜZESİ'), ['ANI', 'MÜZESİ']);
  assert.deepEqual(splitTitle('Ece ile Can Müzesi'), ['Ece ile', 'Can Müzesi']);
  const c = defaultConfig(), h = 'a'.repeat(64); c.paintings[3].img = 'local:' + h;
  assert.deepEqual(imageRefs(normalizeConfig(c)), ['local:' + h]);
  assert.equal(mapImages(c, () => 'media:u/' + h + '.webp').paintings[3].img, 'media:u/' + h + '.webp');
  assert.equal(engineTexts(c).arts[1].bekle, true);
});
test('yapılandırma veritabanı sınırının altında kalır', () => {
  const c = defaultConfig(), u = 'ğ'.repeat(999), h = 'media:' + 'a'.repeat(36) + '/' + 'b'.repeat(64) + '.webp';
  c.museum = { title: u, subtitle: u, intro: u }; c.welcome = { title: u, text: u };
  c.paintings.forEach((p) => Object.assign(p, { tag: u, title: u, note: u, img: h })); c.vinyls.forEach((v) => Object.assign(v, { title: u, img: h, music: { type: 'file', ref: 'https://a.co/' + 'x'.repeat(480) + '.mp3' } }));
  for (const k in c.uWall) c.uWall[k].forEach((x) => Object.assign(x, { title: u, text: u }));
  assert.ok(Buffer.byteLength(JSON.stringify(normalizeConfig(c))) < 60000);
});
