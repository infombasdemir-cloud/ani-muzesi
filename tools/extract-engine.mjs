/* Tek dosyalık müzeyi (Ani_Muzesi_vXXX.html) uygulamanın kullandığı motor modülüne çevirir.
   Kullanım:  npm run engine -- yol/Ani_Muzesi_v252.html
   Ürettiği dosyalar:  src/museum/engine/{engine.js, shell.js, engine.css}
   Her değişiklik "tam olarak bir kez bulunmalı" kuralıyla yapılır; kaynak dosya farklıysa araç sessizce bozuk
   kod üretmek yerine hangi parçayı bulamadığını söyleyip durur. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = process.argv[2];
if (!src) { console.error('Kullanım: npm run engine -- Ani_Muzesi_v252.html'); process.exit(1); }
const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/museum/engine');
const html = readFileSync(src, 'utf8');

let js = html.match(/<script type="text\/plain" id="main">\n([\s\S]*?)<\/script>/)[1];
const kisalt = (s) => JSON.stringify(s.slice(0, 90));
const rep = (a, b, n = 1) => {
  const k = js.split(a).length - 1;
  if (k !== n) throw new Error(`Beklenen ${n}, bulunan ${k}: ${kisalt(a)}`);
  js = js.split(a).join(b);
};
/** a'dan başlayıp b'ye kadar olan bölümü (b hariç) siler ya da y ile değiştirir */
const kes = (a, b, y = '') => {
  if (js.split(a).length !== 2) throw new Error('Başlangıç tekil değil: ' + kisalt(a));
  const i = js.indexOf(a), j = js.indexOf(b, i + a.length);
  if (j < 0) throw new Error('Bitiş bulunamadı: ' + kisalt(b));
  js = js.slice(0, i) + y + js.slice(j);
};

/* ---- 1. cihaz sınırı ---- */
rep("MAX_DPR=/x3/.test(location.hash)?3:/x25/.test(location.hash)?2.5:2,", 'MAX_DPR=opts.maxPixelRatio||2,');

/* ---- 2. veri dışarıdan gelir ---- */
rep("n:'Buraya kendi anını yaz.',img:null});\nconst cv=", "n:'Buraya kendi anını yaz.',img:null});\nObject.assign(D,opts.data);\nconst cv=");
rep('const VINYL_CLICK_TARGETS = [];', "VINYL_SLOTS.forEach((s) => Object.assign(s, (opts.vinyls || {})[s.idx]));\n\nconst VINYL_CLICK_TARGETS = [];");
rep('const notes = scales[slotIdx % scales.length];', 'const ezgi = VINYL_SLOTS[slotIdx] && VINYL_SLOTS[slotIdx].melody;\n  const notes = scales[(ezgi == null ? slotIdx : ezgi) % scales.length];');
rep('audioEl: new Audio(),', 'audioEl: opts.audio || new Audio(),');
rep("turntableState.audioEl.crossOrigin = 'anonymous';\n", '');

/* ---- 3. görseller: adres yerine yüklenmiş <img> öğesi alır; yükleme işini media/image-loader.js yapar ---- */
rep("if(D.arts[i].img){const m=new Image();m.onload=()=>set(m);m.src=D.arts[i].img}else set(dflt(i))}", "const e=D.arts[i];set(e.el||(e.bekle?bosTuval(1024,730):dflt(i)))}\n/* görseli yoldayken duran boş keten tuval */\nfunction bosTuval(w,h){return cv(w/4,h/4,(g,w,h)=>{g.fillStyle='#cbbfa8';g.fillRect(0,0,w,h);const r=g.createRadialGradient(w/2,h/2,h*.2,w/2,h/2,w*.7);r.addColorStop(0,'rgba(255,250,238,.35)');r.addColorStop(1,'rgba(60,40,20,.28)');g.fillStyle=r;g.fillRect(0,0,w,h)})}");
rep('function haliCiz(){if(D.rug){const m=new Image();m.onload=()=>drawRug(m);m.src=D.rug}else drawRug(null)}', 'function haliCiz(){drawRug(D.rugEl||null)}');
rep("function drawRug(im){const g=rugC.getContext('2d');g.clearRect(0,0,512,704);", "function drawRug(im){/* yüklenen mozaik iki kat çözünürlükte çizilir */const K=im?2:1;rugC.width=512*K;rugC.height=704*K;const g=rugC.getContext('2d');g.imageSmoothingQuality='high';g.setTransform(K,0,0,K,0,0);g.clearRect(0,0,512,704);");
kes(" const picSrc=(src,save)=>", "\n const bx=(w,h,d,m,x,y,z)", " const picEl=im=>setPic(mkc(CW,CH,(g,w,h)=>{const k=Math.max(w/im.width,h/im.height);g.imageSmoothingQuality='high';g.drawImage(im,(w-im.width*k)/2,(h-im.height*k)/2,im.width*k,im.height*k)}));");
kes(' window.__applyPic=()=>', '\n window.__applyPic();', ' window.__applyPic=()=>setPic(D.rpicBekle&&!D.rpicEl?bosTuval(CW,CH):paintDefault());PORT.lounge=el=>el?picEl(el):setPic(paintDefault());');
kes("  if (customImgSrc) {\n    const im = new Image();", "  return renderCanvas(null);\n}\n\nfunction createStrobeRimTexture", '  if (customImgSrc) return renderCanvas(customImgSrc);\n');
rep("if (typeof coverImgSrc === 'string') {", 'if (coverImgSrc !== undefined) {');
kes("window.vinylImgFile = (i, f)", "const rowsB=[", '');

