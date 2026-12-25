import test from 'node:test';
import assert from 'node:assert/strict';
import { targetSize } from '../src/lib/compress-image.js';
import { newMuseumId, isMuseumId } from '../src/lib/id.js';
import { quadMatrix } from '../src/museum/media/projection.js';

test('görsel boyutu: oran, sınır, büyütmeme', () => {
  const a = targetSize(4000, 3000, 1, 512); assert.deepEqual([a.dw, a.dh, a.sx, a.sy], [512, 512, 500, 0]);
  const b = targetSize(3000, 4000, 3.2 / 2.28, 1024); assert.equal(b.dw, 1024); assert.equal(b.dh, 730);
  const c = targetSize(300, 200, null, 1024); assert.deepEqual([c.dw, c.dh], [300, 200]);
});
test('müze kimliği', () => { const s = new Set(Array.from({ length: 500 }, () => newMuseumId())); assert.equal(s.size, 500); for (const x of s) assert.ok(isMuseumId(x), x); assert.ok(!isMuseumId('../../etc')); });
test('perde matrisi köşeleri yerine oturtur', () => {
  const q = [[100, 50], [420, 80], [400, 300], [90, 260]], m = quadMatrix(q);
  const f = (x, y) => { const w = m[3] * x + m[7] * y + m[15]; return [(m[0] * x + m[4] * y + m[12]) / w, (m[1] * x + m[5] * y + m[13]) / w]; };
  [[0, 0], [640, 0], [640, 360], [0, 360]].forEach(([x, y], i) => f(x, y).forEach((v, k) => assert.ok(Math.abs(v - q[i][k]) < 1e-6)));
});