/* ---- 4. eski özelleştirme paneli çıkar; düzenleme arayüzü src/editor altında ---- */
kes("$('#bset').onclick=", 'function readF(', '');
kes('function readF(', '/* v235: fotoğraf açıları', '');
rep("$('#bset').innerHTML=IC.set+'Özelleştir';", '');
rep('C.lookAt(0,1.6,0);buildPanel();applyAll();', 'C.lookAt(0,1.6,0);applyAll();');
kes("pn.addEventListener('input',e=>{const d=e.target.dataset;if(!d||!d.lp)return;", '/* --- bariyer: pirinç dikme', '');
kes('function panelHTML(){const lp=getLP()', '/* --- bariyer: pirinç dikme', '');
kes('/* metin alanları: Özelleştir panelinde', "try{const _aa=applyAll;", '');
kes(" pn.addEventListener('change',e=>{const d=e.target.dataset;if(!d||!d.rpic)return;", '\n\n{const rs=mkc(256,256', '}');
kes("function addP(){if(pn.querySelector('[data-rpic]'))return;", 'try{const _aa2=applyAll;', '');
kes('/* ===== ÖZELLEŞTİR PANELİ: başlıklı açılır bölümler', '/* ===== GİRİŞ DUVARI EKLERİ', '');
rep("(()=>{['keydown','keyup'].forEach(k=>pn.addEventListener(k,e=>{if(e.target.matches&&e.target.matches('input,textarea,select'))e.stopPropagation()}));\n", '(()=>{');
kes('window.handleCeilingTileUpload = (file) => {', 'const crownTex=', '');

/* ---- 5. dokunulan alan düzenleyiciye bildirilir (gezende hiçbir şey açılmaz) ---- */
rep("else if(u.k=='art')openI(u.i);", "else if(u.k=='art'){if(!(opts.onPick&&opts.onPick('painting',u.i)))openI(u.i)}");
rep('setTimeout(()=>edAc(s),60)', "opts.onPick&&opts.onPick('uWall',s.k)");

/* ---- 6. ayaklı bilgi panoları ve müze adı ---- */
rep("alt:'Anlayışınız için teşekkür ederiz'};", "alt:'Anlayışınız için teşekkür ederiz',...(opts.doorSign||{})};");
rep("const R=new T.WebGLRenderer(", "const muzeAdi=D.title==='ANI MÜZESİ'?'Anı Müzesi':D.title;\nconst R=new T.WebGLRenderer(");
rep("'Anı Müzesi · Yakında açılıyor'", "muzeAdi+' · Yakında açılıyor'");
rep("'Anı Müzesi Orta Salon ve Üst Kat Restorasyonu'", "muzeAdi+' Orta Salon ve Üst Kat Restorasyonu'");
rep("'Anı Müzesi Müdürlüğü'", "muzeAdi+' Müdürlüğü'");

/* ---- 7. projeksiyon: perdenin ekrandaki dört köşesi her karede dışarı verilir ---- */
rep(" apply(M.tm,now)};\n", ` apply(M.tm,now);
 /* perde üstündeki video: media/projection.js */if(opts.projection){const ac=M.state==='hold'&&M.tm>=27.5;if(ac||M.vid){M.vid=ac;opts.projection.tick(ac,ac?perdeKose():null)}}};
 const _pk=[0,1,2,3].map(()=>new V3());function perdeKose(){C.updateMatrixWorld();return _pk.map((v,i)=>{const s=i===0||i===3?1:-1,u=i<2?0:1;v.set(SX+s*ow/2,y0-u*oh,zz).project(C);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})}
`);

/* ---- 8. yükleme ilerlemesi ---- */
rep('window.__hazirla=async()=>{const t0=performance.now();window.__hazir=false;', 'window.__hazirla=async()=>{const t0=performance.now();window.__hazir=false;const ilerle=opts.onProgress||(()=>{});ilerle(.3);');
rep("R.compile(S,C);await bekle(60);", 'ilerle(.5);R.compile(S,C);await bekle(60);ilerle(.6);');
rep('if(++i%8===0)await bekle()}', 'if(++i%8===0){ilerle(.6+.25*i/go.size);await bekle()}}');
rep('for(let k=3;k>=0;k--){ZOR=k;', 'for(let k=3;k>=0;k--){ilerle(.97-.03*k);ZOR=k;');

/* ---- 9. döngü durdurulabilir ---- */
rep('function loop(ts){requestAnimationFrame(loop);', 'function loop(ts){if(PORT.bitti)return;requestAnimationFrame(loop);');

/* ---- 10. dışa açılan işlevler ---- */
js = `/* Bu dosya tools/extract-engine.mjs ile üretildi. Sabit mimari, ışık, kamera, yürüyüş ve animasyonlar burada.
   Uygulama yalnızca aşağıdaki startEngine(opts) işlevini ve döndürdüğü nesneyi kullanır. */
/* eslint-disable */
import * as THREE from 'three';

export function startEngine(opts) {
const PORT={};
${js}
/* ===== uygulamaya açılan kapı ===== */
const aci=(x,z,yaw,pitch=0)=>{if(st.mode!=='play'||st.open||turntableState.cameraOverride||turntableState.cameraReturning)return false;P.position.x=x;P.position.z=z;st.yaw=yaw;st.pitch=pitch;st.ry=st.rp=0;MV.x=MV.z=0;window.__recollect&&window.__recollect();return true};
const kaydir=()=>{const[r,b]=PORT.pay||[0,0];if(st.mode==='card')return;if(r||b)C.setViewOffset(innerWidth,innerHeight,r/2,b/2,innerWidth,innerHeight);else C.clearViewOffset()};addEventListener('resize',()=>setTimeout(kaydir,140));
/* doku, ilk bakışta değil hemen ekran kartına gönderilir: gezerken takılma olmaz */const gpu=t=>{if(t&&t.image)R.initTexture(t)};
return{
 ready:()=>window.__hazirla(),
 /** giriş yürüyüşünü atlayıp kapının içinden başlar (düzenleme modu) */
 enter(){if(st.mode==='play')return;st.mode='play';st.yaw=st.pitch=st.ry=st.rp=0;doors[0].force=false;P.position.set(0,0,7);$('#intro').style.display='none';$('#hud').style.display='flex';$('#joy').style.display='block'},
 setTexts(d){const a=D.arts;Object.assign(D,d,{arts:a});(d.arts||[]).forEach((q,i)=>a[i]&&Object.assign(a[i],{tag:q.tag,t:q.t,n:q.n}));setIntro();setPortalSign(D.ps[0],D.ps[1]);drawBoard();drawName();window.__lhxRefresh&&window.__lhxRefresh();window.__metinCiz&&window.__metinCiz()},
 setDoorSign(s){window.__kapiLevhaYaz&&window.__kapiLevhaYaz(s.baslik,s.satirlar,s.alt)},
 setPainting(i,el,bekle){const a=D.arts[i];if(!a)return;a.el=el||null;a.bekle=!!bekle;eserCiz(i);arts[i]&&gpu(arts[i].im.material.map)},
 setLounge(el){D.rpicEl=el||null;PORT.lounge&&PORT.lounge(el)},
 setMosaic(el){D.rugEl=el||null;haliCiz();gpu(rugT)},
 setVinyl(i,o){const s=VINYL_SLOTS[i];if(!s)return;if('melody' in o)s.melody=o.melody;const q={};if('title' in o)q.title=o.title;if('audioUrl' in o)q.audioUrl=o.audioUrl;if('cover' in o)q.coverImgSrc=o.cover||null;window.updateVinylSlotData(i,q);if(q.coverImgSrc!==undefined)[s.sleeveMesh,s.discMesh].forEach(m=>m&&gpu(m.material.map))},
 setTombImage(url){getTomb().img=url||'';window.__lhxRefresh&&window.__lhxRefresh()},
 paintings:()=>arts.map((a,i)=>({i,w:a.w,h:a.h,x:a.wx,z:a.wz})).filter(a=>Math.abs(a.x)<60),
 look:aci,
 lookPainting(i){const a=arts[i],[r,b]=PORT.pay||[0,0],dik=Math.tan(C.fov*Math.PI/360),gw=(innerWidth-r)/innerHeight,gh=(innerHeight-b)/innerHeight,/* çerçeve panelin açıkta bıraktığı alana sığsın */d=a&&Math.max(3.4,Math.min(9.5,Math.max((a.w+1)/2/dik/gw,(a.h+1)/2/dik/gh)));return a&&aci(a.wx+a.nx*d,a.wz+a.nz*d,Math.atan2(-a.nx,a.nz),Math.atan2(a.y-1.75,d))},
 /** düzenleme paneli ekranın bir kısmını kaplarken sahnenin ortası görünen alana kayar (sağdan r, alttan b piksel) */
 setInset(r=0,b=0){PORT.pay=[r,b];kaydir()},
 busy:()=>st.mode!=='play'||st.open||turntableState.cameraOverride||turntableState.cameraReturning,
 snapshot(w=1200,h=630){const q=C.aspect;R.setPixelRatio(1);R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();R.render(S,C);const c=cv(w,h,g=>g.drawImage(R.domElement,0,0,w,h));R.setPixelRatio(PR);R.setSize(innerWidth,innerHeight);C.aspect=q;C.updateProjectionMatrix();return c},
 stats:()=>({mode:st.mode,pixelRatio:PR,geometries:R.info.memory.geometries,textures:R.info.memory.textures,calls:R.info.render.calls}),
 /** sayfadan çıkarken: döngü durur, ekran kartı belleği geri verilir */
 dispose(){if(PORT.bitti)return;PORT.bitti=true;try{stopAllVinylAudio()}catch(e){}try{turntableState._ctx&&turntableState._ctx.close()}catch(e){}
  S.traverse(o=>{if(o.geometry)o.geometry.dispose();const ms=o.material;if(ms)(Array.isArray(ms)?ms:[ms]).forEach(m=>{for(const k in m){const t=m[k];if(t&&t.isTexture)t.dispose()}m.dispose()})});
  R.dispose();R.forceContextLoss();R.domElement.remove()},
 _debug:{S,C,R,P,st,W,doors,arts,VINYL_SLOTS,turntableState,KARE,D,keys}
};
}
`;
/* lahit verisi kendi bloğunda tanımlı: dışarıya bir kapı */
rep('function getLP(){', 'PORT.lahit=()=>getLP();function getLP(){');
js = js.replace('getTomb().img', 'PORT.lahit().img');

writeFileSync(resolve(out, 'engine.js'), js);

/* ---- kabuk: motorun beklediği HTML ve stiller ---- */
const govde = html.slice(html.indexOf('<div id="intro">'), html.indexOf('<script src="https://cdnjs'));
const kabuk = govde.replace('<button id="bset"></button>', '').replace(/<div id="panel"><\/div>\s*/, '').trim();
writeFileSync(resolve(out, 'shell.js'), `/* tools/extract-engine.mjs ile üretildi: motorun beklediği sayfa iskeleti */\nexport const shellHTML = ${JSON.stringify(kabuk)};\n`);
const css = [...html.slice(0, html.indexOf('<div id="intro">')).matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
const ana = css.find((c) => c.includes('--cream'));
writeFileSync(resolve(out, 'engine.css'), '/* tools/extract-engine.mjs ile üretildi */\n' + ana.trim().split('\n').filter((l) => !/^#panel/.test(l.trim())).join('\n') + '\n');
console.log('Motor yazıldı:', (js.length / 1024).toFixed(0) + ' KB');
