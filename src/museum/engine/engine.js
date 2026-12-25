/* Bu dosya tools/extract-engine.mjs ile üretildi. Sabit mimari, ışık, kamera, yürüyüş ve animasyonlar burada.
   Uygulama yalnızca aşağıdaki startEngine(opts) işlevini ve döndürdüğü nesneyi kullanır. */
/* eslint-disable */
import * as THREE from 'three';

export async function startEngine(opts) {
/* sahne kurulumu parça parça yapılır: arada tarayıcıya nefes aldırılır, yükleme çubuğu ilerler, "sayfa yanıt vermiyor" uyarısı çıkmaz */
let __nt=performance.now();const __nefes=async k=>{try{opts.onProgress&&opts.onProgress(.15+.15*k)}catch(e){}await new Promise(r=>setTimeout(r,0));__nt=performance.now()};
const PORT={};
const T=THREE,$=s=>document.querySelector(s);
/* ===== HAREKET AYARLARI (v238): hepsi buradan değişir ===== */
if(performance.now()-__nt>40)await __nefes(0.005);const WALK_SPEED=9.5,            /* joystik sonuna kadar itilince ana salondaki hız (m/sn) = EN YÜKSEK hız; v240'ta 5 × 1,9 olarak gizliydi */
 JOY_DEADZONE=.07,               /* bu kadar küçük itmeler yok sayılır (0-1) */
 JOY_MIN_SPEED_FRAC=.15,         /* en hafif itişte hız, en yüksek hızın bu kadarı */
 JOY_CURVE=1.4,                  /* 1 = düz orantı; büyüdükçe ortası yavaşlar */
 ACCEL_TIME=.18,                 /* hedef hıza ulaşma süresi (sn) */
 STOP_TIME=.14,                  /* joystik bırakılınca durma süresi (sn) */
 TURN_SMOOTH=36,                 /* kamera dönüşü: büyüdükçe parmağa yapışır (30 altı gecikme hissettirir) */
 INTRO_WALK_SPEED_MULT=1.6;      /* giriş yürüyüşü hız çarpanı (1 = eski hız) */
/* ===== ANİMASYON SÜRELERİ (v239), saniye: büyüdükçe yavaşlar ===== */
if(performance.now()-__nt>40)await __nefes(0.008);const PLAK_ANIM_SURE=13.5,         /* plağın raftan çıkıp çalara yerleşmesi (geri dönüş bunun 1,1 katı) */
 OTURMA_SURE=5,                  /* koltuğa oturma */
 TABLO_KAYMA_SURE=6.5,            /* tablonun yukarı kayması */
 PERDE_ACILMA_SURE=6,            /* projeksiyon perdesinin inmesi */
 DONUS_SURE=6.8,                 /* koltukta tablodan perdeye (ve geri) dönüş */
 PROJEKSIYON_SURE=10.5,          /* görüntünün perdede belirmesi */
 DT_MAX=1/20;                    /* kare süresi üst sınırı: 20 kare/sn'ye kadar ağır çekim olmaz */
/* v231: ışık döngüsü: menzil dışı ve arkadan gelen ışıklar hesaplanmaz */
if(performance.now()-__nt>40)await __nefes(0.010);{let k=T.ShaderChunk.lights_fragment_begin;const d=(ad,n,v,fn)=>{const a=k.indexOf('#pragma unroll_loop_start',k.indexOf('#if ( '+n)),e='#pragma unroll_loop_end',b=k.indexOf(e,a)+e.length;k=k.slice(0,a)+`for ( int i = 0; i < ${n}; i ++ ) {
 ${v} = ${v}s[ i ];
 ${fn}( ${v}, geometry, directLight );
 if ( directLight.visible && dot( geometry.normal, directLight.direction ) > 0.0 ) { RE_Direct( directLight, geometry, material, reflectedLight ); }
}`+k.slice(b)};d('p','NUM_POINT_LIGHTS','pointLight','getPointDirectLightIrradiance');d('s','NUM_SPOT_LIGHTS','spotLight','getSpotDirectLightIrradiance');T.ShaderChunk.lights_fragment_begin=k;}
if(performance.now()-__nt>40)await __nefes(0.013);const ic=p=>`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
if(performance.now()-__nt>40)await __nefes(0.016);const IC={cam:ic('<rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l1.5-2h5L16 7"/>'),stop:ic('<rect x="7" y="7" width="10" height="10" rx="1"/>'),back:ic('<path d="M15 5l-7 7 7 7"/>')};
if(performance.now()-__nt>40)await __nefes(0.018);$('#bpol').innerHTML=IC.cam+'Kartpostal';if(performance.now()-__nt>40)await __nefes(0.021);$('#bstop').innerHTML=IC.stop+'Plağı durdur';if(performance.now()-__nt>40)await __nefes(0.024);$('#sback').innerHTML=IC.back+'Geri';
if(performance.now()-__nt>40)await __nefes(0.026);$('#angles').innerHTML=[['free','Serbest'],['art','Tablo seç'],['bird','Kuş bakışı'],['cross','Çapraz 1'],['cross2','Çapraz 2'],['front','Salon cephesi'],['ceil','Tavan'],['rec','Plak odası'],['read','Okuma köşesi'],['tomb','Lahit'],['hall','Koridor']].map(a=>`<button type="button" data-a="${a[0]}">${a[1]}</button>`).join('');
if(performance.now()-__nt>40)await __nefes(0.029);let D={title:'ANI MÜZESİ',sub:'Bazı hikâyeler kendi müzesini hak eder.',note:'En sevdiğimiz anılardan oluşan özel bir koleksiyon.',wt:'Hoş geldin',wx:'Bu salon, birlikte biriktirdiğimiz anılara ithaf edildi.',spin:null,rug:null,ps:['ANI','MÜZESİ'],
arts:['Her şeyin başladığı yer|İlk Karşılaşma|Kalabalığın içinde bir tek seni görmüştüm.','İlk yolculuk|Kıyıdaki Gün|Rüzgâr saçlarımızı karıştırdı, biz hiç yorulmadık.','Sıradan bir pazar|Çay Saati|En sıradan anlar, en çok özlenenler oldu.','Gülüşler|Kahkaha Odası|Sebebini unuttuk, kahkahası kaldı.','Şehir ışıkları|Gece Yürüyüşü|Sokaklar bizim için uzatıldı sanki.','Mevsimler|Sonbahar Bahçesi|Yapraklar döküldü, biz kalmayı seçtik.','Küçük sözler|Not Defteri|Bazı cümleler bir ömür taşınır.','Bugün|Yeni Sayfa|Hikâye hâlâ yazılıyor.','Sessiz kareler|Fotoğraf Köşesi|Bir kare, bin kelime.','Uzak yollar|Yeni Bir Yol|Birlikte gidilen yollar kısa gelir.','Yan oda|Gizli Koleksiyon|Köşede saklanan küçük hazineler.','Son sayfa|Teşekkür|Bu müzeyi sen tamamladın.'].map(s=>{const a=s.split('|');return{tag:a[0],t:a[1],n:a[2],img:null}}),
recs:['Gece Şarkısı','Eski Pikap','Yaz Sonu','Pazar Sabahı','Son Dans','Sahil Yolu','Mavi Saat','Kırmızı Perde','Eylül','Sessiz Gece','Gün Batımı','Uzun Yol','İlk Dans','Mektup','Yıldızlar'].map(t=>({t,au:null,img:null}))};
if(performance.now()-__nt>40)await __nefes(0.031);while(D.arts.length<28)D.arts.push({tag:'Yeni anı',t:'Anı '+(D.arts.length+1),n:'Buraya kendi anını yaz.',img:null});
if(performance.now()-__nt>40)await __nefes(0.034);Object.assign(D,opts.data);
if(performance.now()-__nt>40)await __nefes(0.037);const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
if(performance.now()-__nt>40)await __nefes(0.039);const tx=(c,rx=1,ry=1)=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
if(performance.now()-__nt>40)await __nefes(0.042);const muzeAdi=D.title==='ANI MÜZESİ'?'Anı Müzesi':D.title;
if(performance.now()-__nt>40)await __nefes(0.045);const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});/* v233: piksel oranı üst sınırı. Kasarsa yalnız bu sayıyı 1.5 yap */if(performance.now()-__nt>40)await __nefes(0.047);const MAX_DPR=opts.maxPixelRatio||2,DOK_=matchMedia('(pointer:coarse)').matches,PR_=DOK_?Math.min(devicePixelRatio||1,MAX_DPR):Math.max(1.25,Math.min(devicePixelRatio||1,MAX_DPR)),MIPB=DOK_?Math.max(0,Math.log2(PR_/1.5)):0;if(performance.now()-__nt>40)await __nefes(0.050);let PRmax=PR_,PRmin=Math.min(PRmax,1),PR=PRmax;if(performance.now()-__nt>40)await __nefes(0.052);R.setPixelRatio(PR);if(performance.now()-__nt>40)await __nefes(0.055);R.outputEncoding=T.sRGBEncoding;if(performance.now()-__nt>40)await __nefes(0.058);R.toneMapping=T.ACESFilmicToneMapping;if(performance.now()-__nt>40)await __nefes(0.060);R.toneMappingExposure=.72;if(performance.now()-__nt>40)await __nefes(0.063);document.body.prepend(R.domElement);
/* v241: deneme anahtarları (adresin sonuna; birleştirilebilir: #noenv#notone) */if(performance.now()-__nt>40)await __nefes(0.065);const ANAHTAR=new Set(location.hash.toLowerCase().split(/[#&,+]/));if(performance.now()-__nt>40)await __nefes(0.068);if(ANAHTAR.has('notone'))R.toneMapping=T.NoToneMapping;
if(performance.now()-__nt>40)await __nefes(0.071);const S=new T.Scene();if(performance.now()-__nt>40)await __nefes(0.073);S.background=new T.Color('#2b211b');/* sis yok */
if(performance.now()-__nt>40)await __nefes(0.076);const C=new T.PerspectiveCamera(58,1,.2,300)/* v230: uzak duvarlar kesilmesin */;
if(performance.now()-__nt>40)await __nefes(0.079);const M=(c,r=.9,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,envMapIntensity:.1,...o});

if(performance.now()-__nt>40)await __nefes(0.081);const plC=cv(128,128,g=>{g.fillStyle='#fff';g.fillRect(0,0,128,128);for(let i=0;i<900;i++){g.fillStyle=`rgba(90,70,50,${Math.random()*.07})`;g.fillRect(Math.random()*128,Math.random()*128,2,2)}});

if(performance.now()-__nt>40)await __nefes(0.084);const starCanvas=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=1024;const ctx=cv.getContext('2d');
const S=512,B=58,Q=(S-B*2)/2;ctx.fillStyle='rgb(106,69,39)';ctx.fillRect(0,0,1024,1024);
const pal=[[128,87,51],[114,75,43],[98,63,35],[84,52,28],[121,81,47],[106,69,39]];
const plank=(x,y,w,h,ang,seed)=>{
  ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(ang);
  const [r,g,b]=pal[((seed%pal.length)+pal.length)%pal.length],v=((seed*17)%9)-4;
  ctx.fillStyle=`rgb(${r+v},${g+Math.round(v*.7)},${b+Math.round(v*.5)})`;
  ctx.fillRect(-w/2,-h/2,w,h);
  for(let i=0;i<55;i++){
    const u=Math.abs((Math.sin(i*19.13+seed*7.31)*43758.5453)%1);
    ctx.fillStyle=i%3===0?'rgba(24,12,5,.15)':'rgba(255,215,170,.055)';
    ctx.fillRect(-w/2,(-h/2)+u*h,w,1+(i%2));
  }
  ctx.restore();
};
for(let tr=0;tr<2;tr++)for(let tc=0;tc<2;tc++){
  const ox=tc*S,oy=tr*S,sd=(tr*2+tc)*11;
  [[ox,oy,S-B,B,0,sd+1],[ox+S-B,oy,B,S-B,Math.PI/2,sd+2],[ox+B,oy+S-B,S-B,B,0,sd+3],[ox,oy+B,B,S-B,Math.PI/2,sd+4]].forEach(([rx,ry,rw,rh,ra,rs])=>{
    ctx.save();ctx.beginPath();ctx.rect(rx,ry,rw,rh);ctx.clip();
    ra?plank(rx+rw/2-rh/2,ry+rh/2-rw/2,rh,rw,ra,rs):plank(rx,ry,rw,rh,ra,rs);
    ctx.restore();
  });
  const ix=ox+B,iy=oy+B;
  for(let qr=0;qr<2;qr++)for(let qc=0;qc<2;qc++){
    const qx=ix+qc*Q,qy=iy+qr*Q,diag=((qr+qc)%2===0)?-Math.PI/4:Math.PI/4;
    ctx.save();ctx.beginPath();ctx.rect(qx,qy,Q,Q);ctx.clip();
    for(let k=-2;k<=2;k++){
      const off=k*(Q*.47),sw=Q*1.5,sh=Q*.53;
      ctx.save();ctx.translate(qx+Q/2,qy+Q/2);ctx.rotate(diag);
      plank(-sw/2,off-sh/2,sw,sh,0,sd+qr*5+qc*3+k+4);
      ctx.restore();
    }
    ctx.restore();
  }
}
return cv})();

if(performance.now()-__nt>40)await __nefes(0.086);const fm=(w,d)=>{const t=tx(starCanvas,w/1.40,d/1.40);return M('#fff',.78,0,{map:t})},pm=c=>M(c,.9,0,{map:tx(plC,4,2)});
if(performance.now()-__nt>40)await __nefes(0.089);const mCream=pm('#cfc2ab'),mTaupe=pm('#a58f7b'),mRose=pm('#7d3c42'),mLam=M('#59381d',.85),mBeam=M('#452b17',.8),mBrass=M('#b8923a',.35,.8);
if(performance.now()-__nt>40)await __nefes(0.092);const LS=[],W=[],FAR={x1:9e3,x2:9e3,z1:9e3,z2:9e3};
if(performance.now()-__nt>40)await __nefes(0.094);const H_SX=.715,H_SZ=1.05,H_ZB=-47.79*H_SZ,H_ZW=-48*H_SZ,H_ZD=-(47.79*H_SZ+.15)/2,H_ZM=-(47.79*H_SZ+.15)/2,H_LEN=47.79*H_SZ-.15,HX=62.09*H_SX,WE=HX+13.6,DUP=1.7,UP=11.5+DUP,HH=23+DUP,H_XB=[-39.87*H_SX,-9,0,9,39.87*H_SX],H_PX=[-HX+.5,-56.84*H_SX,-22.9*H_SX,22.9*H_SX,56.84*H_SX,HX-.5],H_PUL0=[-(H_LEN/2-.45),-18.62*H_SZ,-H_LEN/6,H_LEN/6,18.62*H_SZ,H_LEN/2-.45],H_PUL=H_PUL0,H_PUR=H_PUL.map(u=>-u).reverse(),H_ZR=[H_ZM+H_LEN/4,H_ZM+6.2,H_ZM,H_ZM-6.2,H_ZM-H_LEN/4]/* v98_4: yan duvar payeleri z=H_ZM±H_LEN/4 ve 0'da; her beyaza bir kiriş denk gelsin diye 2 kiriş eklendi */,H_COL=[H_ZR[1],H_ZR[3]].flatMap(z=>[[-H_XB[3],z],[H_XB[3],z]])/* v63: dörtlü sütunlar bir önceki kiriş kesişimine (x=±14,9) alındı: duvardan uzak, halıdan (±3,5) ve birbirinden uzak */;/* v61: salon enine %40 (x: 44,35→62,09), boyuna %20 (z: 39,7→47,64; uzak duvar z=-47,79); koridor boyu sabit *//* ana salon: yarı genişlik %20 arttı (22→26,4), yükseklik 2 katına çıktı (11,5→23) */
/* v183: yan koridorlar: %35 geniş (iç yarı genişlik w), %50 yüksek (Hc), %200 uzun (Ui: iç uç), ucu soluna kıvrılır, dönüş kolu Lv (iç uç) */
/* v184: tavan %25 yükseldi (7,7625 → 9,703); kol 2 (Lv) sonunda kol 3 salonun ortasına döner; Rx/RL: ortadaki salonun yarı genişliği / boyu (ana salonun yarısı) */
if(performance.now()-__nt>40)await __nefes(0.097);const CR={w:3.06,W:3.21,Hc:7.7625*1.25*1.25,Ui:HX+6.85+25+2*3.06/* v188: ilk dönüş salon duvarından 25 m sonra */,Lv:0,Rx:HX/2,RL:H_LEN/2*1.4,vA:0,w3:3.06*1.3/* v192: orta salonun iki yanındaki uzun kol %30 geniş; oda %40 uzun */};
/* v186: kol 3, hoş geldin duvarı hizasının (z=H_ZB-7) 5 m ötesinde ortaya döner; salon salona taşmasın diye ön duvarı bu hizanın 3 m ötesinde */
if(performance.now()-__nt>40)await __nefes(0.099);{const vW=H_ZD-(H_ZB-7);CR.Lv=vW+10+2*CR.w3;CR.vA=vW+10+CR.w-H_LEN/4;/* v196: merdiven ayağı koridor ağzının 3 m gerisinde kalsın diye arka duvar uzatıldı (3 + merdiven 20,4 + sahanlık 4,45) */CR.LD=4.45*1.6;CR.RL=CR.Lv+3+20.4+CR.LD-CR.vA;CR.vU=H_ZD-(H_ZB-10.92)+1}/* v190: altta salon duvarına dayanır (vA), üstte galeri duvarının arkasında (vU) *//* v189: yüksek orta salon üst kat galerisine (z=H_ZB-10,92) girmesin diye salon onun 1 m arkasından başlar */
if(performance.now()-__nt>40)await __nefes(0.102);CR.Hr=CR.Hc*1.8*1.25;
/* v213: orta salon sağ koridorun ucunda; ana salon duvarı ile orta salonun dış yüzü arası 15 m (kemer nişleri 13,6 m) */
if(performance.now()-__nt>40)await __nefes(0.105);CR.gap=15;if(performance.now()-__nt>40)await __nefes(0.107);CR.mx=HX+CR.gap+.3+CR.Rx;if(performance.now()-__nt>40)await __nefes(0.110);CR.mz=CR.Lv-CR.w3;
/* v199: üst koridor açıklığı: salon yan duvarında, yan balkonun ortasında; zemin 13,15, iç yükseklik 8,75 */
if(performance.now()-__nt>40)await __nefes(0.113);CR.vO=(CR.vU+6.4+(CR.vA+CR.RL-CR.LD))/2;if(performance.now()-__nt>40)await __nefes(0.115);CR.hwO=2.7;if(performance.now()-__nt>40)await __nefes(0.118);CR.yF=13.15;if(performance.now()-__nt>40)await __nefes(0.120);CR.yC=21.9;/* v188: hoş geldin hizasından 10 m sonra dönüş; salon koridora tam ortalı */
if(performance.now()-__nt>40)await __nefes(0.123);const shiftNew=n0=>{for(let i=n0;i<S.children.length;i++)S.children[i].position.y+=UP};
if(performance.now()-__nt>40)await __nefes(0.126);let mPaper=null;if(performance.now()-__nt>40)await __nefes(0.128);function paper(){if(mPaper)return mPaper;const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
g.fillStyle='#e5d9c8';g.fillRect(0,0,512,512);/* v55: zemin ~%10 açıldı (#d6cbbb → #e5d9c8) */
for(let x=0;x<512;x+=6){g.fillStyle=x%12?'rgba(255,249,233,.08)':'rgba(125,102,68,.035)';g.fillRect(x,0,3,512)}
const ink=al=>'rgba(118,86,64,'+Math.min(.62,al*2.1)+')',line=(w,al)=>{g.lineWidth=w;g.strokeStyle=ink(al);g.stroke()},dot=(x,y,r,al)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=ink(al);g.fill()};
const ogee=(r,c=g)=>{const k=r*.5;c.beginPath();c.moveTo(0,-r);c.bezierCurveTo(0,-k,k,0,r,0);c.bezierCurveTo(k,0,0,k,0,r);c.bezierCurveTo(0,k,-k,0,-r,0);c.bezierCurveTo(-k,0,0,-k,0,-r)};
/* v55 (göz yormayan halkalar): ana halkalar orta belirgin, ara halkalar çok daha şeffaf; yayların kesiştiği birleşim noktaları (çiçek merkezleri) yumuşakça silinir */
{const L=document.createElement('canvas');L.width=L.height=512;const lg=L.getContext('2d');
 for(const [cx,cy,a] of [[128,128,1],[384,384,.4]])for(const ox of [-512,0,512])for(const oy of [-512,0,512]){lg.save();lg.translate(cx+ox,cy+oy);
  ogee(256,lg);lg.lineWidth=3.2;lg.strokeStyle='rgba(118,86,64,'+(.15*a)+')';lg.stroke();
  ogee(236,lg);lg.lineWidth=1.1;lg.strokeStyle='rgba(118,86,64,'+(.11*a)+')';lg.stroke();lg.restore()}
 lg.globalCompositeOperation='destination-out';
 for(const [x,y] of [[384,128],[128,384]])for(const ox of [-512,0,512])for(const oy of [-512,0,512]){const X=x+ox,Y=y+oy,rg=lg.createRadialGradient(X,Y,0,X,Y,96);rg.addColorStop(0,'rgba(0,0,0,1)');rg.addColorStop(.5,'rgba(0,0,0,.85)');rg.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=rg;lg.fillRect(X-96,Y-96,192,192)}
 g.drawImage(L,0,0)}
const motif=()=>{
 [-1,1].forEach(m=>{g.save();g.scale(m,1);
  g.beginPath();g.moveTo(4,58);g.bezierCurveTo(70,48,80,-30,42,-40);g.bezierCurveTo(16,-45,14,-10,38,-12);line(5,.2);
  g.beginPath();g.moveTo(4,30);g.bezierCurveTo(30,8,6,-34,22,-66);line(2.5,.19);
  g.beginPath();g.moveTo(8,62);g.bezierCurveTo(40,66,56,86,36,96);g.bezierCurveTo(22,100,20,84,32,84);line(3,.18);
  g.beginPath();g.moveTo(50,22);g.quadraticCurveTo(92,6,88,-26);g.quadraticCurveTo(68,-8,50,22);g.fillStyle=ink(.14);g.fill();
  for(let i=0;i<4;i++)dot(70+i*9,36+i*5,3.4-i*.6,.2);g.restore()});
 g.beginPath();g.moveTo(0,-104);g.quadraticCurveTo(20,-70,0,-52);g.quadraticCurveTo(-20,-70,0,-104);g.fillStyle=ink(.18);g.fill();
 g.beginPath();g.moveTo(0,70);g.lineTo(12,90);g.lineTo(0,118);g.lineTo(-12,90);g.closePath();line(2.5,.2);
 [-124,-140,136].forEach((y,i)=>dot(0,y,i===1?3:5,.18));dot(0,2,7,.2)};
for(const [cx,cy] of [[128,128],[384,384]])for(const ox of [-512,0,512])for(const oy of [-512,0,512]){g.save();g.translate(cx+ox,cy+oy);motif();g.restore()}
for(const [x,y] of [[384,128],[128,384]]){g.save();g.translate(x,y);for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,-8);g.quadraticCurveTo(9,-22,0,-40);g.quadraticCurveTo(-9,-22,0,-8);g.fillStyle=ink(.16);g.fill()}dot(0,0,4,.2);g.restore()}
for(let i=0;i<9000;i++){g.fillStyle=i%2?'rgba(255,250,240,.16)':'rgba(110,88,68,.09)';g.fillRect(Math.random()*512,Math.random()*512,i%3?1.5:7,i%3?7:1.5)}
const t=tx(c,1,1);t.anisotropy=16;mPaper=M('#f0f0f0',.9,0,{map:t});/* v56: duvar kağıdı %6 koyulaştı (çarpan 255→240) */
mPaper.onBeforeCompile=sh=>{/* v228: ana salon ölçüsü piksel bazında seçilir (köşelerde eski desen kalmaz); uzakta desen belirginliği korunur */const V0='varying vec3 vWp;varying vec3 vWn;\n';sh.vertexShader=V0+sh.vertexShader;sh.fragmentShader=V0+sh.fragmentShader.replace('#include <map_fragment>',`bool sal=vWp.z<-.1&&vWp.z>-57.9&&abs(vWp.x)<51.49;vec3 an=abs(vWn);vec2 uS=(an.x>.5?vWp.zy:an.y>.5?vWp.xz:vWp.xy)/1.36;
vec4 tA=texture2D(map,vUv,${(MIPB-.35).toFixed(3)}),tB=texture2D(map,uS,${(MIPB-.95).toFixed(3)});vec4 texelColor=mapTexelToLinear(tA);
if(sal){texelColor=mapTexelToLinear(tB);float L=dot(texelColor.rgb,vec3(.3,.59,.11));texelColor.rgb=mix(texelColor.rgb,vec3(L)*vec3(1.04,1.,.90),.25);float uz=clamp(length(vViewPosition)/42.,0.,1.);texelColor.rgb=max(vec3(.02),mix(vec3(.74,.69,.60),texelColor.rgb,1.15+1.1*uz))*vec3(.98,.955,.87);}
diffuseColor*=texelColor;`);sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
#ifdef USE_UV
{vec4 q=vec4(transformed,1.);vec3 n=objectNormal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
#endif
q=modelMatrix*q;n=abs(normalize(mat3(modelMatrix)*n));
vWp=q.xyz;vWn=n;vUv=(n.x>.5?q.zy:n.y>.5?q.xz:q.xy)/.68;
if(n.x>.5&&abs(abs(q.x)-2.2)<.03&&q.z>9.9&&q.z<26.2)vUv.x=sign(q.x)*(2.2+q.z-11.6)/.68;}
#endif`)};return mPaper}
if(performance.now()-__nt>40)await __nefes(0.131);function box(x,y,z,w,h,d,m,col){if((m===mCream||m===mTaupe)&&h>1.2&&Math.min(w,d)<=.31&&Math.max(w,d)>.6)m=paper();const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);S.add(o);if(col)W.push({x1:x-w/2,x2:x+w/2,z1:z-d/2,z2:z+d/2});return o}
if(performance.now()-__nt>40)await __nefes(0.134);const wall=(x,z,w,d,h,m)=>box(x,h/2,z,w,h,d,m,1);
if(performance.now()-__nt>40)await __nefes(0.136);function rb(w,h,d,r=.05){const s=new T.Shape(),x=-w/2,y=-d/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});g.rotateX(-Math.PI/2);return g}

if(performance.now()-__nt>40)await __nefes(0.139);const plane=(w,d,x,y,z,m,up)=>{const o=new T.Mesh(new T.PlaneGeometry(w,d),m);o.rotation.x=up?-Math.PI/2:Math.PI/2;o.position.set(x,y,z);S.add(o)};
if(performance.now()-__nt>40)await __nefes(0.141);plane(18,26,0,0,13,fm(18,26),1);if(performance.now()-__nt>40)await __nefes(0.144);{/* zemin: halının altı 5 cm oyuk (delikli zemin + oyuk tabanı + yan yüzler) */
 const RW=7,RD=8.945,RZ0=H_ZD,fmat=fm(2*HX,48*H_SZ);fmat.roughness=.86;fmat.map.repeat.set(1/1.4,1/1.4);fmat.map.offset.set(HX/1.4,0);
 const sh=new T.Shape();sh.moveTo(-HX,0);sh.lineTo(HX,0);sh.lineTo(HX,48*H_SZ);sh.lineTo(-HX,48*H_SZ);sh.closePath();
 const hp=new T.Path(),h0=-RZ0-RD/2,h1=-RZ0+RD/2;hp.moveTo(-RW/2,h0);hp.lineTo(-RW/2,h1);hp.lineTo(RW/2,h1);hp.lineTo(RW/2,h0);hp.closePath();sh.holes.push(hp);
 const fo=new T.Mesh(new T.ShapeGeometry(sh),fmat);fo.rotation.x=-Math.PI/2;S.add(fo);
 const pm=M('#2b1b12',.9,0),pw=M('#3b2518',.85,0),pf=new T.Mesh(new T.PlaneGeometry(RW,RD),pm);pf.rotation.x=-Math.PI/2;pf.position.set(0,-.05,RZ0);S.add(pf);
 [[RW,0,RZ0-RD/2,0],[RW,0,RZ0+RD/2,Math.PI],[RD,-RW/2,RZ0,Math.PI/2],[RD,RW/2,RZ0,-Math.PI/2]].forEach(a=>{const o=new T.Mesh(new T.PlaneGeometry(a[0],.05),pw);o.rotation.y=a[3];o.position.set(a[1],-.025,a[2]);S.add(o)})}if(performance.now()-__nt>40)await __nefes(0.147);[-1,1].forEach(s=>plane(WE-HX,4,s*(HX+WE)/2,0,H_ZD,fm(WE-HX,4),1));
/* ---------- parke zemin kenar çalışması: duvar boyunca koyu parke bordür + önünde ince açık renk şerit (köşelerde 45° gönye) ---------- */
if(performance.now()-__nt>40)await __nefes(0.149);try{(function(){
 const BW=.43,BL=.03,GAP=.10,BY=.03;   /* kalın bordür 46 cm, ince şerit 4,5 cm, aralarında 10 cm boşluk */
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 /* koyu ceviz: kapı oyuğundaki ahşap kaplamayla aynı taban ton (#442819), uzunlamasına ince lif çizgileri; derz/tuğla deseni yok */
 const bdC=cv(1024,256,(g,w,h)=>{g.fillStyle='#543222';g.fillRect(0,0,w,h);   /* #442819 x1,24 */
  for(let i=0;i<9;i++){const y0=rnd()*h,hh=18+rnd()*50;g.fillStyle=rnd()<.5?'rgba(20,9,4,.10)':'rgba(149,95,53,.09)';g.fillRect(0,y0,w,hh)}
  for(let i=0;i<345;i++){const y=rnd()*h,dark=rnd()<.6,a=.065+rnd()*.21,lw=.5+rnd()*1.6,k=1+Math.floor(rnd()*3),ph=rnd()*6.28,am=.4+rnd()*1.4;
   g.strokeStyle=dark?`rgba(25,13,4,${a+.04})`:`rgba(186,124,77,${a*.7})`;g.lineWidth=lw;g.beginPath();
   for(let u=0;u<=w;u+=8)g.lineTo(u,y+Math.sin(u/w*6.2832*k+ph)*am);g.stroke()}});
 const tB=tx(bdC,1,1);tB.anisotropy=8;
 const mBd=new T.MeshStandardMaterial({map:tB,color:'#ffffff',roughness:.66,metalness:.06,envMapIntensity:.1,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 const mLn=new T.MeshStandardMaterial({color:'#d6a866',emissive:'#4a2f12',emissiveIntensity:.4,roughness:.4,metalness:.08,envMapIntensity:.1,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 /* v226: bordür her noktada bulunduğu zemine oturur (revak zemini 2,6 cm yüksek); köşeler ve kavisler tek hat, kopukluk yok */
 const YH=(x,z)=>{x=Math.abs(x);if(z>=.1)return .01;if(z>-1)return .01+.021*Math.max(0,Math.min(1,(x-3.6)/(HX-4.6)));return x<HX-3&&z>H_ZB+3?.01:.031};
 const quad=(q,y,m)=>{const p=[],u=[],n=[];q.forEach(a=>{p.push(a[0],y-BY+YH(a[0],a[1]),a[1]);u.push(a[2],a[3]);n.push(0,1,0)});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));const ax=q[1][0]-q[0][0],az=q[1][1]-q[0][1],bx=q[2][0]-q[0][0],bz=q[2][1]-q[0][1];g.setIndex((az*bx-ax*bz)>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]);
  const o=new T.Mesh(g,m);o.userData.bd=1;S.add(o);return o};
 /* müzenin tüm zemin dış hattı TEK kapalı döngü: salon, yan oda kapı ağızları, giriş geçidi, hol, portal tüneli, koridor; oda oda ayrılmaz, bir kez birleşir */
 const HW=HX-.15+7;
 const LIBX=8.38,XD=HX+7.12;   /* LIBX: plak kütüphanesinin ön yüzü (9-0,62); bordür kütüphanenin ÖNÜNDEN geçer. XD: yan kapı çizgisinin hemen ardı; bordür kapının altından geçmez, salonda kapı önünde biter, koridorda kapının ardında başlar */
 const HALLPTS0=[[-HW,H_ZW-6.85],[HW,H_ZW-6.85],[HW,(H_ZD-1.85)],[HW,(H_ZD+1.85)],[HW,-.15],[3.53,-.15],[3.53,-.637],[2.52,-.637],[2.52,.637],[3.53,.637],[3.53,.15],[LIBX,.15],[LIBX,9.85],[1.32,9.85],[1.32,9.97,0,1],[-1.32,9.97],[-1.32,9.85],[-9,9.85],[-9,.15],[-3.53,.15],[-3.53,.637],[-2.52,.637],[-2.52,-.637],[-3.53,-.637],[-3.53,-.15],[-HW,-.15],[-HW,(H_ZD+1.85)],[-HW,(H_ZD-1.85)]];
 /* v183: bordür artık portalın gerçek ayak izine 1,5 cm İÇERİDEN oturur (taşın altına girer, boşluk kalmaz); kapı ağzında söve iç yüzüne (±2,015) kadar uzanır; söve/duvar cebi aşağıdaki dolgu parçasıyla kapanır. Eski: v182: yan kapı portalının zemindeki çıkıntıları (kaide 1,10 m, yan basamaklar 0,65/0,42 m, söve ayakları 0,50 m): bordür düz geçmez, ayak izini 4 cm boşlukla dolaşır. Koordinat: t = kapı ekseninden yürüyüş yönünde uzaklık, d = duvardan salona derinlik */
 const HALLPTS=(()=>{const ease=(a0,a1,d0,d1,n)=>[...Array(n+1).keys()].map(i=>[-(a0+(a1-a0)*i/n),d0+(d1-d0)*(1-Math.cos(Math.PI*i/n))/2]),
   AP=[...ease(7.2,5.1,0,1.23,16),...ease(2.7,2.02,1.23,.62,8),[-2.02,0]],EX=AP.map(([t,d])=>[-t,d]).reverse(),out=[],n=HALLPTS0.length,
   isO=(a,b)=>Math.abs(Math.abs(a[0])-HW)<.01&&Math.abs(Math.abs(b[0])-HW)<.01&&Math.abs(Math.abs(b[1]-a[1])-3.7)<.01,
  mk=(s,tz,L,fl)=>L.map(([t,d],k)=>[s*(HW-d),H_ZD+tz*t].concat(fl&&k===L.length-1?[]:[1]));
  HALLPTS0.forEach((p,i)=>{const q=HALLPTS0[(i+1)%n],r=HALLPTS0[(i+n-1)%n];
   if(isO(p,q)){out.push(...mk(Math.sign(p[0]),Math.sign(q[1]-p[1]),AP,false))}
   else if(isO(r,p)){out.push(...mk(Math.sign(r[0]),Math.sign(p[1]-r[1]),EX,true))}
   else out.push(p)});
  return out})();/* v207: bordür portal ayak izini dolaşmaz, kapı ağzında içeri dönmez; duvar boyunca düz gider, yalnız köşelerde döner */
 const CRL=sg=>{if(sg===-1){const w=CR.w,C=HX+25.15,P=(u,v)=>[-u,H_ZD-v];return[P(XD,w),P(C,w),P(C,-w),P(XD,-w)].reverse()}};/* v184: kol 1 -> dışa, kol 2 -> uzak duvara, kol 3 -> salonun ortasına; salon ağzındaki bordür kenarında süpürgelik kavisi yok (bayrak=1) */
  const LOOPS=[HALLPTS,CRL(-1),[[1.32,10.03],[1.32,11.6],[2.2,11.6],[2.2,26],[-2.2,26],[-2.2,11.6],[-1.32,11.6],[-1.32,10.03,1]]];/* v225: bordür koridor kapısının içinden geçmez; iki yanda kapı ağzında düz biter *//* v224: giriş koridoru ve orta salonun parke bordürü söküldü */
 const FR=.045,KS=10,TL=.09,sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},near=(a,c)=>Math.abs(a-c)<.02;
 const EC={b:[41,10,13],c:[207,194,171],w:[68,40,25]},BCL=[84,50,34].map(v=>255*Math.pow(v/255,2.2)),RG={b:1,c:1,w:1};   /* bordür dokusu sRGB'den çözülür, köşe rengi ham geliyordu: kavisin zemin ucu bordürden ~4 kat açık = parlama; artık doku ile aynı lineer değer, mat */
 const FM={},FD={};['b','c','w'].forEach(k=>{FM[k]=new T.MeshStandardMaterial({vertexColors:true,roughness:RG[k],metalness:0,envMapIntensity:.1,side:T.DoubleSide});FD[k]={pp:[],nn:[],cc:[],ix:[],vk:0}});
   /* ana salon: bordür duvar kolonlarının etrafından dolaşır */
  {const out=[],N0=HALLPTS.length;
   const unit=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
   HALLPTS.forEach((a,i)=>{const b=HALLPTS[(i+1)%N0],t=unit(a,b),n=[-t[1],t[0]],at=(p,k,m)=>[p[0]+t[0]*k+n[0]*m,p[1]+t[1]*k+n[1]*m];
    out.push(a);
    let us=[];
    if(near(a[1],-.15)&&near(b[1],-.15))us=[-(HX-.15),HX-.15].map(x=>[x,.56,1.01]);   /* yalnız ön köşe sütunlarının etrafı */
    const ax=Math.abs(t[0])>.5?0:1,len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    us.map(c=>[(c[0]-a[ax])*t[ax],c[1],c[2]]).filter(c=>c[0]-c[1]>.7&&c[0]+c[1]<len-.7).sort((x,y)=>x[0]-y[0]).forEach(([k,h,m])=>{const p1=at(a,k-h,0),p2=at(a,k-h,m),p3=at(a,k+h,m),p4=at(a,k+h,0);out.push([...p1,1],[...p2,1],[...p3,1],p4)})});
   LOOPS[0]=out}
  /* v228: kapı altında ahşap eşik: iki yandan gelen bordür kapıda boşluksuz birleşir */
 {const e=new T.Mesh(new T.BoxGeometry(2.64,.016,.2),new T.MeshStandardMaterial({map:tB,color:'#ffffff',roughness:.6}));e.position.set(0,.012,10);S.add(e);[-1,1].forEach(q=>{const b=new T.Mesh(new T.BoxGeometry(2.64,.018,.014),mLn);b.position.set(0,.012,10+q*.1);S.add(b)})}
 H_COL.forEach(([x,z])=>{const rg=(a,b,y,m,uv)=>{const c=[[-1,-1],[1,-1],[1,1],[-1,1]];c.forEach((p,i)=>{const q=c[(i+1)%4];quad([[p[0],p[1],a],[q[0],q[1],a],[q[0],q[1],b],[p[0],p[1],b]].map((v,k)=>[x+v[0]*v[2],z+v[1]*v[2],uv?(k===1||k===2?v[2]:-v[2]):0,uv&&k>1?1:0]),y,m)})};rg(1.21,1.726,BY,mBd,true);rg(1.846,1.882,BY+.0015,mLn,false)});
  /* revak sütunlarının etrafında salon bordürü */
  {const CX=HX-.15,X1=Math.abs(H_XB[3]),X2=Math.abs(H_XB[4]),Z1=H_LEN/4,C=[];
   [-1,1].forEach(q=>{[X1,(X1+X2)/2,X2,CX].forEach(x=>C.push([q*x,H_ZB]));C.push([q*CX,H_ZM+Z1],[q*CX,H_ZM-Z1])});
   C.forEach(([x,z])=>{const rg=(a,b,y,m,uv)=>{const c=[[-1,-1],[1,-1],[1,1],[-1,1]];c.forEach((p,i)=>{const q=c[(i+1)%4];quad([[p[0],p[1],a],[q[0],q[1],a],[q[0],q[1],b],[p[0],p[1],b]].map((v,k)=>[x+v[0]*v[2],z+v[1]*v[2],uv?(k===1||k===2?v[2]:-v[2]):0,uv&&k>1?1:0]),y,m)})};rg(.55,1.066,BY+.001,mBd,true);rg(1.186,1.222,BY+.0025,mLn,false)})}
  LOOPS.forEach((pts,li)=>{const kw=i=>li===0&&pts[i][1]<0?1.2:1;   /* yalnız ana salon bordürü %20 geniş */

 const N=pts.length,ed=pts.map((p,i)=>{const q=pts[(i+1)%N],l=Math.hypot(q[0]-p[0],q[1]-p[1]),dx=(q[0]-p[0])/l,dz=(q[1]-p[1])/l;return{dx,dz,nx:-dz,nz:dx,l}});
 const sk=pts.map(p=>li>0?!!p[2]:p[3]===1);/* v202: koridor/orta salon ağzını kesen bordür kenarı çizilmez; komşu bordürler ağızda düz biter */
 const V=(i,d)=>{let p=ed[(i+N-1)%N],c=ed[i];if(sk[(i+N-1)%N])p=c;else if(sk[i])c=p;const k=1/Math.max(.2,1+p.nx*c.nx+p.nz*c.nz);return[pts[i][0]+d*k*(p.nx+c.nx),pts[i][1]+d*k*(p.nz+c.nz)]};/* v184: gerçek gönye (düz devamda 2d değil d); 90 derecede eskisiyle aynı */
 const strip=(d0,d1,y,m,uv)=>{for(let i=0;i<N;i++){if(sk[i])continue;const j=(i+1)%N,e=ed[i],P=pts[i];
   const ki=kw(i),kj=kw(j),q=[V(i,d0*ki),V(j,d0*kj),V(j,d1*kj),V(i,d1*ki)].map(p=>{const rx=p[0]-P[0],rz=p[1]-P[1];return[p[0],p[1],uv?((rx*e.dx+rz*e.dz)/2+i*.37):0,uv?((rx*e.nx+rz*e.nz)/(BW*ki)):0]});quad(q,y+(i%7)*.0004,m)/* v245: komşu parçalar köşede üst üste binince titremesin */}};
 if(li===0)quad([[8.36,.15,0,0],[8.36,9.85,4.85,0],[8.75,9.85,4.85,.8],[8.75,.15,0,.8]],BY-.0005,mBd);strip(0,BW,BY,mBd,true);strip(BW+GAP,BW+GAP+BL,BY+.0015,mLn,false);
 if(li===0)[-1,1].forEach(sx=>[-1,1].forEach(sz=>{const A0=2.015,A1=2.83,B0=.185,B1=.49,Q=(t,d)=>[sx*(HW-d),H_ZD+sz*t,t*.5,(B1-d)/(BW*1.2)];quad([Q(A0,B0),Q(A1,B0),Q(A1,B1),Q(A0,B1)],BY,mBd)}));
 /* v217: bordürün kavisli dış kenarı ile portal arası tamamen bordür dolgusu (parke görünmez) + süpürgeliği izleyen ince açık fileto */
 if(li===0){const ease=(a0,a1,d0,d1,n)=>[...Array(n+1).keys()].map(i=>[a0+(a1-a0)*i/n,d0+(d1-d0)*(1-Math.cos(Math.PI*i/n))/2]),
  EG=[...ease(7.2,5.1,0,1.23,16),...ease(2.7,2.02,1.23,.62,8)],
  LN=[[6.17,0],[6.17,.53],[5.66,.53],[5.66,.76],[5.11,.76],[5.11,1.21],[2.69,1.21],[2.69,.61],[2.13,.61],[2.13,0]];
  [-1,1].forEach(sx=>[-1,1].forEach(sz=>{const Q=(t,d)=>[sx*(HW-d),H_ZD+sz*t,t*.5,d*.7];
   for(let i=1;i<EG.length;i++){const[t0,d0]=EG[i-1],[t1,d1]=EG[i];quad([Q(t0,0),Q(t1,0),Q(t1,d1+.002),Q(t0,d0+.002)],BY,mBd)}
   for(let i=1;i<LN.length;i++){const[t0,d0]=LN[i-1],[t1,d1]=LN[i],h=.01,x0=Math.min(t0,t1)-h,x1=Math.max(t0,t1)+h,y0=Math.max(0,Math.min(d0,d1)-h),y1=Math.max(d0,d1)+h;
    quad([Q(x0,y0),Q(x1,y0),Q(x1,y1),Q(x0,y1)],BY+.002,mLn)}}))}   /* v183: söve ayakları ile kaide arasındaki cep: bordür dokusuyla dolu */

 /* yumuşak kavis BORDÜRE değil, bordüre denk gelen yapılara aittir: bordo süpürgelik, kemer kaideleri ve tünel süpürgeliği dipte içbükey bir kavisle (cove) açılarak zemine oturur; kavis o yapının kendi renginde */
 const pro=i=>{if(pts[i][2])return null;const P=pts[i],Q=pts[(i+1)%N],mx=(P[0]+Q[0])/2,mz=(P[1]+Q[1])/2;
  if(Math.abs(mx)<2.3&&mz>9.7&&mz<11.75)return null;                              /* koridor kapısı çevresi: zemin kavisi/ahşap süpürgelik yok, bordür kapıya sade biter */
  if(Math.abs(mz)<.7&&Math.abs(mx)>2.45&&Math.abs(mx)<3.6)return[.012,'c'];   /* kemer kaideleri (krem) */
  if(Math.abs(Math.abs(mx)-XD)<.02&&Math.abs(mz-H_ZD)<1.9)return null;                /* kapı tarafı: süpürgelik yok */
  if(Math.abs(Math.abs(mx)-HW)<.02&&mz>H_ZD-1.9&&mz<H_ZD+1.9)return null;                /* salonda kapı ağzını kesen bordür kenarı: süpürgelik yok */
  if(Math.abs(mx-LIBX)<.02&&mz>.2&&mz<9.8)return null;                              /* kütüphane önü: bordo süpürgelik yok */
  if(ed[i].l<.45)return null;
  if(Math.abs(Math.abs(mx)-1.32)<.02&&mz>9.8&&mz<11.7)return[.062,'w'];       /* portal tüneli ahşap süpürgeliği */
  return[.0875,'b']};                                                        /* bordo süpürgelik önü */
 const spec=i=>{const P=pts[i],Q=pts[(i+1)%N];if(near(Q[0],LIBX)&&near(P[1],.15)&&near(Q[1],.15))return{s:'end',a1:.12,nt:1};if(near(P[0],LIBX)&&near(P[1],9.85)&&near(Q[1],9.85))return{a0:-.12,a1:-.015,nt:1};if(near(P[0],-1.32)&&near(P[1],9.85)&&near(Q[1],9.85))return{a0:.015,nt:1};   /* tünel ağzı: bordo ve ahşap kavis birbirinin üstüne taşmaz, ağızda yumuşakça incelerek biter */
  if(near(P[1],11.6)&&near(Q[1],11.6)){if(near(P[0],1.32)&&near(Q[0],2.2))return{s:'start',a0:.043,nt:1};if(near(P[0],-2.2)&&near(Q[0],-1.32))return{s:'end',a1:-.043,nt:1}}
  if(near(P[0],1.32)&&near(Q[0],1.32)&&near(P[1],9.85)&&near(Q[1],11.6))return{s:'end',a1:.0075,nt:1};
  if(near(P[0],-1.32)&&near(Q[0],-1.32)&&near(P[1],11.6)&&near(Q[1],9.85))return{s:'start',a0:-.0075,nt:1};
  return null};
 for(let i=0;i<N;i++){const r=pro(i);if(!r)continue;const[pr,ty]=r,D=FD[ty],j=(i+1)%N,e=ed[i],P=pts[i],sp=spec(i);
  const aOf=(vi,dd)=>{const v=V(vi,dd);return(v[0]-P[0])*e.dx+(v[1]-P[1])*e.dz};
  const us=[0,1];if(sp&&!sp.nt){for(let q=1;q<=4;q++){const t=q/4*TL/e.l;us.push(sp.s==='start'?t:1-t)}}us.sort((x,y)=>x-y);
  const pt=(u,dd,sc0)=>{const aS=sp&&sp.a0!=null?sp.a0:aOf(i,dd),aE=sp&&sp.a1!=null?e.l+sp.a1:aOf(j,dd),a=aS+(aE-aS)*u;
   let sc=1;if(sp&&!sp.nt){if(sp.s==='start')sc=sm((a-sp.a0)/TL);if(sp.s==='end')sc=sm((e.l+sp.a1-a)/TL)}return[a,sc]};
  for(let q=0;q<us.length-1;q++)for(let k=0;k<KS;k++){const f0=Math.PI+k/KS*Math.PI/2,f1=Math.PI+(k+1)/KS*Math.PI/2,pq=[],nb=D.nn.length;
   [[us[q],f0],[us[q+1],f0],[us[q+1],f1],[us[q],f1]].forEach(([u,f])=>{const base=pr+FR+FR*Math.cos(f),[a,sc]=pt(u,base),dd=pr+(base-pr)*sc,hh=(FR+FR*Math.sin(f))*sc,
     cx=-Math.cos(f),cy=-Math.sin(f),t=(f-Math.PI)/(Math.PI/2),s=t*t*(3-2*t);
    pq.push([P[0]+e.dx*a+e.nx*dd,YH(P[0]+e.dx*a+e.nx*dd,P[1]+e.dz*a+e.nz*dd)+hh,P[1]+e.dz*a+e.nz*dd]);D.nn.push(cx*e.nx,cy,cx*e.nz);D.cc.push(...[0,1,2].map(c=>(EC[ty][c]*(1-s)+BCL[c]*s)/255))});
   const A=pq[0],B=pq[1],C=pq[2],ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2],
    dot=(uy*vz-uz*vy)*D.nn[nb]+(uz*vx-ux*vz)*D.nn[nb+1]+(ux*vy-uy*vx)*D.nn[nb+2],v=D.vk;
   pq.forEach(q2=>D.pp.push(q2[0],q2[1],q2[2]));D.ix.push(...(dot>=0?[v,v+1,v+2,v,v+2,v+3]:[v,v+2,v+1,v,v+3,v+2]));D.vk+=4}}});

 /* tam köşe ve kapı kasası: kavis, yapının yuvarlak uçlarını ve kapı kasası ayağını sararak kesintisiz devam eder */
 
 
 
                 /* kapı kasası ayağı (x=±1,22..1,32, z=9,87..10,13) */
 
 Object.keys(FD).forEach(ty=>{const D=FD[ty];if(!D.vk)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(D.pp,3));g.setAttribute('normal',new T.Float32BufferAttribute(D.nn,3));g.setAttribute('color',new T.Float32BufferAttribute(D.cc,3));g.setIndex(D.ix);S.add(new T.Mesh(g,FM[ty]))});
})()}catch(e){console.error('parke bordür:',e)}

if(performance.now()-__nt>40)await __nefes(0.152);const csFix=t=>{if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;else t.encoding=T.sRGBEncoding};

if(performance.now()-__nt>40)await __nefes(0.154);const woodTexBase=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const g=c.getContext('2d');
 g.fillStyle='#3b2412';g.fillRect(0,0,1024,256);
 for(let i=0;i<340;i++){const y=Math.abs((Math.sin(i*12.9898)*43758.5453)%1)*256,a=.12+Math.abs((Math.sin(i*78.233)*12345.6)%1)*.38,l=Math.abs((Math.sin(i*39.346)*9876.5)%1);
  g.strokeStyle=(i%3?'rgba(24,13,6,':'rgba(92,58,30,')+a+')';g.lineWidth=.6+l*2.4;g.beginPath();g.moveTo(0,y);
  for(let x=0;x<=1024;x+=64)g.lineTo(x,y+Math.sin(x*.011+i)*3+Math.sin(x*.004+i*2)*5);g.stroke()}
 [[260,90],[760,190]].forEach(([x,y])=>{for(let r=22;r>2;r-=4){g.strokeStyle='rgba(20,10,4,.35)';g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,r*2.2,r*.8,0,0,6.283);g.stroke()}});
 const t=new T.CanvasTexture(c);csFix(t);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t})();
if(performance.now()-__nt>40)await __nefes(0.157);const mBeamW=new T.MeshStandardMaterial({map:woodTexBase,roughness:.72,metalness:.02});
if(performance.now()-__nt>40)await __nefes(0.160);const ceilingMeshes = [];


/* ===== v167: koridor, plak odası ve ana salon tavanı: kabartmalı kaset döşemesi =====
   Kemer içi tavanlara (HX..WE) dokunulmaz, onlar eski ortak dokuyu kullanır.
   Her kiriş arası (ve kartonpiyer iç kenarı ile kiriş arası) ayrı bir "bay": içine TAM sayıda döşeme sığar, bay sınırları = kiriş eksenleri.
   Döşeme sınırında kare kasetler bölünmez; yarım kare yalnız kartonpiyerin altında kalan 0,4 m şeritte olabilir. */
if(performance.now()-__nt>40)await __nefes(0.162);const BAY_K=.5/.75;/* tasarım uzayı 768x1180 -> 512x787 */
if(performance.now()-__nt>40)await __nefes(0.165);function bayDraw(g,H,CS){CS=CS||1;
  const gr=(c,v)=>H?'rgb('+v+','+v+','+v+')':c;
  g.fillStyle=gr('#1b2a3d',60);g.fillRect(0,0,768,1180);
  const rib=(x,y,w,h,lw)=>{
    if(H){[[lw+10,110],[lw,150],[lw-7,185],[lw-13,212]].forEach(([l,v])=>{g.strokeStyle=gr('',v);g.lineWidth=l;g.strokeRect(x,y,w,h)})}
    else{g.strokeStyle='#8b7146';g.lineWidth=lw+10;g.strokeRect(x,y,w,h);g.strokeStyle='#e0c17d';g.lineWidth=lw;g.strokeRect(x,y,w,h);g.strokeStyle='#f7e3a9';g.lineWidth=2;g.strokeRect(x+3,y+3,w-6,h-6)}
  };
  rib(14,14,740,1152,18);
  const bar=(x,y,w,h)=>{if(H){g.fillStyle=gr('',150);g.fillRect(x,y,w,h);g.fillStyle=gr('',185);const t=Math.min(w,h)*.25;g.fillRect(x+t,y+t,w-2*t,h-2*t)}else{g.fillStyle='#d9b871';g.fillRect(x,y,w,h)}};
  bar(368,14,32,1152);bar(14,368,740,28);bar(14,784,740,28);
  /* 354x354 kare kasetlerin ortasında bukle süsleri */
  [[190,191],[578,191],[190,989],[578,989]].forEach(([px,py])=>{
    g.save();g.translate(px,py);g.scale(CS,CS);/* v170: CS = bukle büyütme (ana salon 1,4) */
    for(let a=0;a<4;a++){
      g.rotate(Math.PI/2);
      g.beginPath();g.moveTo(0,0);
      g.bezierCurveTo(55,-65,115,-35,95,25);
      g.bezierCurveTo(80,65,35,50,48,18);
      if(H){[[14,120],[9,160],[6,195],[3,232]].forEach(([l,v])=>{g.strokeStyle=gr('',v);g.lineWidth=l;g.stroke()})}
      else{g.strokeStyle='#e1c27d';g.lineWidth=9;g.stroke();g.strokeStyle='#fbe9b6';g.lineWidth=2.5;g.stroke()}
    }
    g.restore();
  });
  /* orta göbek (oval) */
  g.save();g.translate(384,590);
  if(H){
    g.save();g.scale(1,225/155);
    const gd=g.createRadialGradient(0,0,0,0,0,155);
    for(let i=0;i<=12;i++){const r=i/12,v=Math.round(150+105*Math.sqrt(Math.max(0,1-r*r*.98)));gd.addColorStop(r,'rgb('+v+','+v+','+v+')')}
    g.beginPath();g.arc(0,0,155,0,Math.PI*2);g.fillStyle=gd;g.fill();g.restore();
    [[30,125],[22,170],[14,205],[6,236]].forEach(([l,v])=>{g.beginPath();g.ellipse(0,0,155,225,0,0,Math.PI*2);g.lineWidth=l;g.strokeStyle=gr('',v);g.stroke()});
  }else{
    const grd=g.createRadialGradient(0,-20,20,0,0,210);
    grd.addColorStop(0,'#d9b88f');grd.addColorStop(.55,'#8a5a3c');grd.addColorStop(1,'#2b1d19');
    g.beginPath();g.ellipse(0,0,155,225,0,0,Math.PI*2);g.fillStyle=grd;g.fill();
    g.lineWidth=22;g.strokeStyle='#debf79';g.stroke();g.lineWidth=5;g.strokeStyle='#fff3c6';g.stroke();
  }
  g.restore();
}
if(performance.now()-__nt>40)await __nefes(0.168);function bayMake(CS){
  const tw=512,th=Math.round(1180*BAY_K),mk=H=>{const c=document.createElement('canvas');c.width=tw;c.height=th;const g=c.getContext('2d');g.scale(tw/768,th/1180);bayDraw(g,H,CS);return c};
  const col=mk(false),hei=mk(true);
  /* rengi %15 aç: beyaza doğru %15 karıştır */
  {const g=col.getContext('2d');g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(0,0,tw,th)}
  const seam=c=>{const s=document.createElement('canvas');s.width=tw*2;s.height=th*2;const g=s.getContext('2d');g.drawImage(c,0,0);
    g.save();g.translate(tw*2,0);g.scale(-1,1);g.drawImage(c,0,0);g.restore();
    g.save();g.translate(0,th*2);g.scale(1,-1);g.drawImage(c,0,0);g.restore();
    g.save();g.translate(tw*2,th*2);g.scale(-1,-1);g.drawImage(c,0,0);g.restore();return s};
  const sc=seam(col),sh=seam(hei),w=sc.width,h=sc.height;
  const cd=sc.getContext('2d').getImageData(0,0,w,h).data,hd=sh.getContext('2d').getImageData(0,0,w,h).data;
  const H0=new Float32Array(w*h),B=new Float32Array(w*h);
  for(let i=0;i<w*h;i++)H0[i]=hd[i*4]/255;
  for(let y=0;y<h;y++){const y0=Math.max(0,y-1)*w,y1=y*w,y2=Math.min(h-1,y+1)*w;for(let x=0;x<w;x++){const xl=Math.max(0,x-1),xr=Math.min(w-1,x+1);B[y1+x]=(H0[y0+xl]+H0[y0+x]+H0[y0+xr]+H0[y1+xl]+H0[y1+x]*2+H0[y1+xr]+H0[y2+xl]+H0[y2+x]+H0[y2+xr])/10}}
  const nC=document.createElement('canvas');nC.width=w;nC.height=h;const nIm=nC.getContext('2d').createImageData(w,h),nd=nIm.data;
  const rC=document.createElement('canvas');rC.width=w;rC.height=h;const rIm=rC.getContext('2d').createImageData(w,h),rd=rIm.data;
  const ST=14;
  for(let y=0;y<h;y++){const ya=Math.max(0,y-1)*w,yb=Math.min(h-1,y+1)*w,yc=y*w;for(let x=0;x<w;x++){
    const dx=(B[yc+Math.min(w-1,x+1)]-B[yc+Math.max(0,x-1)])*ST,dy=(B[yb+x]-B[ya+x])*ST;
    let nx=-dx,ny=dy,nz=1;const l=Math.sqrt(nx*nx+ny*ny+1);nx/=l;ny/=l;nz/=l;
    const o=(yc+x)*4;nd[o]=(nx*.5+.5)*255;nd[o+1]=(ny*.5+.5)*255;nd[o+2]=(nz*.5+.5)*255;nd[o+3]=255;
    const r=cd[o],gg=cd[o+1],b=cd[o+2],lum=.299*r+.587*gg+.114*b,gold=(r-b)>25&&lum>80;rd[o]=rd[o+1]=rd[o+2]=gold?68:225;rd[o+3]=255}}
  nC.getContext('2d').putImageData(nIm,0,0);rC.getContext('2d').putImageData(rIm,0,0);
  const tx=(c,isC)=>{const t=new T.CanvasTexture(c);if(isC)csFix(t);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
  return {map:tx(sc,true),normalMap:tx(nC,false),roughnessMap:tx(rC,false)};
}
if(performance.now()-__nt>40)await __nefes(0.170);const bayMat=new T.MeshStandardMaterial({roughness:.93,metalness:.24});
if(performance.now()-__nt>40)await __nefes(0.173);const bayMatHall=new T.MeshStandardMaterial({roughness:.93,metalness:.24});if(performance.now()-__nt>40)await __nefes(0.175);bayMatHall.userData.cs=1.82;/* v170: ana salon bukleleri %40, v172: ek %30 (1,4 x 1,3) */
if(performance.now()-__nt>40)await __nefes(0.178);const bayMeshes=[];
if(performance.now()-__nt>40)await __nefes(0.181);window.__bayTexs={};
if(performance.now()-__nt>40)await __nefes(0.183);window.__bayApply=function(){[bayMat,bayMatHall].forEach(M=>{
  const cs=M.userData.cs||1;
  {if(!window.__bayTexs[cs])window.__bayTexs[cs]=bayMake(cs);const t=window.__bayTexs[cs];M.map=t.map;M.normalMap=t.normalMap;M.normalScale=new T.Vector2(1.5,1.5);M.bumpMap=null;M.roughnessMap=t.roughnessMap}
  M.needsUpdate=true})};
/* v170: döşeme ızgarası kirişin/kartonpiyerin GÖRÜNEN kenarından ayrıca bir güvenlik payı (kiriş ve kartonpiyer alçaktan bakışta arkasındaki tavanı örter) kadar içeriden başlar.
   Pay bandı motif değil, döşemenin kenar altın çıtası (uv sabitlenir) ile dolar; böylece hiçbir motif/kare yarım kalmaz. Her bay'e TAM sayıda döşeme sığar. */
if(performance.now()-__nt>40)await __nefes(0.186);function registerBayCeiling(x1,x2,z1,z2,yCeil,xe,ze,pX0,pZ0,hbx=0,hbz=0,o={}){
  const mat=o.mat||bayMat,mb=o.mb!=null?o.mb:.35,mc=o.mc!=null?o.mc:.5,op=o.op||[0,0,0,0];
  const NX=xe.length-1,NZ=ze.length-1,DU=.0091,DV=.0059;
  const RA=768/1180,fit2=(L,D,P,Q)=>{let bx=1,bz=1,bs=1e9;for(let nx=1;nx<=60;nx++)for(let nz=1;nz<=60;nz++){const tw=L/nx,th=D/nz,sc=2*Math.abs(Math.log(tw/th/RA))+Math.abs(Math.log(tw/P))+Math.abs(Math.log(th/Q));if(sc<bs){bs=sc;bx=nx;bz=nz}}return [bx,bz]};
  for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){
    const a=xe[i]+(i===0?(op[0]?0:mc):hbx+mb),b=xe[i+1]-(i===NX-1?(op[1]?0:mc):hbx+mb),c=ze[j]+(j===0?(op[2]?0:mc):hbz+mb),d=ze[j+1]-(j===NZ-1?(op[3]?0:mc):hbz+mb);
    const ga=i===0?x1:xe[i],gb=i===NX-1?x2:xe[i+1],gc=j===0?z1:ze[j],gd=j===NZ-1?z2:ze[j+1];
    const [nx,nz]=fit2(b-a,d-c,pX0,pZ0);
    const geo=new T.PlaneGeometry(gb-ga,gd-gc,3,3),uv=geo.attributes.uv,ps=geo.attributes.position,cx=(ga+gb)/2,cz=(gc+gd)/2;
    const xs=[ga,a,b,gb],zs=[gd,d,c,gc];
    for(let iy=0;iy<4;iy++)for(let ix=0;ix<4;ix++){const k=iy*4+ix;
      ps.setX(k,xs[ix]-cx);ps.setY(k,zs[iy]-cz);
      const u=(xs[ix]-a)/(b-a)*nx/2,v=(zs[iy]-c)/(d-c)*nz/2;
      uv.setXY(k,Math.min(nx/2-DU,Math.max(DU,u)),Math.min(nz/2-DV,Math.max(DV,v)))}
    const m=new T.Mesh(geo,mat);m.rotation.x=Math.PI/2;m.position.set(cx,yCeil,cz);S.add(m);bayMeshes.push(m);
  }
  window.__bayApply();
}

if(performance.now()-__nt>40)await __nefes(0.188);const crownTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=16;const g=c.getContext('2d');g.fillStyle='#cfc7b6';g.fillRect(0,0,64,16);g.fillStyle='#fbf8f0';for(let x=0;x<64;x+=16)g.fillRect(x+2,1,12,14);const t=new T.CanvasTexture(c);csFix(t);t.wrapS=t.wrapT=T.RepeatWrapping;return t})(),crownDM=new T.MeshStandardMaterial({map:crownTex,roughness:.6});
if(performance.now()-__nt>40)await __nefes(0.191);function buildCrown(x1,x2,z1,z2,y,skip){
  const i=.15,ax1=x1+i,ax2=x2-i,az1=z1+i,az2=z2-i;
  const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.24,0);sh.lineTo(.24,-.04);sh.lineTo(.21,-.04);sh.lineTo(.21,-.07);sh.quadraticCurveTo(.21,-.20,.10,-.24);sh.lineTo(.10,-.27);sh.lineTo(.16,-.27);sh.lineTo(.16,-.31);sh.lineTo(.12,-.31);sh.lineTo(.12,-.34);sh.lineTo(0,-.34);sh.lineTo(0,0);
  const mat=new T.MeshStandardMaterial({color:'#f4efe4',roughness:.55,metalness:.02});
  const seg=(px,pz,ry,L,sk)=>{
    if(skip===sk)return;
    const grp=new T.Group();grp.position.set(px,y,pz);grp.rotation.y=ry;
    grp.add(new T.Mesh(new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false,curveSegments:10}),mat));
    const pg=new T.PlaneGeometry(L,.04),pu=pg.attributes.uv,rp=Math.max(1,Math.round(L/.16));for(let i=0;i<pu.count;i++)pu.setX(i,pu.getX(i)*rp);
    const d=new T.Mesh(pg,crownDM);
    d.rotation.y=Math.PI/2;d.position.set(.162,-.29,L/2);grp.add(d);
    S.add(grp);
  };
  seg(ax2,az1,-Math.PI/2,ax2-ax1,'z1');seg(ax1,az2,Math.PI/2,ax2-ax1,'z2');seg(ax1,az1,0,az2-az1,'x1');seg(ax2,az2,Math.PI,az2-az1,'x2');
}
if(performance.now()-__nt>40)await __nefes(0.194);buildCrown(-2.35,2.35,10,26,8.28);if(performance.now()-__nt>40)await __nefes(0.196);buildCrown(-9.15,9.15,0,10,6.9);if(performance.now()-__nt>40)await __nefes(0.199);buildCrown(-HX,HX,H_ZW,0,HH);
/* v167: koridor: kartonpiyer iç kenarı (0,4 m) ve kirişler (z=14,18,22) sınır */
if(performance.now()-__nt>40)await __nefes(0.202);registerBayCeiling(-2.35,2.35,10,26,8.28,[-1.95,1.95],[11.85,14,18,22,25.6],1.3,2,0,.15,{mb:.08,mc:.18});/* v169: koridor: görünen bay 3,90 x (3,45 | 3,70 | 3,70 | 3,45) */
/* giriş koridoru karşı duvar kartonpiyeri (kademeli, kutu tabanlı) */
if(performance.now()-__nt>40)await __nefes(0.204);{const cm=new T.MeshStandardMaterial({color:'#f4efe4',roughness:.55,metalness:.02,side:T.DoubleSide}),Lc=4.4,zw=11.6;
[[.24,.07],[.20,.07],[.16,.07],[.12,.07],[.08,.07]].forEach((p,k)=>{const m=new T.Mesh(new T.BoxGeometry(Lc,p[1],p[0]),cm);m.position.set(0,8.28-p[1]/2-k*p[1],zw+p[0]/2);S.add(m)})}
if(performance.now()-__nt>40)await __nefes(0.207);registerBayCeiling(-9.15,9.15,0,10,6.9,[-8.75,8.75],[.4,2.5,5,7.5,9.6],1.3,2,0,.2,{mb:.08,mc:.18});/* v167: plak odası */
/* v172: ana salonda ızgara, kornişin tavana oturduğu ÖN kenardan başlar (korniş duvar yüzünden 0,86+0,42 = 1,28 m, giriş duvarı 1,01+0,42 = 1,43 m içeri uzanır); köşelerde tile kornişin altında yarım kalmaz */
if(performance.now()-__nt>40)await __nefes(0.209);registerBayCeiling(-HX,HX,H_ZW,0,HH,[-(HX-1.43),...H_XB,HX-1.43],[H_ZB+1.28,...H_ZR.slice().sort((a,b)=>a-b),-1.43],1.5,2.3,.35,.4,{mat:bayMatHall,mb:.16,mc:.06});/* v177: salon döşemesi %25 büyük (1,2x1,84 -> 1,5x2,3) *//* v167: ana salon: bay sınırları = kiriş eksenleri */
/* v168: yan kemer tavanları da aynı kaset döşemesi: açık (salon) tarafı kenardan, diğer üç kenar kartonpiyer iç kenarından başlar */
if(performance.now()-__nt>40)await __nefes(0.212);wall(-2.35,18,.3,16,8.28,mTaupe);if(performance.now()-__nt>40)await __nefes(0.215);wall(2.35,18,.3,16,8.28,mTaupe);if(performance.now()-__nt>40)await __nefes(0.217);window.bkW=wall(0,26.15,4.9,.3,8.28,mTaupe);if(performance.now()-__nt>40)await __nefes(0.220);[-1,1].forEach(q=>wall(q*2.235,11.44,.23,.3,8.28,mCream));/* v245: duvar kağıdıyla aynı düzlemdeydi (titriyordu): 1 cm geri */
if(performance.now()-__nt>40)await __nefes(0.223);wall(-5.16,10,7.68,.3,6.9,mCream);if(performance.now()-__nt>40)await __nefes(0.225);wall(5.16,10,7.68,.3,6.9,mCream);if(performance.now()-__nt>40)await __nefes(0.228);box(0,5.825,10,2.64,4.91,.3,mCream);if(performance.now()-__nt>40)await __nefes(0.230);box(-1.735,7.59,10,.83,1.38,.3,mCream);if(performance.now()-__nt>40)await __nefes(0.233);box(1.735,7.59,10,.83,1.38,.3,mCream);
if(performance.now()-__nt>40)await __nefes(0.236);wall(-9.15,5,.3,10,6.9,mCream);if(performance.now()-__nt>40)await __nefes(0.238);wall(9.15,5,.3,10,6.9,mRose);
if(performance.now()-__nt>40)await __nefes(0.241);wall(-12.375,0,19.25,.3,11.5,mCream);if(performance.now()-__nt>40)await __nefes(0.243);wall(12.375,0,19.25,.3,11.5,mCream);if(performance.now()-__nt>40)await __nefes(0.246);box(0,8.885,0,5.5,5.23,.3,mCream);
if(performance.now()-__nt>40)await __nefes(0.249);wall(-(22+HX)/2,0,HX-22,.3,11.5,mCream);if(performance.now()-__nt>40)await __nefes(0.251);wall((22+HX)/2,0,HX-22,.3,11.5,mCream);
/* v226: ortak profil yardımcıları: SWP yatay dikdörtgen çevresinde yumuşak köşeli silme, CERC dikey dikdörtgen çerçeve (gönyeli) */
if(performance.now()-__nt>40)await __nefes(0.254);const SWP=(pr,w,d,cr=.03)=>{const P=[],c=[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]],n=pr.length,pos=[],ix=[];c.forEach(([a,b,k])=>{for(let i=0;i<=5;i++){const t=(k+i/5)*Math.PI/2;P.push([a*(w/2-cr),b*(d/2-cr),Math.cos(t),Math.sin(t)])}});P.push(P[0]);P.forEach(p=>pr.forEach(([o,y])=>pos.push(p[0]+p[2]*(cr+o),y,p[1]+p[3]*(cr+o))));for(let i=0;i<P.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+n;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));g.setIndex(ix);g.computeVertexNormals();return g};
if(performance.now()-__nt>40)await __nefes(0.257);const OGE=(o0,o1,y0,y1,n=10)=>[...Array(n+1).keys()].map(i=>[o0+(o1-o0)*(.5-.5*Math.cos(Math.PI*i/n)),y0+(y1-y0)*i/n]);
if(performance.now()-__nt>40)await __nefes(0.259);const CERC=(w,h,pr)=>{const pos=[],ix=[],n=pr.length;[[0,-1,-1,1,-1],[1,1,-1,1,1],[2,1,1,-1,1],[3,-1,1,-1,-1]].forEach(([k,ax,ay,bx,by])=>{const b0=pos.length/3;[[ax,ay],[bx,by]].forEach(([x,y])=>pr.forEach(([o,z])=>pos.push(x*(w/2+o),y*(h/2+o),z)));for(let j=0;j<n-1;j++)ix.push(b0+j,b0+j+1,b0+n+j,b0+n+j,b0+j+1,b0+n+j+1)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));g.setIndex(ix);g.computeVertexNormals();return g};
if(performance.now()-__nt>40)await __nefes(0.262);const mCerA=new T.MeshStandardMaterial({color:'#b48a3c',roughness:.42,metalness:.45,emissive:'#2c1c06',emissiveIntensity:.45,side:2}),mCerW=new T.MeshStandardMaterial({color:'#3d2413',roughness:.5,metalness:.08,side:2}),CBEAD=new T.SphereGeometry(1,8,6);
/* çerçeve: iç pirinç dudak + ceviz içbükey gövde + pirinç dış silme + inci dizisi + köşe plakaları; hiçbir yüz üst üste binmez */
if(performance.now()-__nt>40)await __nefes(0.264);const CG={},CGk=k=>CG[k]||(CG[k]={b:new T.SphereGeometry(.0135*k,8,6),kg:new T.BoxGeometry(.2*k,.2*k,.03*k),t:[[.082,.02],[.05,.03]].map(([R0,t])=>new T.TorusGeometry(R0*k,t*.45*k,8,28))});
if(performance.now()-__nt>40)await __nefes(0.267);const CERCEVE=(G,w,h,k,x=0,y=0,z=0)=>{const add=(g,m)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);G.add(o)},e=pr=>pr.map(a=>[a[0]*k,a[1]*k]);
 add(CERC(w,h,e([[0,.02],[0,.062],[.012,.074],[.03,.07],[.036,.056]])),mCerA);
 add(CERC(w,h,e([[.034,.056],...[0,1,2,3,4,5,6,7,8].map(i=>{const t=i/8*Math.PI/2;return[.034+.12*Math.sin(t),.056+.075*(1-Math.cos(t))]})])),mCerW);
 add(CERC(w,h,e([[.152,.128],[.158,.142],[.172,.15],[.19,.148],[.2,.136],[.203,.12],[.214,.118],[.228,.11],[.238,.094],[.24,.07],[.24,0]])),mCerA);
 const L=[],M4=new T.Matrix4(),st=.058*k,o=.092*k,zz=.092*k,r=.0135*k;[[w,0],[h,1]].forEach(([len,v])=>{const n=Math.round(len/st);for(let i=0;i<=n;i++)[-1,1].forEach(q=>{const u=-len/2+len*i/n,f=q*((v?w:h)/2+o);M4.identity().setPosition(x+(v?f:u),y+(v?u:f),z+zz);L.push(M4.clone())})});
 const im=new T.InstancedMesh(CGk(k).b,mCerA,L.length);/* gerçek boyda: salon taşıma adımı nesne ölçüsüne bakıyor */L.forEach((m,i)=>im.setMatrixAt(i,m));im.frustumCulled=false;G.add(im);
 /* köşe: kabartma kare plaka + kademeli göbek, kenar ortasında kartuş */
 const kg=CGk(k).kg,K=(gx,gy,r0)=>{const b=new T.Mesh(kg,mCerW);b.position.set(x+gx,y+gy,z+.155*k);b.rotation.z=r0;G.add(b);[[.082,.02,.168],[.05,.03,.172]].forEach(([R0,t,zq],j)=>{const q=new T.Mesh(CGk(k).t[j],mCerA);q.position.set(x+gx,y+gy,z+(zq+.004)*k);G.add(q)});const s=new T.Mesh(CBEAD,mCerA);s.scale.set(.032*k,.032*k,.022*k);s.position.set(x+gx,y+gy,z+.175*k);G.add(s)};
 [-1,1].forEach(a=>[-1,1].forEach(b=>K(a*(w/2+.12*k),b*(h/2+.12*k),0)));[-1,1].forEach(b=>{const c=new T.Mesh(CBEAD,mCerA);c.scale.set(.2*k,.05*k,.03*k);c.position.set(x,y+b*(h/2+.172*k),z+.15*k);G.add(c);[-1,1].forEach(a=>{const d=new T.Mesh(CBEAD,mCerA);d.scale.set(.04*k,.04*k,.026*k);d.position.set(x+a*.25*k,y+b*(h/2+.172*k),z+.152*k);G.add(d)})})};
/* ana kemer (yeniden tasarım): taş tonlarında, lambri yüksekliğine oturan kaide, yuvarlak hatlı yapraklı başlık, kademeli kemer bandı, kirişe uzanan pilastr şeritleri */
if(performance.now()-__nt>40)await __nefes(0.270);{const mLight=M('#e9dfca',.72,.02),mShade=M('#a6937c',.85,.02),mWine=M('#3a1218',.65,.04),mTrim=M('#8a6a42',.65,.05),GS=new T.SphereGeometry(1,10,8),GC=new T.CylinderGeometry(.11,.12,.03,24),GK=new T.SphereGeometry(.035,12,10);
 const ell=(m,x,y,z,sx,sy,sz,rx,rz)=>{const o=new T.Mesh(GS,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;S.add(o);return o};
 const rb=(w,h,d,r,x,y,z,m)=>{const bv=Math.min(.025,h*.35),hw=w/2-bv,hd=d/2-bv,rc=Math.max(.002,Math.min(r,hw-.001,hd-.001)),sp=new T.Shape();sp.moveTo(-hw+rc,-hd);sp.lineTo(hw-rc,-hd);sp.absarc(hw-rc,-hd+rc,rc,-Math.PI/2,0,false);sp.lineTo(hw,hd-rc);sp.absarc(hw-rc,hd-rc,rc,0,Math.PI/2,false);sp.lineTo(-hw+rc,hd);sp.absarc(-hw+rc,hd-rc,rc,Math.PI/2,Math.PI,false);sp.lineTo(-hw,-hd+rc);sp.absarc(-hw+rc,-hd+rc,rc,Math.PI,1.5*Math.PI,false);
  const dp=Math.max(.001,h-2*bv),g=new T.ExtrudeGeometry(sp,{depth:dp,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:3,curveSegments:6});g.translate(0,0,-dp/2);g.rotateX(-Math.PI/2);const o=new T.Mesh(g,m);o.position.set(x,y,z);S.add(o);return o};
 const fr=(wb,db,wt,dt,h,x,y,z,m)=>{const g=new T.BoxGeometry(1,1,1),P=g.attributes.position;for(let i=0;i<P.count;i++){const up=P.getY(i)>0;P.setXYZ(i,P.getX(i)*(up?wt:wb),P.getY(i)*h,P.getZ(i)*(up?dt:db))}g.computeVertexNormals();const o=new T.Mesh(g,m);o.position.set(x,y,z);S.add(o);return o};
 const rosette=(x,y,z,f,sc)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(sc);const bs=new T.Mesh(GC,mLight);bs.rotation.x=Math.PI/2;g.add(bs);for(let i=0;i<8;i++){const a=i*Math.PI/4,pt=new T.Mesh(GS,mLight);pt.scale.set(.035,.055,.02);pt.position.set(Math.cos(a)*.07,Math.sin(a)*.07,f*.02);pt.rotation.z=a-Math.PI/2;g.add(pt)}const c=new T.Mesh(GK,mWine);c.position.z=f*.03;g.add(c);S.add(g)};
 const __a0=S.children.length,__w0=W.length;
 /* kemer dolgusu */
 const KY=.76;/* v154: kemer tavana değmesin: yay dikeyde sıkıştırıldı (dış bant tepesi 7,04 → ~6,2; tavan 6,9) */
 const sh=new T.Shape();sh.moveTo(-2.5,3.2);sh.absellipse(0,3.2,2.5,2.5*KY,Math.PI,0,true);sh.lineTo(2.5,5.7);sh.lineTo(-2.5,5.7);sh.closePath();const g0=new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false,curveSegments:48});g0.translate(0,0,-.15);S.add(new T.Mesh(g0,paper()));/* v155: dolgu duvarla aynı dünya-uzayı duvar kağıdı malzemesi: düz krem kalıp açık renkli üçgen/panel gibi görünmesin */
 /* kademeli kemer bandı: ana bant + dış basamak */
 const ring=(r1,r2,dep,bev)=>{const rs=new T.Shape();rs.moveTo(-r2,3.2);rs.absellipse(0,3.2,r2,r2*KY,Math.PI,0,true);rs.lineTo(r1,3.2);rs.absellipse(0,3.2,r1,r1*KY,0,Math.PI,false);rs.closePath();const rg=new T.ExtrudeGeometry(rs,{depth:dep,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:2,curveSegments:48});rg.translate(0,0,-dep/2);return new T.Mesh(rg,mCream)};
 S.add(ring(2.5,3.0,.7,.03));S.add(ring(3.0,3.2,.46,.02));
 [-1,1].forEach(f=>{[[2.53,.03],[3.02,.04]].forEach(q=>{const t=new T.Mesh(new T.TorusGeometry(q[0],q[1],8,72,Math.PI),mLight);t.position.set(0,3.2,f*.4);t.scale.y=KY;S.add(t)});
  [30,55,125,150].forEach(d=>{const a=d*Math.PI/180;rosette(Math.cos(a)*2.76,3.2+Math.sin(a)*2.76*KY,f*.4,f,1)})});
 [-1,1].forEach(s=>{const cx=s*2.75;
  /* kaide: lambri yüksekliğine (1,2 m) oturan basamaklı kaide */
  W.push({x1:cx-.45,x2:cx+.45,z1:-.57,z2:.57});rb(.9,.12,1.14,.04,cx,.06,0,mCream);fr(.86,1.1,.76,1.0,.1,cx,.17,0,mCream);rb(.76,.82,1.0,.025,cx,.63,0,mCream);fr(.76,1.0,.88,1.12,.1,cx,1.09,0,mCream);rb(.9,.07,1.16,.04,cx,1.175,0,mCream);fr(.6,.9,.5,.8,.09,cx,1.255,0,mCream);rb(.56,.05,.86,.02,cx,1.3,0,mLight);
  [-1,1].forEach(f=>{box(cx,.65,f*.505,.5,.64,.02,mWine);[[0,.33,.56,.03],[0,-.33,.56,.03]].forEach(q=>box(cx+q[0],.65+q[1],f*.51,q[2],q[3],.02,mLight));[-.265,.265].forEach(o=>box(cx+o,.65,f*.51,.03,.7,.02,mLight));rosette(cx,.65,f*.52,f,.7)});
  box(cx-s*.385,.65,0,.02,.64,.52,mWine);
  /* gövde ve yuvarlak sıralar (reeding) */
  box(cx,1.65,0,.5,3.3,.8,mCream);
  [-.15,-.05,.05,.15].forEach(o=>[-1,1].forEach(f=>{const r=new T.Mesh(new T.CylinderGeometry(.022,.022,1.6,10),mLight);r.position.set(cx+o,2.1,f*.4);S.add(r);ell(mLight,cx+o,1.3,f*.4,.022,.03,.022);ell(mLight,cx+o,2.9,f*.4,.022,.03,.022)}));
  /* başlık: yumuşak profilli boyun, yuvarlak akantus yaprakları, volütler, kemer başlangıç taşı */
  rb(.54,.05,.84,.02,cx,3.025,0,mLight);for(let i=0;i<6;i++)[-1,1].forEach(f=>ell(mLight,cx-.225+i*.09,3.035,f*.43,.026,.026,.026));
  [-1,1].forEach(f=>{[-.15,-.05,.05,.15].forEach(o=>ell(mCream,cx+o,3.0,f*.415,.04,.15,.028,f*.14));[-.1,0,.1].forEach(o=>ell(mLight,cx+o,3.1,f*.43,.035,.1,.025,f*.3));
   [-.2,.2].forEach(o=>{const v=new T.Mesh(new T.TorusGeometry(.07,.026,8,18,Math.PI*1.5),mLight);v.position.set(cx+o,3.27,f*.47);v.rotation.z=o>0?0:Math.PI/2;S.add(v);ell(mLight,cx+o,3.27,f*.47,.026,.026,.026)})});
  fr(.52,.82,.62,.92,.14,cx,3.16,0,mCream);rb(.64,.08,.94,.03,cx,3.27,0,mCream);rb(.68,.05,.98,.025,cx,3.335,0,mLight);fr(.64,.94,.5,.76,.14,cx,3.43,0,mCream);
  /* v226: birleşim yerleri yumuşadı: kaideden gövdeye kavis, çıtaların altında/üstünde kuşak, yaprakların oturduğu çan biçimli başlık, kemere açılan kavis */
  const sw=(pr,m)=>{const o=new T.Mesh(SWP(pr,.5,.8,.02),m);o.position.set(cx,0,0);S.add(o)};mCream.side=mLight.side=T.DoubleSide;
  sw([...OGE(.075,.004,1.18,1.36,12),[.0,1.37]],mCream);sw([[.0,1.335],[.018,1.34],[.034,1.352],[.04,1.37],[.034,1.388],[.018,1.4],[0,1.405]],mLight);
  sw([[0,2.79],[.018,2.795],[.032,2.808],[.037,2.825],[.032,2.842],[.018,2.855],[0,2.86]],mLight);sw([[0,2.83],...OGE(.004,.085,2.86,3.2,14),[.1,3.21],[.1,3.235]],mCream);
  {const o=new T.Mesh(SWP([[.085,.0],[.085,.014],...OGE(.078,.0,.016,.085,10)],.9,1.14,.04),mCream);o.position.set(cx,0,0);S.add(o)}/* kaide dibi zemine kavisle oturur, bordürle arasında boşluk kalmaz */
  sw([[.09,3.36],...OGE(.082,.0,3.37,3.6,12)],mCream);
});
 for(let i=__a0;i<S.children.length;i++){const o=S.children[i];o.position.multiplyScalar(1.1);o.scale.multiplyScalar(1.1);o.userData.noMap=1/* v154: salon tarafındaki halka/rozetler v67 yükseklik dönüşümüyle yukarı kayıp havada kalıyordu */}for(let i=__w0;i<W.length;i++){const q=W[i];q.x1*=1.1;q.x2*=1.1;q.z1*=1.1;q.z2*=1.1}
 /* başlık kirişi (v5, iki kat): alt kat silmesi = balkon tabanı, üst kat silmesi = tavan altı. Kolon/kiriş ekseni x=±13,2 */
 /* v99: bordo panel merkezleri = iki bölücü (paye / kiriş sehpası) arasındaki GÖRÜNEN boşluğun tam ortası; dikey merkez = alt silme ile diş sırası arasının ortası */
const PY=10.535,pbays=(ds,wmax)=>{const o=[];for(let i=0;i<ds.length-1;i++){const lo=ds[i][0]+ds[i][1],hi=ds[i+1][0]-ds[i+1][1];o.push([(lo+hi)/2,Math.min(wmax,hi-lo-.6)])}return o};
/* v99: bordo bant ile tavan arası ince, kademeli korniş: alt silme + içbükey kavis (cove) + üst çıta; bandın üstünden (11,1) tavan düzlemine (11,5) uzanır, kirişler içinden geçer */
const cornMesh=(len,B)=>{const sh=new T.Shape(),y0=11.09,yt=11.505,Dm=B+.42,u=v=>-v,grp=new T.Group();
 /* v99_2: yumuşak, kabartmalı korniş: alt friz (üzerinde diş sırası) + yuvarlak çıta + bandın yüzünden tavana yayılan geniş içbükey kavis + ince dudak */
 sh.moveTo(0,y0);sh.lineTo(u(B+.06),y0);sh.lineTo(u(B+.06),y0+.09);sh.lineTo(u(B+.1),y0+.09);sh.lineTo(u(B+.1),y0+.115);
 sh.quadraticCurveTo(u(B+.135),y0+.13,u(B+.1),y0+.145);sh.lineTo(u(B+.06),y0+.145);sh.lineTo(u(B+.06),y0+.16);
 sh.quadraticCurveTo(u(B+.06),yt-.012,u(Dm-.02),yt-.012);sh.lineTo(u(Dm),yt-.012);sh.lineTo(u(Dm),yt);sh.lineTo(0,yt);sh.closePath();
 const g=new T.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false,curveSegments:24});g.rotateY(-Math.PI/2);g.translate(len/2,0,0);grp.add(new T.Mesh(g,mCream));
 /* diş sırası: birleşik tek geometri */
 const pos=[],nor=[],uvs=[],idx=[];let vo=0;
 for(let x=-len/2+.2;x<len/2-.1;x+=.17){const b=new T.BoxGeometry(.09,.06,.05);b.translate(x,y0+.045,-(B+.06+.025));
  for(let k=0;k<b.attributes.position.count;k++){pos.push(b.attributes.position.getX(k),b.attributes.position.getY(k),b.attributes.position.getZ(k));nor.push(b.attributes.normal.getX(k),b.attributes.normal.getY(k),b.attributes.normal.getZ(k));uvs.push(b.attributes.uv.getX(k),b.attributes.uv.getY(k))}
  for(let k=0;k<b.index.count;k++)idx.push(b.index.getX(k)+vo);vo+=b.attributes.position.count;b.dispose()}
 const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(pos,3));dg.setAttribute('normal',new T.Float32BufferAttribute(nor,3));dg.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));dg.setIndex(idx);grp.add(new T.Mesh(dg,mCream));
 return grp};
const XB=H_XB,PS=[-HX].concat(XB,[HX]),PCN=PS.slice(1).map((b,i)=>(b+PS[i])/2),PCW=PS.slice(1).map((b,i)=>Math.min(5.04,b-PS[i]-1.2)),PCX=pbays([[-(HX-.15),.81],[XB[0],.7],[XB[1],.7],[XB[2],.43],[XB[3],.7],[XB[4],.7],[HX-.15,.81]],5.04).map(p=>p[0]);
 const FRONT=(df=0)=>{
 box(0,10.6,-.175-df/2,2*HX,1.0,.65+df,mCream);box(0,10.07,-.175-df/2,2*HX,.06,.7+df,mShade);
 PCN.forEach((x0,pi)=>{const x=PCX[pi],pw=PCW[pi];const ph=df?.34:.5,pW=df?pw*.82:pw;box(x,PY,-.505-df,pW,ph,.02,mWine);[ph/2+.02,-ph/2-.02].forEach(q=>box(x,PY+q,-.51-df,pW+.05,.02,.02,mLight));[-pW/2-.02,pW/2+.02].forEach(o=>box(x+o,PY,-.51-df,.02,ph+.06,.02,mLight));rosette(x,PY,-.52-df,-1,df?.65:.9)});
 XB.forEach(x=>{if(df&&Math.abs(x)>.05)return;box(x,10.4,-.58-df,.86,.36,.2,mCream);box(x,10.19,-.55-df,.66,.08,.14,mLight)});
 if(df>0){const cm=cornMesh(2*HX,1.01);S.add(cm)}
 };
 FRONT();{const n0=S.children.length;FRONT(.51);shiftNew(n0)}
 /* ahşap kiriş şeritleri (üst seviyeye taşınır) */
 {const n0=S.children.length;
  H_ZR.forEach(z=>{box(0,10.59,z,2*HX-1,.03,.4,mTrim)});
  XB.forEach(x=>{box(x,10.59,H_ZM,.5,.03,H_LEN-.64,mTrim)});shiftNew(n0)}
 /* giriş duvarındaki silme (kare dişler + bordo panolar) diğer üç duvarda da; u: duvar boyunca, çıkıntı -z */
 const ent=(px,pz,ry,len,panels,rests,df=0)=>{const G=new T.Group();G.position.set(px,0,pz);G.rotation.y=ry;S.add(G);
  const bx=(x,y,z,w,h,d,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);G.add(o)};
  bx(0,10.6,-.175-df/2,len,1.0,.35+df,mCream);bx(0,10.07,-.175-df/2,len,.06,.38+df,mShade);
  panels.forEach(x=>{const ph=df?.34:.5,pW=df?2.9:3.5;bx(x,PY,-.355-df,pW,ph,.02,mWine);[ph/2+.02,-ph/2-.02].forEach(q=>bx(x,PY+q,-.36-df,pW+.05,.02,.02,mLight));[-pW/2-.02,pW/2+.02].forEach(o=>bx(x+o,PY,-.36-df,.02,ph+.06,.02,mLight));rosette(x,PY,-.37-df,-1,df?.65:.9);G.add(S.children[S.children.length-1])});
  rests.forEach(x=>{if(df&&!(len<60?Math.abs(Math.abs(x)-6.2)<.5:Math.abs(x)<.05))return;bx(x,10.4,-.43-df,.86,.36,.2,mCream);bx(x,10.19,-.4-df,.66,.08,.14,mLight)});
  if(df>0)G.add(cornMesh(len,.86))};
 const ENTS=(df=0)=>{ent(0,H_ZB,Math.PI,2*HX-.3,PCX,XB,df);[-1,1].forEach(q=>{const zr=H_ZR,uf=z=>(z-H_ZM)*(-q),HWs=(-.15-H_ZB)/2,Q4=H_LEN/4,SPX=pbays([[-HWs,.81],[-Q4,.7],[-6.2,.43],[0,.7],[6.2,.43],[Q4,.7],[HWs,.81]],3.5).map(p=>p[0]);ent(q*(HX-.15),H_ZM,q*Math.PI/2,(H_LEN-.3),SPX,zr.map(uf),df)})};
 ENTS();{const n0=S.children.length;ENTS(.51);shiftNew(n0)}}
if(performance.now()-__nt>40)await __nefes(0.272);{const n0=S.children.length,mT=M('#c9a24a',.4,.6),XBm=H_XB;
 H_ZR.forEach(z=>{
  const sg=[-HX+.5].concat(...XBm.map(b=>[b-.45,b+.45]),[HX-.5]);
  for(let i=0;i<sg.length;i+=2){const a=sg[i],b=sg[i+1];[-.3,-.17,.17,.3].forEach(d=>box((a+b)/2,10.585,z+d,b-a,.02,.025,mT))}});
 shiftNew(n0)}
if(performance.now()-__nt>40)await __nefes(0.275);[14,18,22].forEach(z=>box(0,8.13,z,4.4,.3,.3,mBeamW));if(performance.now()-__nt>40)await __nefes(0.277);[2.5,5,7.5].forEach(z=>box(0,6.75,z,18,.3,.4,mBeamW));

/* v225: koridor müze halısı: lacivert bordürlü, madalyonlu bordo yolluk (dokuma kabartmalı, saçaklı) */
if(performance.now()-__nt>40)await __nefes(0.280);{const RW_=1.8,RL_=12.5,cw=512,ch=Math.round(cw*RL_/RW_),c=cv(cw,ch,(g,w,h)=>{const au='#c9a25a',fil='#eadcb8',bo='#5c1119',la='#141f3a',ye='#3f5240';
 g.fillStyle=la;g.fillRect(0,0,w,h);const cer=(m,c1,lw)=>{g.strokeStyle=c1;g.lineWidth=lw;g.strokeRect(m,m,w-2*m,h-2*m)};cer(6,bo,12);cer(15,au,3);cer(20,fil,1.5);
 /* bordür: kıvrık dal ve çiçek */
 const cic=(x,y,r,a)=>{g.save();g.translate(x,y);g.rotate(a||0);for(let k=0;k<8;k++){g.rotate(Math.PI/4);g.fillStyle=k%2?'#a8323a':fil;g.beginPath();g.ellipse(0,-r*.62,r*.24,r*.42,0,0,7);g.fill()}g.fillStyle=au;g.beginPath();g.arc(0,0,r*.28,0,7);g.fill();g.restore()},
 yap=(x,y,a,l,c1)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c1;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-l*.36,l,0);g.quadraticCurveTo(l*.5,l*.36,0,0);g.fill();g.restore()};
 const bm=46,st=64,ny=Math.floor((h-2*bm)/st),sy=(h-2*bm)/ny;[bm,w-bm].forEach((x,q)=>{g.strokeStyle=au;g.lineWidth=2.4;g.beginPath();for(let y=bm;y<=h-bm;y+=4){const X=x+Math.sin((y-bm)/sy*Math.PI)*9;y===bm?g.moveTo(X,y):g.lineTo(X,y)}g.stroke();for(let i=0;i<=ny;i++){const y=bm+i*sy;if(i%2===0)cic(x,y,15);else{cic(x,y,9,.4)}if(i<ny){yap(x,y+sy*.5,q?2.4:.7,16,ye);yap(x,y+sy*.5,q?-.7:-2.4,16,'#8a6a34')}}});
 const nx=Math.round((w-2*bm)/st),sx=(w-2*bm)/nx;[bm,h-bm].forEach(y=>{g.strokeStyle=au;g.lineWidth=2.4;g.beginPath();g.moveTo(bm,y);g.lineTo(w-bm,y);g.stroke();for(let i=1;i<nx;i++)cic(bm+i*sx,y,i%2?10:15)});
 const im=76;g.fillStyle=au;g.fillRect(im-5,im-5,w-2*im+10,h-2*im+10);g.fillStyle=la;g.fillRect(im-2,im-2,w-2*im+4,h-2*im+4);g.fillStyle='#6b141d';g.fillRect(im+4,im+4,w-2*im-8,h-2*im-8);
 g.strokeStyle='rgba(233,200,130,.55)';g.lineWidth=1.6;g.strokeRect(im+13,im+13,w-2*im-26,h-2*im-26);
 /* v226: orta alan sade; motif yalnız kenar bordüründe */g.strokeStyle='rgba(201,162,90,.38)';g.lineWidth=1.2;g.strokeRect(im+20,im+20,w-2*im-40,h-2*im-40);{const q=g.createLinearGradient(im,0,w-im,0);q.addColorStop(0,'rgba(0,0,0,.16)');q.addColorStop(.5,'rgba(255,190,150,.05)');q.addColorStop(1,'rgba(0,0,0,.16)');g.fillStyle=q;g.fillRect(im+4,im+4,w-2*im-8,h-2*im-8)}
 /* dokuma ve hafif yıpranma */
 for(let y=0;y<h;y+=3){g.fillStyle=y%6?'rgba(0,0,0,.1)':'rgba(255,240,210,.05)';g.fillRect(0,y,w,1)}for(let i=0;i<26000;i++){g.fillStyle=i%2?'rgba(0,0,0,.09)':'rgba(255,235,200,.07)';g.fillRect(Math.random()*w,Math.random()*h,2,1)}});
 const t=tx(c);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.anisotropy=16;
 const m=new T.MeshStandardMaterial({map:t,roughness:.96,metalness:0}),yan=M('#3a0d14',.95),rg=new T.Mesh(new T.BoxGeometry(RW_,.016,RL_),[yan,yan,m,yan,yan,yan]);rg.position.set(0,.012,18.75);S.add(rg);
}
if(performance.now()-__nt>40)await __nefes(0.283);[-1,1].forEach(s=>{wall(s*HX,(H_ZW+H_ZD-2)/2,.3,H_ZD-2-H_ZW,11.5,mCream);wall(s*HX,(H_ZD+2)/2,.3,-(H_ZD+2),11.5,mCream);box(s*HX,8.35,H_ZD,.3,6.3,4,mCream);

});
if(performance.now()-__nt>40)await __nefes(0.285);wall(0,H_ZW,2*HX+.3,.3,11.5,mCream);
/* ana salon kirişleri: duvara kadar uzanır (kornişin içine girer), uçları havada kesik durmaz. Boyuna kirişler 1,5 cm aşağıda: kesişimlerde alt yüzler üst üste binip titremez */
if(performance.now()-__nt>40)await __nefes(0.288);{const n0=S.children.length;H_ZR.forEach(z=>box(0,11.05,z,2*HX-.2,.9,.8,mBeamW));H_XB.forEach(x=>box(x,11.0425,H_ZM,.7,.915,(H_LEN+.1),mBeamW));shiftNew(n0)}
/* kiriş-duvar birleşimi (v2): kirişin iki yanı, kornişin yüzüne içbükey (çeyrek daire) bir pahla açılır. Ahşap duvara keskin bir kesikle girmez, kademesiz yayılarak oturur (yanlar kornişin üst çizgisine kadar, alt taban kirişle aynı düzlemde). Kornişin yüzünde de yumuşak bir gölge halesi var */
if(performance.now()-__nt>40)await __nefes(0.291);const __nJ=S.children.length;if(performance.now()-__nt>40)await __nefes(0.293);{const RHO=.9,YB=10.587,YT=11.095,cache={};
 const wingGeo=(hw,face,sg)=>{const key=hw+'|'+face+'|'+sg;if(cache[key])return cache[key];
  const N=20,P=[[hw-.01,face-.02],[hw+RHO,face-.02]];
  for(let i=0;i<=N;i++){const d=RHO*i/N,o=RHO-Math.sqrt(Math.max(0,RHO*RHO-(RHO-d)*(RHO-d)));P.push([hw+o,face+d])}
  P.push([hw-.01,face+RHO]);
  const sh=new T.Shape();P.forEach((p,i)=>i?sh.lineTo(sg*p[0],p[1]):sh.moveTo(sg*p[0],p[1]));sh.closePath();
  const g=new T.ExtrudeGeometry(sh,{depth:YT-YB,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,YB,0);
  const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*.03);/* damar kirişteki gibi uzun aksın */
  return cache[key]=g};
 const grp=(px,pz,ry)=>{const G=new T.Group();G.position.set(px,0,pz);G.rotation.y=ry;S.add(G);return G};
 const put=(G,u,bw,face,sk)=>{if(sk)return;[-1,1].forEach(sg=>{const m=new T.Mesh(wingGeo(bw/2,face,sg),mBeamW);m.position.x=u;G.add(m)});
  /* yumuşak ahşap konsol + pirinç süs */
  const sh=new T.Shape();sh.moveTo(0,.02);sh.lineTo(1.15,.02);sh.quadraticCurveTo(1.15,-.14,.96,-.15);sh.quadraticCurveTo(.2,-.2,.14,-.82);sh.quadraticCurveTo(.12,-.95,0,-.95);sh.closePath();
  const w=bw*.72,cg=new T.ExtrudeGeometry(sh,{depth:w,bevelEnabled:true,bevelThickness:.04,bevelSize:.03,bevelSegments:3,curveSegments:16});cg.rotateY(Math.PI/2);cg.translate(u-w/2,YB,-face);
  const uv=cg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*.2);G.add(new T.Mesh(cg,mBeamW));
  const gm=M('#b8923a',.3,.85);[[1,-.19,.09],[.08,-.99,.08]].forEach(([d,y,r])=>{const b=new T.Mesh(new T.SphereGeometry(r,14,10),gm);b.position.set(u,YB+y,-face-d);G.add(b)})};
 const Gf=grp(0,0,0),Gb=grp(0,H_ZB,Math.PI);H_XB.forEach(u=>{const pa=Math.abs(u)>.05;put(Gf,u,.7,1.01,pa);put(Gb,u,.7,.86,pa)});
 [-1,1].forEach(q=>{const G=grp(q*(HX-.15),H_ZM,q*Math.PI/2);H_ZR.forEach(z=>{const d=Math.abs(z-H_ZM);put(G,(z-H_ZM)*(-q),.8,.86,d<1||Math.abs(d-H_LEN/4)<1)})})}
if(performance.now()-__nt>40)await __nefes(0.296);shiftNew(__nJ);
if(performance.now()-__nt>40)await __nefes(0.298);(()=>{const ty=23.78/* askı tepesi kiriş alt yüzünde */,py=5.0,cz0=H_ZD,AP8=[[-3,0],[-1.5,0],[1.5,0],[3,0],[0,-4],[0,-2.5],[0,2.5],[0,4]]/* [x, z farkı]: ortadaki enine kiriş ve x=0 boyuna kirişi */;
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#7d6c4c';g.fillRect(0,0,512,512);
 for(let r=0;r<8;r++)for(let q=0;q<6;q++){const cw=512/6,x=q*cw+3,y=r*64+3,gr=g.createRadialGradient(x+cw/2-3,y+29,4,x+cw/2-3,y+29,48);gr.addColorStop(0,'#fffaf0');gr.addColorStop(1,'#ffe9bd');g.fillStyle=gr;g.fillRect(x,y,cw-6,58)}
 const t=new T.CanvasTexture(c);csFix(t);t.anisotropy=8;
 const gl=new T.Mesh(new T.PlaneGeometry(6.9,9.5),new T.MeshBasicMaterial({map:t}));gl.rotation.x=Math.PI/2;gl.position.set(0,py-.084,cz0);S.add(gl);
 const body=new T.Mesh(new T.BoxGeometry(7,.08,9.6),M('#2b2118',.6,.4));body.position.set(0,py-.04,cz0);S.add(body);
 const cm=M('#8a7a55',.35,.8);
 {const bm=M('#b8923a',.3,.85),g1=new T.CylinderGeometry(.16,.2,.1,20),g2=new T.SphereGeometry(.11,16,10),g3=new T.CylinderGeometry(.045,.045,3.2,12),g4=new T.SphereGeometry(.07,12,8),g5=new T.CylinderGeometry(.045,.045,1.0,12),g6=new T.CylinderGeometry(.09,.06,.14,16);AP8.forEach(([x,dz])=>{const z=H_ZD+dz;const ad=(g,y)=>{const m=new T.Mesh(g,bm);m.position.set(x,y,z);S.add(m)};
  ad(g1,ty-.05);ad(g2,ty-.12);ad(g3,ty-1.8);ad(g4,ty-3.45);
  ad(g5,py+.7);ad(g4,py+1.25);ad(g6,py+.13)})}
 {const n=Math.round((ty-py)/.065),pts=AP8.map(([x,dz])=>[x,H_ZD+dz]);
 const im=new T.InstancedMesh(new T.TorusGeometry(.036,.01,4,8),cm,n*pts.length),m4=new T.Matrix4(),q=new T.Quaternion(),sc=new T.Vector3(1,1,1),ps=new T.Vector3(),ay=new T.Vector3(0,1,0);let id=0;
 pts.forEach(p=>{for(let k=0;k<n;k++){q.setFromAxisAngle(ay,k%2?Math.PI/2:0);ps.set(p[0],ty-.04-k*.065,p[1]);m4.compose(ps,q,sc);im.setMatrixAt(id++,m4)}});im.instanceMatrix.needsUpdate=true;im.geometry.boundingSphere=new T.Sphere(new T.Vector3(0,(ty+py)/2,H_ZD),Math.hypot(3.1,(ty-py)/2,4.2));im.frustumCulled=true;S.add(im)}
 const pl=new T.PointLight('#fff0cf',.7,30,2);pl.position.set(0,py-.6,cz0);S.add(pl);LS.push([pl,.7]);
})();

if(performance.now()-__nt>40)await __nefes(0.301);const WG={p:[],n:[],u:[],c:[],i:[],k:0},SEGS=[];
if(performance.now()-__nt>40)await __nefes(0.304);function wbox(m4,w,h,d,x,y,z){const g=new T.BoxGeometry(w,h,d*1.5);g.translate(x,y,z*1.5);const N=g.attributes.normal;
for(let q=0;q<N.count;q++){const ny=N.getY(q),nx=Math.abs(N.getX(q)),f=ny>.5?1:ny<-.5?.38:nx>.5?.68:1;WG.c.push(f,f,f)}/* pişmiş gölge: alt yüz koyu, üst yüz açık */
g.applyMatrix4(m4);const P=g.attributes.position;for(let q=0;q<P.array.length;q++){WG.p.push(P.array[q]);WG.n.push(N.array[q])}for(const a of g.attributes.uv.array)WG.u.push(a);for(const a of g.index.array)WG.i.push(a+WG.k);WG.k+=P.count}
if(performance.now()-__nt>40)await __nefes(0.306);function wround(m,len,y0,y1,d,rs,re){const rn=d*.55,sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(len,0);
if(re){sh.lineTo(len,-(d-rn));sh.absarc(len-rn,-(d-rn),rn,0,-Math.PI/2,true)}else sh.lineTo(len,-d);
if(rs){sh.lineTo(rn,-d);sh.absarc(rn,-(d-rn),rn,-Math.PI/2,-Math.PI,true)}else sh.lineTo(0,-d);
sh.closePath();const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:12});g.rotateX(-Math.PI/2);g.translate(0,y0,0);
const N=g.attributes.normal;for(let q=0;q<N.count;q++){const ny=N.getY(q),nx=Math.abs(N.getX(q)),f=ny>.5?1:ny<-.5?.38:nx>.5?.68:1;WG.c.push(f,f,f)}
g.applyMatrix4(m);const P=g.attributes.position;for(let q=0;q<P.array.length;q++){WG.p.push(P.array[q]);WG.n.push(g.attributes.normal.array[q])}for(const a of g.attributes.uv.array)WG.u.push(a);for(let q=0;q<P.count;q++)WG.i.push(q+WG.k);WG.k+=P.count}
if(performance.now()-__nt>40)await __nefes(0.309);function WallWainscoting(x1,z1,x2,z2,nx,nz,opt={}){
/* v215: yan kapı duvarlarında lambri, kanat izine girmeden sövenin dışında biter */
if(Math.abs(x1-x2)<.01&&Math.abs(Math.abs(x1)-(HX+6.85))<.6){const G=2.08,lo=Math.min(z1,z2),hi=Math.max(z1,z2),a=H_ZD-G,b=H_ZD+G;
if(lo<b-.001&&hi>a+.001){if(a-lo>.3)WallWainscoting(x1,lo,x1,a,nx,nz,opt);if(hi-b>.3)WallWainscoting(x1,b,x1,hi,nx,nz,opt);return}}
let dx=x2-x1,dz=z2-z1;if(-dz*nx+dx*nz<0){x1=x2;z1=z2;dx=-dx;dz=-dz}
const len=Math.hypot(dx,dz),m=new T.Matrix4().makeRotationY(-Math.atan2(dz,dx)).setPosition(x1,0,z1),H=opt.h||1.2,b=(w,h,d,x,y,z)=>wbox(m,w,h,d,x,y,z),c=len/2;SEGS.push({x1,z1,x2,z2,nx,nz,len,H,m});
b(len,H,.03,c,H/2,.015);                                                   // a) ana panel
if(opt.rs||opt.re){const bs=opt.bs||0,be=opt.be||0,m2=bs?m.clone().multiply(new T.Matrix4().makeTranslation(-bs,0,0)):m;[[0,.12,.0825],[.12,.17,.0675],[.17,.19,.054]].forEach(v=>wround(m2,len+bs+be,v[0],v[1],v[2],opt.rs,opt.re))}else{b(len,.12,.055,c,.06,.0275);b(len,.05,.045,c,.145,.0225);b(len,.02,.036,c,.18,.018)} // b) süpürgelik (+2.5cm, kademeli; sövye değen uçlar yuvarlak)
b(len,.05,.065,c,H-.025,.0325);b(len,.035,.05,c,H-.0675,.025);b(len,.02,.04,c,H-.095,.02); // c) taç çıta (+3.5cm, çift kademe)
const y0=.32,y1=H-.2,h=y1-y0,n=Math.max(1,Math.round(len/(opt.cw||1.2))),g=.16,w=(len-g*(n+1))/n,ym=(y0+y1)/2;
if(w>.25){for(let i=0;i<n;i++){const cx=g+w/2+i*(w+g);                      // d) kabartmalı kasetler (+2cm) + ince iç çıta
b(w,.045,.02,cx,y0+.0225,.04);b(w,.045,.02,cx,y1-.0225,.04);b(.045,h-.09,.02,cx-w/2+.0225,ym,.04);b(.045,h-.09,.02,cx+w/2-.0225,ym,.04);
const iw=w-.16,ih=h-.16;b(iw,.018,.012,cx,y0+.08,.036);b(iw,.018,.012,cx,y1-.08,.036);b(.018,ih-.036,.012,cx-iw/2,ym,.036);b(.018,ih-.036,.012,cx+iw/2,ym,.036)}}
if(len>.5){const sk=opt.sk||[],nr=(ex,ez)=>sk.some(p=>Math.abs(p[0]-ex)<.01&&Math.abs(p[1]-ez)<.01);if(!nr(x1,z1))b(.06,H-.38,.02,.04,(.2+H-.18)/2,.04);if(!nr(x1+dx,z1+dz))b(.06,H-.38,.02,len-.04,(.2+H-.18)/2,.04)}} // kapı/geçiş kenarlarında temiz pervaz
if(performance.now()-__nt>40)await __nefes(0.312);const WS=WallWainscoting;if(performance.now()-__nt>40)await __nefes(0.314);const PZ=H_PUL.map(u=>H_ZM+u);
if(performance.now()-__nt>40)await __nefes(0.317);WS(-2.2,11.6,-2.2,26,1,0,{sk:[[-2.2,11.6]]});if(performance.now()-__nt>40)await __nefes(0.319);WS(2.2,11.6,2.2,26,-1,0,{sk:[[2.2,11.6]]});if(performance.now()-__nt>40)await __nefes(0.322);WS(-2.2,26,2.2,26,0,-1);if(performance.now()-__nt>40)await __nefes(0.325);WS(-2.2,11.6,-1.51,11.6,0,1,{sk:[[-2.2,11.6],[-1.51,11.6]]});if(performance.now()-__nt>40)await __nefes(0.327);WS(1.51,11.6,2.2,11.6,0,1,{sk:[[1.51,11.6],[2.2,11.6]]});if(performance.now()-__nt>40)await __nefes(0.330);WS(-9,9.85,-1.335,9.85,0,-1);if(performance.now()-__nt>40)await __nefes(0.332);WS(1.335,9.85,9,9.85,0,-1);
if(performance.now()-__nt>40)await __nefes(0.335);WS(-9,0,-9,10,1,0);
if(performance.now()-__nt>40)await __nefes(0.338);WS(-9,.15,-3.5,.15,0,1);if(performance.now()-__nt>40)await __nefes(0.340);WS(3.5,.15,9,.15,0,1);if(performance.now()-__nt>40)await __nefes(0.343);WS(-(HX+6.85),-.15,-3.5,-.15,0,-1);if(performance.now()-__nt>40)await __nefes(0.346);WS(3.5,-.15,HX+6.85,-.15,0,-1);
if(performance.now()-__nt>40)await __nefes(0.348);WS(-(HX+6.85),H_ZD+2,-(HX+6.85),-.15,1,0);if(performance.now()-__nt>40)await __nefes(0.351);WS(-(HX+6.85),H_ZW-6.85,-(HX+6.85),H_ZD-2,1,0);if(performance.now()-__nt>40)await __nefes(0.353);WS(HX+6.85,H_ZD+2,HX+6.85,-.15,-1,0);if(performance.now()-__nt>40)await __nefes(0.356);WS(HX+6.85,H_ZW-6.85,HX+6.85,H_ZD-2,-1,0);if(performance.now()-__nt>40)await __nefes(0.359);WS(-(HX+6.85),H_ZW-6.85,HX+6.85,H_ZW-6.85,0,1);/* v82: karşı duvar revağın dış duvarına taşındı */
/* duvar uçlarına (kapı/geçiş yanları) lambri, süpürgelik ve taç çıtası dönüşü: çıtalar duvarın ucunu sararak kapanır */
if(performance.now()-__nt>40)await __nefes(0.361);(function(){const T0=.3;
 SEGS.forEach((a,ia)=>{[[0,a.x1,a.z1],[1,a.x2,a.z2]].forEach(([end,ex,ez])=>{
  if(ex>8.9&&ex<9.1)return;                                           /* doğu duvarına yaslanan uç */
  if(Math.abs(ex)<2.6&&ez>9.5&&ez<12.5)return;                       /* ana kapı bölgesi kendi çıtalarına sahip */
  if(Math.hypot(Math.abs(ex)-HX,ez-H_ZD)<2.6||Math.hypot(Math.abs(ex)-(HX+6.85),ez-H_ZD)<2.6)return;                    /* yan kapılar: kanatlar çıtaya takılmasın */
  let joined=false;SEGS.forEach((b,ib)=>{if(ib===ia)return;[[b.x1,b.z1],[b.x2,b.z2]].forEach(q=>{if(Math.hypot(ex-q[0],ez-q[1])<.4&&a.nx*b.nx+a.nz*b.nz>-.9)joined=true})});
  if(joined)return;
  const sg=end?1:-1,xe=end?a.len:0,H=a.H,rb=(p,h,y,f)=>{const dp=(f+T0)/1.5;wbox(a.m,p,h,dp,xe+sg*(p/2-.002),y,((f-T0)/2)/1.5)};
  rb(.045,H,H/2,.045);
  [[.0825,.12,.06],[.0675,.05,.145],[.054,.02,.18],[.0975,.05,H-.025],[.075,.035,H-.0675],[.06,.02,H-.095]].forEach(v=>rb(v[0],v[1],v[2],v[0]))})})})();
if(performance.now()-__nt>40)await __nefes(0.364);{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(WG.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(WG.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(WG.u,2));g.setAttribute('color',new T.Float32BufferAttribute(WG.c,3));g.setIndex(WG.i);S.add(new T.Mesh(g,M('#290A0D',.7,.02,{vertexColors:true})))}
/* bordo lambri L dönüşlerinde yumuşak köşeler: iç köşelerde kavisli dolgu, kemer yanındaki dış köşelerde çeyrek yuvarlak; profil kademeleri düz çıtalarla aynı */
if(performance.now()-__nt>40)await __nefes(0.366);{try{const mC=M('#290A0D',.7,.02,{vertexColors:true,side:T.DoubleSide}),H=1.2,PCS=[[.045,0,H],[.0825,0,.12],[.0675,.12,.17],[.054,.17,.19],[.0975,H-.05,H],[.075,H-.085,H-.05],[.06,H-.105,H-.085]],Fo=.0975+.08;
const mk=(pts,y0,y1,ox,oz,sx,sz)=>{const sh=new T.Shape();pts.forEach((p,i)=>{const X=ox+sx*p[0],Z=oz+sz*p[1];if(i)sh.lineTo(X,-Z);else sh.moveTo(X,-Z)});
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,y0,0);
 const N=g.attributes.normal,P=g.attributes.position,c=[];for(let i=0;i<P.count;i++){const f=Math.abs(N.getY(i))>.5?(P.getY(i)>(y0+y1)/2?1:.38):1;c.push(f,f,f)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));S.add(new T.Mesh(g,mC))};
const concave=(ox,oz,sx,sz)=>PCS.forEach(([d,y0,y1])=>{const R=Fo-d,pts=[[0,0],[Fo,0],[Fo,d]];for(let i=1;i<=18;i++){const a=-Math.PI/2-Math.PI/2*i/18;pts.push([Fo+R*Math.cos(a),Fo+R*Math.sin(a)])}pts.push([0,Fo]);mk(pts,y0,y1,ox,oz,sx,sz)});

concave(-2.2,11.6,1,1);concave(2.2,11.6,-1,1);
/* kapı yanında çıtanın yumuşak bitişi: katmanlı profil, duvara değmeden dikey oval bordo çıtayla kapanır (başı ve sonu yuvarlak) */
const mR=M('#290A0D',.7,.02),rr=.05,ry0=rr,ry1=H-rr,rCy=new T.CylinderGeometry(rr,rr,ry1-ry0,28),rSp=new T.SphereGeometry(rr,28,16);[[-1.39,9.8],[1.39,9.8]].forEach(([x,z])=>{const c=new T.Mesh(rCy,mR);c.position.set(x,(ry0+ry1)/2,z);S.add(c);[ry0,ry1].forEach(y=>{const b=new T.Mesh(rSp,mR);b.position.set(x,y,z);S.add(b)})})}catch(e){console.error('yumuşak köşeler:',e)}}
if(performance.now()-__nt>40)await __nefes(0.369);const amb=new T.AmbientLight('#ffe9cf',.2),hemi=new T.HemisphereLight('#fff1dd','#6a4a30',.14),sun=new T.DirectionalLight('#ffedd5',.3);if(performance.now()-__nt>40)await __nefes(0.372);sun.position.set(10,20,10);if(performance.now()-__nt>40)await __nefes(0.374);S.add(amb,hemi,sun);
if(performance.now()-__nt>40)await __nefes(0.377);[[0,3.8,20,.5],[0,3.8,13,.5],[0,5.4,5,.45],[-5,5.4,5,.4],[5,5.4,5,.4]].forEach(a=>{const l=new T.PointLight('#ffd9a0',a[3]*.7,16,2);l.position.set(a[0],a[1],a[2]);S.add(l);LS.push([l,a[3]*.7])});
if(performance.now()-__nt>40)await __nefes(0.380);const spot=new T.SpotLight('#ffe2b0',0,18,.6,.6,2);if(performance.now()-__nt>40)await __nefes(0.382);S.add(spot,spot.target);
if(performance.now()-__nt>40)await __nefes(0.385);const doors=[],picks=[],rings=[];

if(performance.now()-__nt>40)await __nefes(0.387);function mkPortal(x,z){
const G=new T.Group();G.userData.portal=1;const mSoft=M('#e9e1d0',.85,0),mW=mCream,mT=M('#442819',.66,.05),mD=M('#1b2022',.12,.55),mG=new T.MeshStandardMaterial({color:'#b9d6dc',roughness:.9,metalness:0,transparent:true/* v237: 1 yazılınca three.js saydam saymıyordu */,opacity:.26,side:2,depthWrite:false});
G.position.set(x,0,z);S.add(G);window.__mT=mT;
const bx=(w,h,dp,m,px,py,pz=0,p=G)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,dp),m);o.position.set(px,py,pz);p.add(o);return o};
const ar=(r1,r2,dp,m,ys,p0,pL,p=G)=>{const h=dp/2,lg=new T.Mesh(new T.LatheGeometry([new T.Vector2(r1,-h),new T.Vector2(r2,-h),new T.Vector2(r2,h),new T.Vector2(r1,h),new T.Vector2(r1,-h)],64,p0,pL),m);lg.rotation.x=-Math.PI/2;lg.position.y=ys;p.add(lg);return lg};
const wD=.64,r={x1:x-wD,x2:x+wD,z1:z-.22,z2:z+.22},d={x,z,nx:0,nz:1,o:0,vel:0,dir:-1,force:0,L:[],r,col:{...r},op:0},wC=[];
const cv=document.createElement('canvas');cv.width=cv.height=512;const ctx=cv.getContext('2d'),tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=T.RepeatWrapping;tx.repeat.x=-1;tx.offset.x=1;wC.push({x:ctx,t:tx});
W.push(d.col);window.setPortalSign=(a,b)=>wC.forEach(({x,t})=>{x.fillStyle='#eae8e0';x.fillRect(0,0,512,512);x.fillStyle='#9c4430';x.textAlign='center';x.textBaseline='middle';x.font='900 112px Georgia,serif';x.fillText((a||'ANI').toLocaleUpperCase('tr'),256,175,450);x.fillText((b||'MÜZESİ').toLocaleUpperCase('tr'),256,335,450);t.needsUpdate=true});
[-1,1].forEach(q=>{
  W.push({x1:x+q*.70-(q<0?1.34:0),x2:x+q*.70+(q>0?1.34:0),z1:z-.15,z2:z+1.62});
  [[.93,8.28,.30,paper(),q*1.785,4.14,1.45],[.15,2.05,1.40,mW,q*1.395,1.025,.65],[.42,.66,.056,mT,q*1.01,.33,0],[.24,.10,.056,mT,q*.78,.05,0],[.42,.10,.056,mT,q*1.01,.71,0],[.21,1.38,.62,mSoft,q*.175,4.71,1.91]].forEach(v=>bx(...v));
  const dl=new T.Mesh(new T.CircleGeometry(.062,24),mD);dl.rotation.x=Math.PI/2;dl.position.set(q*.175,4.018,1.98);G.add(dl);
  const ws=new T.Shape();ws.moveTo(q*.28,2.22);ws.absarc(q*1.12,2.22,.84,q>0?Math.PI:0,1.5*Math.PI,q<0);ws.lineTo(q*1.12,1.38);ws.lineTo(q*.28,1.38);ws.closePath();
  const wg=new T.ExtrudeGeometry(ws,{depth:1.38,bevelEnabled:0,curveSegments:48});wg.rotateX(Math.PI/2);const wm=new T.Mesh(wg,mSoft);wm.position.y=5.40;G.add(wm);
  const sf=new T.Mesh(new T.CylinderGeometry(.842,.842,1.36,48,1,1,q>0?Math.PI:.5*Math.PI,Math.PI/2),new T.MeshStandardMaterial({map:tx,roughness:.72,side:T.BackSide}));sf.position.set(q*1.12,4.71,2.22);G.add(sf);
  
});
setPortalSign('ANI','MÜZESİ');

{
const mBeamL=new T.ShaderMaterial({uniforms:{o:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
vertexShader:'varying float h;varying vec3 n,v;void main(){h=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',
fragmentShader:'uniform float o;varying float h;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(1.,.82,.56,o*e*h*h);}'}),mEye=new T.MeshBasicMaterial({color:'#8a7a60'}),dim=new T.Color('#8a7a60'),lit=new T.Color('#fff0cc'),here=new T.Vector3(x,2,z+2);
[-1,1].forEach(q=>{
 /* çift kademeli çerçeve çıtası */
 [[.58,.024,.03,q*.31,5.43],[.58,.024,.03,q*.31,3.99],[.024,1.464,.03,q*.588,4.71],[.016,1.42,.03,q*.04,4.71]].forEach(v=>bx(v[0],v[1],v[2],mSoft,v[3],v[4],1.60+v[2]/2));
 const eye=new T.Mesh(new T.CircleGeometry(.06,24),mEye);eye.rotation.x=Math.PI/2;eye.position.set(q*.175,4.012,1.98);G.add(eye);(window.__goz||(window.__goz=[])).push(eye);
 const cone=new T.Mesh(new T.CylinderGeometry(.055,.36,1.8,24,1,true),mBeamL);cone.position.set(q*.175,3.11,1.98);G.add(cone);
 cone.onBeforeRender=(r,sc,cam)=>{const k=Math.max(0,Math.min(1,(20-cam.position.distanceTo(here))/7));mBeamL.k=(mBeamL.k||0)+(k-(mBeamL.k||0))*.02;mBeamL.uniforms.o.value=.55*mBeamL.k;mEye.color.copy(dim).lerp(lit,mBeamL.k)}})}
const cp=new T.Shape();cp.moveTo(-1.32,2.05);cp.absarc(0,2.05,1.32,Math.PI,0,true);cp.lineTo(1.32,3.37);cp.lineTo(-1.32,3.37);cp.closePath();const cpG=new T.ExtrudeGeometry(cp,{depth:.15,bevelEnabled:0,curveSegments:64});cpG.translate(0,0,-.15);G.add(new T.Mesh(cpG,paper()));
const sp=new T.Shape();sp.moveTo(-1.32,2.05);sp.absarc(0,2.05,1.32,Math.PI,0,true);sp.lineTo(1.32,8.28);sp.lineTo(-1.32,8.28);sp.closePath();const spG=new T.ExtrudeGeometry(sp,{depth:.30,bevelEnabled:0,curveSegments:64});spG.translate(0,0,1.30);G.add(new T.Mesh(spG,paper()));
ar(1.317,1.47,1.40,mW,2.05,-Math.PI/2,Math.PI).position.z=.65;ar(.60,.66,.24,mT,2.05,-Math.PI/2,Math.PI);
[-1,1].forEach(q=>{bx(.10,2.05,.26,mT,q*1.27,1.025,0);bx(.06,2.05,.24,mT,q*.63,1.025,0);const sg=new T.Mesh(new T.PlaneGeometry(.56,2.05),mG);sg.position.set(q*.94,1.025,0);G.add(sg)});
ar(1.22,1.314,.26,mT,2.05,-Math.PI/2,Math.PI);const ug=new T.Mesh(new T.RingGeometry(.66,1.22,48,1,0,Math.PI),mG);ug.position.set(0,2.05,0);G.add(ug);
bx(1.20,.052,.24,mT,0,2.05,0);bx(1.20,.014,.246,mW,0,2.05,0);
const fg=new T.Mesh(new T.CircleGeometry(.60,48,0,Math.PI),mG);fg.position.set(0,2.05,0);G.add(fg);
const mLed=new T.MeshBasicMaterial({color:'#ff5a36'});d.led=mLed;
[-1,1].forEach(f=>{bx(.16,.038,.022,mD,0,2.05,f*.126);bx(.08,.018,.024,new T.MeshBasicMaterial({color:'#090b0c'}),-.018,2.05,f*.127);const ld=new T.Mesh(new T.SphereGeometry(.008,12,12),mLed);ld.position.set(.052,2.05,f*.135);G.add(ld)});
const sL=new T.PointLight(0xff5a36,.35,2.4);sL.position.set(0,2.01,0);G.add(sL);d.sL=sL;
[-1,1].forEach(s=>{
  const lg=new T.Group(),dir=-s,wL=.595,dh=2.02,cx=dir*wL/2,iw=wL-.20;lg.position.set(s*.597,0,0);G.add(lg);
  bx(.10,dh,.056,mT,dir*.05,dh/2,0,lg);bx(.10,dh,.056,mT,dir*(wL-.05),dh/2,0,lg);
  bx(iw,.18,.056,mT,cx,.09,0,lg);bx(iw,.12,.056,mT,cx,dh-.06,0,lg);
  [-1,1].forEach(q=>{bx(.024,dh-.30,.064,mW,cx+q*(iw/2-.012),1.03,0,lg);bx(iw,.024,.064,mW,cx,q>0?dh-.132:.192,0,lg)});
  const gp=new T.Mesh(new T.PlaneGeometry(iw-.048,dh-.348),mG);gp.position.set(cx,1.03,0);lg.add(gp);
  const hnG=new T.CylinderGeometry(.011,.011,.095,12);[.28,1.01,1.74].forEach(hy=>[-1,1].forEach(f=>{const hn=new T.Mesh(hnG,mD);hn.position.set(0,hy,f*.03);lg.add(hn);bx(.036,.085,.006,mD,dir*.018,hy,f*.029,lg);bx(.006,.085,.032,mD,s*.599,hy,f*.029,G)}));
  [-1,1].forEach(f=>{bx(.024,.16,.008,mD,dir*(wL-.052),1.00,f*.032,lg);bx(.09,.016,.016,mD,dir*(wL-.09),1.035,f*.048,lg)});
  d.L.push(lg);gp.userData={k:'door',i:doors.length};picks.push(gp);
});
doors.push(d);
}
if(performance.now()-__nt>40)await __nefes(0.390);mkPortal(0,10);

/* giriş kapısı oyuğu (koridor tarafı): iç yüzler ahşap kaplı + ahşap süpürgelik; ön yüzde kapı çevresinde tek gövdeli bordo profil */
if(performance.now()-__nt>40)await __nefes(0.393);try{const ZF=11.6,ZB=10.13,grain=()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#ededed';g.fillRect(0,0,512,512);
  let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let x=0;x<512;){const w=40+rnd()*70,k=Math.floor(222+rnd()*26);g.fillStyle='rgb('+k+','+k+','+k+')';g.fillRect(x,0,w,512);x+=w}
  for(let i=0;i<520;i++){const p=rnd()*512,w=.5+rnd()*1.6,dark=rnd()<.6,ph=rnd()*6.28,am=.3+rnd()*1.1,fq=.004+rnd()*.01,a=.05+rnd()*.15;
   g.strokeStyle=dark?'rgba(80,72,64,'+a+')':'rgba(255,255,255,'+(a*1.4)+')';g.lineWidth=w;g.beginPath();for(let u=0;u<=512;u+=8)g.lineTo(p+Math.sin(u*fq*6.28+ph)*am,u);g.stroke()}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;csFix(t);
  const d=g.getImageData(0,0,512,512).data;let sm=0;const lin=!!(t.encoding===T.sRGBEncoding||(T.SRGBColorSpace&&t.colorSpace===T.SRGBColorSpace));for(let q=0;q<d.length;q+=4){const v=d[q]/255;sm+=lin?Math.pow(v,2.2):v}
  return [t,sm/(d.length/4)]},gT=grain(),dm=window.__mT||new T.MeshStandardMaterial({color:'#442819',roughness:.66,metalness:.05}),wm=(rx,ry)=>{const m=dm.clone(),t=gT[0].clone();t.needsUpdate=true;t.repeat.set(rx,ry);m.map=t;m.color.copy(dm.color).multiplyScalar(1/gT[1]);m.side=T.DoubleSide;return m},mW2=wm(3,1),mWA=wm(6,1),mSk=(()=>{const m=dm.clone();m.side=T.DoubleSide;return m})(),skr=(()=>{const t=.035,h=.13,r=.015,sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(t,0);sh.lineTo(t,h-r);sh.quadraticCurveTo(t,h,t-r,h);sh.lineTo(r,h);sh.quadraticCurveTo(0,h,0,h-r);sh.closePath();return sh})(),mB2=M('#290A0D',.7,.02,{side:T.DoubleSide}),bx2=(w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);S.add(o);return o},ar2=(r1,r2,dp,m,z)=>{const h=dp/2,lg=new T.Mesh(new T.LatheGeometry([new T.Vector2(r1,-h),new T.Vector2(r2,-h),new T.Vector2(r2,h),new T.Vector2(r1,h),new T.Vector2(r1,-h)],64,-Math.PI/2,Math.PI),m);lg.rotation.x=-Math.PI/2;lg.position.set(0,2.05,z);S.add(lg)};
 const DF=.065,RN=.0125,ZT=ZF+DF,L2=ZT-ZB-RN,zc2=(ZB+ZT-RN)/2;   /* ahşap kaplama ön sövenin ön yüzüne kadar gelir; ucu yarım yuvarlak */
 ar2(1.295,1.32,L2,mWA,zc2);
 {const nz=ZT-RN;[-1,1].forEach(q=>{const c=new T.Mesh(new T.CylinderGeometry(RN,RN,2.05,16),mW2);c.position.set(q*1.3075,1.025,nz);S.add(c)});const t=new T.Mesh(new T.TorusGeometry(1.3075,RN,12,64,Math.PI),mWA);t.position.set(0,2.05,nz);S.add(t)}                                                   /* kemer içi ahşap kaplama */
 [-1,1].forEach(q=>{bx2(.025,2.05,L2,mW2,q*1.3075,1.025,zc2);                  /* yan yüzler ahşap kaplama */
  {const tt=.035,hh=.13,rr=.015,x0=-.04,y0=-.034,R=tt-x0,K=1,zc=(ZF+.0825)-R*K,sk2=new T.Shape();   /* kapı ucu: kısa kavis; koridor ucu: yükseklik düşmeden planda yuvarlak (bullnose) bitiş */
  sk2.moveTo(x0,y0);sk2.lineTo(tt,y0);sk2.lineTo(tt,hh-rr);sk2.quadraticCurveTo(tt,hh,tt-rr,hh);sk2.lineTo(x0,hh);sk2.closePath();
  {const bt=.03,g=new T.ExtrudeGeometry(sk2,{depth:(zc+bt-ZB)-2*bt,bevelEnabled:true,bevelThickness:bt,bevelSize:bt,bevelOffset:-bt,bevelSegments:8,curveSegments:10}),o=new T.Mesh(g,mSk);o.scale.x=-q;o.position.set(q*1.295,0,ZB+bt);S.add(o)}
  {const pr=[[0,y0],[R,y0],[R,hh-rr]];for(let i=1;i<=6;i++){const an=i/6*Math.PI/2;pr.push([R-rr+rr*Math.cos(an),hh-rr+rr*Math.sin(an)])}pr.push([0,hh]);
   const g=new T.LatheGeometry(pr.map(p=>new T.Vector2(p[0],p[1])),28,0,Math.PI/2);g.scale(1,1,K);g.translate(x0,0,zc);const o=new T.Mesh(g,mSk);o.scale.x=-q;o.position.set(q*1.295,0,0);S.add(o)}}  /* oyukta düz ahşap süpürgelik (üstü yuvarlak) */
 });
 /* kapı çevresi profili: ayaklar + kemer TEK gövde; ayaklar lambri üst çıtasına tek, yumuşak kavisle akar */
 const cas=(rout,dp)=>{const rin=1.32,sh=new T.Shape();
  sh.moveTo(rin,0);sh.lineTo(rout,0);sh.lineTo(rout,2.05);sh.absarc(0,2.05,rout,0,Math.PI,false);sh.lineTo(-rout,0);sh.lineTo(-rin,0);sh.lineTo(-rin,2.05);sh.absarc(0,2.05,rin,Math.PI,0,true);sh.closePath();
  const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:dp,bevelEnabled:false,curveSegments:48}),mB2);o.position.z=ZF;S.add(o)};
 cas(1.51,.05);cas(1.49,.058);cas(1.44,.065);
}catch(e){console.error('kapı oyuğu:',e)}

/* v65: yan kapılar yenilendi: taş portal (görsel 1) + içinde ahşap kemerli, demir işlemeli kapı (görsel 2) */
if(performance.now()-__nt>40)await __nefes(0.395);{

/* v66: yan kapılar ve portal yeniden yapıldı: kırık krem dokulu sıvalı taş, koridor kapısı renginde ahşap, 2 kanatlı (tek kanat açılır) kapı, %20 daha yüksek portal */
const uvm=(g,w,h,d)=>{const uv=g.attributes.uv,dm=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const k=f*4+i;uv.setXY(k,uv.getX(k)*dm[f][0],uv.getY(k)*dm[f][1])}};
/* 2 kanattan biri: menteşe x=0, kanat x=0..w, y=0..h. Çerçeve, orta kuşak, üstte demir işlemeli pano, altta kabartmalı pano; hepsi gövdeye oturur */
/* v180: düz renkli (dokusuz) malzemeler: telefonda doku yüklenemese de kapı siyah kalmaz */
const P180=(c,r,mt)=>new T.MeshStandardMaterial({color:c,roughness:r||.75,metalness:mt||0,emissive:c,emissiveIntensity:.04});
/* v182: yan kapılar: ahşap %20 koyu (#4e2f1b→#3e2616, #3c2314→#301c10); cam buzlu/süt gibi (içerisi seçilmez); portal taşı kırık açık krem dokulu sıva */

/* sade mermerimsi krem: yumuşak bulutlar + birkaç silik damar; kenarda kullanılan cv/tx yolu (bordürle aynı) */
const MB182=(base,seed)=>{/* v184: yan kapı portalı: nokta/leke dokusu kaldırıldı, düz taş rengi */
 return new T.MeshStandardMaterial({color:base,roughness:.95,metalness:0,emissive:base,emissiveIntensity:.02,side:2})};

const D180={g:P180('#3e2616',.6),gd:P180('#301c10',.6),gl:(()=>{const g=new T.MeshStandardMaterial({color:'#d9e3e1',roughness:.3,metalness:0,transparent:true,opacity:.18,side:2,depthWrite:false});return g})(),in:null,br:P180('#8d7440',.4,.7),st:MB182('#b09a74',51),lt:MB182('#cdbb97',52),dk:MB182('#957e59',53),bd:P180('#3a1014',.7)};D180.in=D180.gl;
const hCy=new T.CylinderGeometry(.024,.024,.058,12),hSp=new T.SphereGeometry(.022,10,8),hVd=new T.SphereGeometry(.009,8,6),dPl=new T.BoxGeometry(.07,.18,.012);
window.leaf3=function(w,h){const g=new T.Group(),gls=[];
 const B=(x,y,z,bw,bh,bd,m)=>{const o=new T.Mesh(new T.BoxGeometry(bw,bh,bd),m||D180.g);o.position.set(x,y,z);g.add(o);return o};
 const sw=.17,br=.5,tr=.18,ih=h-br-tr;
 gls.push(B(w/2,br+ih/2,0,w-2*sw+.03,ih+.03,.03,D180.gl));/* v245: cam kenarı çerçeve yüzüyle aynı düzlemdeydi; 1,5 cm çerçevenin içine girer */
 [sw/2,w-sw/2].forEach(x=>B(x,h/2,0,sw,h,.11));B(w/2,br/2,0,w,br,.1);B(w/2,h-tr/2,0,w,tr,.1);
 [.42,h/2,h-.42].forEach(y=>[-1,1].forEach(q=>{ /* v215: boğumlu pirinç menteşe: 3 boğum, topuz başlar, kanat plakası ve vidalar */
 const P=(ge,px,py,pz)=>{const o=new T.Mesh(ge,D180.br);o.position.set(px,py,pz);g.add(o)};
 [-.062,0,.062].forEach(dy=>P(hCy,0,y+dy,q*.07));
 [-.1,.1].forEach(dy=>P(hSp,0,y+dy,q*.07));
 B(.052,y,q*.06,.09,.18,.012,D180.br);
 [-.055,.055].forEach(dy=>P(hVd,.065,y+dy,q*.067))}));/* v207: 3 menteşe */B(w/2,br+ih/2,0,.05,ih,.07);for(let i=1;i<5;i++)B(w/2,br+ih*i/5,0,w-2*sw,.05,.07);
 [-1,1].forEach(s=>{B(w/2,br/2,s*.058,w-2*sw,br-.2,.02,D180.gd);B(w-.09,1.9,s*.065,.05,.42,.03,D180.br);B(w-.16,1.9,s*.095,.18,.035,.035,D180.br)});
 return[g,gls]};
/* iki kanatlı kapı, yalnızca s=+1 kanadı açılır; diğeri sabit */
window.mkDoor2=function(x,z,rot,h,hw){const G=new T.Group();G.userData.noMap=1;G.position.set(x,0,z);G.rotation.y=rot;S.add(G);
 const r={x1:x-.15,x2:x+.15,z1:z-hw,z2:z+hw},d={x,z,nx:Math.sin(rot),nz:Math.cos(rot),vel:0,dir:-1,o:0,force:false,L:[],r,col:{...r},op:false},idx=doors.length;W.push(d.col);
 [-1,1].forEach(s=>{const[g,gls]=leaf3(hw-.1,h);g.position.x=s*(hw-.09);g.scale.x=-s;G.add(g);gls.forEach(p=>{p.userData={k:'door',i:idx};picks.push(p)});d.L.push(g);/* v207: ahşap dikme (menteşe tarafı), kanat duvar/bordo lambriden 5 cm içeride döner */const fj=new T.Mesh(new T.BoxGeometry(.1,h,.11),D180.g);fj.position.set(s*(hw-.045),h/2,0);G.add(fj);
 [.42,h/2,h-.42].forEach(y=>[-1,1].forEach(q=>{const p=new T.Mesh(dPl,D180.br);p.position.set(s*(hw-.05),y,q*.059);G.add(p)}))});
 /* v207: açık kanat sert engel: iki yönde de kanat izi (kapı eksenine dik, dikmenin hizasında) */
 [-1,1].forEach(s=>W.push(Math.abs(Math.sin(rot))>.5?{x1:x-2,x2:x+2,z1:z+s*(hw-.09)-.07,z2:z+s*(hw-.09)+.07}:{x1:x+s*(hw-.09)-.07,x2:x+s*(hw-.09)+.07,z1:z-2,z2:z+2}));
 d.far={x1:9e3,x2:9e3,z1:9e3,z2:9e3};
 doors.push(d)};
const P3B=new Map(),P3T=new Map(),P3S=new T.SphereGeometry(1,10,8);let P3F=null;
window.portal3=function(s){const G=new T.Group();G.userData.noMap=1;G.position.set(s*(HX-.15),0,H_ZD);G.rotation.y=-s*Math.PI/2;S.add(G);
 const{g:gr,br,st,lt,dk,bd}=D180,Ro=2,Hs=5.5,cx0=3.9;
 const add=(ge,m,x,y,z)=>{const o=new T.Mesh(ge,m);o.position.set(x,y,z);G.add(o);return o};
 /* bx: x merkez, alt y, arka z -> parçalar birbirine tam oturur */
 const bx=(x,y0,w,h,d,m,z0)=>{const k=w+','+h+','+d;let bg=P3B.get(k);if(!bg){bg=new T.BoxGeometry(w,h,d);uvm(bg,w,h,d);P3B.set(k,bg)}return add(bg,m||st,x,y0+h/2,(z0||0)+d/2)};
 const ex=(sh,d,m,y,z)=>add(new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:48}),m,0,y||0,z||0);
 const tor=(R,t,m,x,y,z,flat,arc)=>{const k=R+','+t+','+(arc||Math.PI*2);let tg=P3T.get(k);if(!tg)P3T.set(k,tg=new T.TorusGeometry(R,t,8,48,arc||Math.PI*2));const o=add(tg,m,x,y,z);if(flat)o.rotation.x=Math.PI/2;return o};
 const ball=(x,y,z,r,m,sx,sy,sz)=>{const o=add(P3S,m||lt,x,y,z);o.scale.set(r*(sx||1),r*(sy||1),r*(sz||.6));return o};
 /* arka duvar levhası, kemer boşluklu */
 {const sh=new T.Shape();const Rg=Ro+.195;/* v245: iç yüzü söve taşıyla aynı düzlemde titriyordu; taşın arkasına çekildi */sh.moveTo(-5,0);sh.lineTo(-Rg,0);sh.lineTo(-Rg,Hs);sh.absarc(0,Hs,Rg,Math.PI,0,true);sh.lineTo(Rg,0);sh.lineTo(5,0);sh.lineTo(5,9.4);sh.lineTo(-5,9.4);sh.closePath();ex(sh,.2,st)}
 /* kemer: üç kademeli bant + boncuk dizisi + kilit taşı */
 [[Ro,2.2,.34,lt],[2.2,2.38,.42,st],[2.38,2.54,.5,lt]].forEach(([a,b,d,m])=>{const sh=new T.Shape();sh.moveTo(-b,0);sh.lineTo(-b,Hs);sh.absarc(0,Hs,b,Math.PI,0,true);sh.lineTo(b,0);sh.lineTo(a,0);sh.lineTo(a,Hs);sh.absarc(0,Hs,a,0,Math.PI,false);sh.lineTo(-a,0);sh.closePath();ex(sh,d,m)});
 for(let i=1;i<28;i++){const a=Math.PI*i/28;ball(Math.cos(a)*2.29,Hs+Math.sin(a)*2.29,.43,.055)}
 bx(0,Hs+1.9,.44,.85,.68,lt);bx(0,Hs+2.7,.62,.14,.74,lt);tor(.11,.035,dk,0,Hs+2.3,.7);
 [-1,1].forEach(q=>{bx(q*2.27,Hs-.3,.66,.14,.56,dk);bx(q*2.27,Hs-.16,.74,.16,.62,lt);
  /* kemer köşeliği madalyonu, levhaya gömülü */
  [[.33,.065,lt],[.18,.04,dk]].forEach(([R,t,m])=>tor(R,t,m,q*2.55,8.35,.2));ball(q*2.55,8.35,.2,.11)});
 /* kaide + yivli sütun çiftleri */
 [-1,1].forEach(q=>{const cx=q*cx0;
  bx(cx,0,2.2,.25,1.1,lt);bx(cx,.25,2.02,1.5,.98,st);bx(cx,1.75,2.2,.25,1.1,lt);
  [-.55,.55].forEach(o=>{const x=cx+o,z=.62;
   bx(x,.45,.72,1.05,.04,dk,.97);bx(x,.55,.52,.85,.03,lt,1);
   bx(x,2,.62,7.4,.14,st,.18);
   bx(x,2,.82,.14,.8,lt,z-.4);tor(.34,.08,lt,x,2.2,z,1);tor(.31,.05,br,x,2.33,z,1);
   /* v243: 20 ince yiv → 12 geniş, yumuşak yiv (uzakta titremesin) */if(!P3F){const c=new T.CylinderGeometry(.25,.3,5.8,96,1,true),p=c.attributes.position;for(let i=0;i<p.count;i++){const vx=p.getX(i),vz=p.getZ(i),f=1-.075*(.5-.5*Math.cos(12*Math.atan2(vz,vx)));p.setX(i,vx*f);p.setZ(i,vz*f)}c.computeVertexNormals();{const uv=c.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*1.76,uv.getY(i)*5.8)}P3F=c}add(P3F,st,x,5.25,z);
   tor(.26,.045,br,x,8.15,z,1);
   add(new T.CylinderGeometry(.4,.25,.72,32),lt,x,8.51,z);
   for(let i=0;i<8;i++){const a=i*Math.PI/4;[[.27,8.36,0],[.31,8.56,Math.PI/8]].forEach(([r,y,da])=>{const l=ball(x+Math.cos(a+da)*r,y,z+Math.sin(a+da)*r,1,dk,.08,.19,.05);l.rotation.y=Math.PI/2-a-da})}
   [-1,1].forEach(a=>[-1,1].forEach(b=>{const v=tor(.075,.035,lt,x+a*.29,8.78,z+b*.29);v.rotation.y=a*b*Math.PI/4}));
   bx(x,8.86,.84,.14,.84,lt,z-.42);bx(x,9,.84,.38,.84,lt,z-.42)})});
 /* kiriş + friz + diş sırası + korniş: orta gövde ve öne çıkan sütun üstleri */
 [[0,5.6,.62],[-cx0,2.2,1.08],[cx0,2.2,1.08]].forEach(([x,w,d])=>{
  bx(x,9.8,w,.4,d,st);bx(x,9.34,w+.04,.06,d+.04,lt);bx(x,9.4,w,.4,d-.04,dk);
  for(let u=-w/2+.12;u<=w/2-.1;u+=.2)bx(x+u,9.795,.1,.165,d+.06,lt);/* v245 */
  bx(x,9.8,w,.16,d-.04,st);bx(x,9.96,w+.1,.14,d+.12,lt);bx(x,10.1,w+.18,.1,d+.18,st)});
 for(let u=-2.4;u<=2.41;u+=.6){tor(.13,.035,lt,u,9.6,.59);ball(u,9.6,.59,.06)}
 /* sütun çiftleri üstünde üçgen alınlıklar, ortada alçak parapet */
 bx(0,10.2,5.7,.36,.5,st);bx(0,10.56,5.75,.1,.6,lt);
 [-1,1].forEach(q=>{const x=q*cx0,tri=(w,h)=>{const t=new T.Shape();t.moveTo(-w,0);t.lineTo(w,0);t.lineTo(0,h);t.closePath();return t};
  ex(tri(1.22,.95),1.1,dk,10.2).position.x=x;tor(.19,.05,lt,x,10.5,1.11);ball(x,10.5,1.11,.09);
  const L=Math.hypot(1.25,.97),a=Math.atan2(.97,1.25);
  [-1,1].forEach(k=>{bx(0,0,L,.14,1.24,lt).position.set(x+k*.625,10.74,.62);G.children[G.children.length-1].rotation.z=-k*a});
  ball(x,11.3,.62,.15,lt,1,1.2,1);
  /* yana yayılan iki kademe: kaide, pilastr, başlık ve kiriş dönüşü duvara oturur */
  [[5.27,.56,.55,10.2],[5.8,.52,.32,9.55]].forEach(([u,w,d,top])=>{const X=q*u;
   bx(X,0,w,.25,d+.1,lt);bx(X,.25,w,1.5,d,st);bx(X,1.75,w,.25,d+.08,lt);bx(X,.5,w-.2,1,d+.03,dk);
   bx(X,2,w-.04,top-2.8,d-.08,st);bx(X,2,w-.24,top-2.8,d-.04,lt);
   bx(X,top-.8,w,.2,d,lt);bx(X,top-.6,w,.4,d-.04,dk);bx(X,top-.2,w+.06,.2,d+.1,lt);ball(X,top-.4,d-.04,.13,lt)});
  bx(q*6.12,0,.14,1.2,.16,bd);bx(q*6.12,1.1,.2,.1,.22,bd);bx(q*6.12,0,.2,.14,.22,bd)});
 /* v216: boş yüzeylere ek kabartma çerçeveler */
 const fr=(x,y0,y1,w,z)=>{const h=y1-y0;[-1,1].forEach(k=>{bx(x+k*(w/2-.022),y0,.045,h,.05,lt,z);bx(x,k<0?y0:y1-.045,w-.09,.045,.05,lt,z)});ball(x,(y0+y1)/2,z+.02,.055);[y0+.14,y1-.14].forEach(y=>ball(x,y,z+.01,.035))};
 [-1,1].forEach(q=>{fr(q*2.74,.6,4.85,.28,.2);fr(q*2.74,5.75,7.85,.28,.2);fr(q*1.25,8.55,9.22,1.5,.2);fr(q*5.27,2.25,8.9,.24,.5);fr(q*5.8,2.25,8.25,.22,.27)});
 for(let u=-2.4;u<=2.41;u+=.3)ball(u,10.38,.51,.05);
 /* v226: ek kabartmalar (mevcutların hepsi korunur) */
 {const IN={},D3=new T.Object3D(),BX=new T.BoxGeometry(1,1,1),SP=new T.SphereGeometry(1,10,8),TO=new T.TorusGeometry(1,.2,8,24),CY=new T.CylinderGeometry(1,1,1,10),au=new T.MeshStandardMaterial({color:'#a98443',roughness:.45,metalness:.45,emissive:'#241804',emissiveIntensity:.4});
 const put=(k,g,m,x,y,z,sx,sy,sz,rz,rx)=>{const o=IN[k]||(IN[k]={g,m,l:[]});D3.position.set(x,y,z);D3.rotation.set(rx||0,0,rz||0);D3.scale.set(sx,sy,sz);D3.updateMatrix();o.l.push(D3.matrix.clone())};
 /* kemer çevresi: baklava ve boncuk dönüşümlü bordür + pirinç ip; sövelerde aşağı iner */
 const bz=(x,y,a,i)=>{if(i%2)put('ba',SP,lt,x,y,.2,.035,.035,.03);else{put('bk',BX,lt,x,y,.2,.1,.1,.05,a+Math.PI/4);put('au',SP,au,x,y,.23,.02,.02,.014)}};
 for(let i=1;i<44;i++){const a=Math.PI*i/44;if(Math.abs(a-Math.PI/2)<.12)continue;bz(Math.cos(a)*2.68,Hs+Math.sin(a)*2.68,a,i)}
 [[2.2,.36],[2.38,.43]].forEach(([r,z])=>tor(r,.014,au,0,Hs,z,0,Math.PI));[-1,1].forEach(q=>[[2.2,.35],[2.38,.43]].forEach(([r,z])=>put('cy',CY,au,q*r,Hs/2+.1,z,.014,Hs-.8,.014)));
 /* kemer taşı derzleri */for(let i=1;i<17;i++){const a=Math.PI*i/17;put('dz',BX,dk,Math.cos(a)*2.1,Hs+Math.sin(a)*2.1,.343,.19,.016,.01,a)}
 /* söve yüzü: dikey yarım yuvarlak çıtalar arasında kabartma baklava dizisi */
 [-1,1].forEach(q=>{for(let y=.8,i=0;y<4.95;y+=.34,i++){const x=q*2.29;if(i%2)put('ba',SP,lt,x,y,.425,.034,.055,.026);else put('bk',BX,lt,x,y,.42,.1,.1,.04,Math.PI/4)}});
 [-1,1].forEach(q=>{const cx=q*cx0;
  /* kaide panoları: çift çerçeve + baklava madalyon */
  [-.55,.55].forEach(o=>{const x=cx+o;[[.3,.5]].forEach(()=>{[[0,.36,.42,.03],[0,-.36,.42,.03]].forEach(([a,b,w,h])=>put('bl',BX,lt,x+a,.975+b,1.045,w,h,.03));[-.2,.2].forEach(a=>put('bl',BX,lt,x+a,.975,1.045,.03,.75,.03))});put('bk',BX,dk,x,.975,1.045,.21,.21,.03,Math.PI/4);put('bk2',BX,lt,x,.975,1.06,.13,.13,.04,Math.PI/4);put('au',SP,au,x,.975,1.085,.032,.032,.02);
   /* sütun bilezikleri */[3.2,7.1].forEach(y=>{tor(y<5?.297:.263,.04,au,x,y,.62,1);tor(y<5?.293:.259,.036,lt,x,y+.064,.62,1);tor(y<5?.293:.259,.036,lt,x,y-.064,.62,1)})});
  /* sütun arası pano: iç içe çerçeveli dikey kabartma */
  bx(cx,2.5,.36,6,.03,dk,.2);[-.16,.16].forEach(a=>put('bl',BX,lt,cx+a,5.5,.245,.03,6,.04));[2.52,8.48].forEach(y=>put('bl',BX,lt,cx,y,.245,.35,.03,.04));
  for(let y=2.9,i=0;y<8.3;y+=.44,i++){if(i%2)put('ba',SP,lt,cx,y,.25,.065,.065,.04);else{put('bk',BX,lt,cx,y,.24,.14,.14,.04,Math.PI/4);put('au',SP,au,cx,y,.27,.024,.024,.016)}}
  /* friz: Yunan anahtarı */for(let u=-.96;u<.9;u+=.32)[[.13,.11,.26,.028],[.0,0,.028,.24],[.1,-.11,.2,.028],[.2,-.045,.028,.15],[.14,.02,.13,.028]].forEach(([a,b,w,h])=>put('me',BX,lt,cx+u+a,9.6+b,1.05,w,h,.03));
  /* kaide üst ve alt silmesinde yumurta dizisi */for(let u=-1;u<=1.01;u+=.2){put('ba',SP,lt,cx+u,1.83,1.1,.066,.06,.034);put('ba',SP,lt,cx+u,9.31,1.12,.056,.04,.03)}
  /* alınlık içi ışınsal çıta */for(let i=-3;i<=3;i++){if(!i)continue;put('bl',BX,lt,cx+Math.sin(i*.42)*.36,10.44+Math.cos(i*.42)*.16,1.112,.02,.14,.02,-i*.42)}
  /* yan kademeler: baklava dizileri */[[5.27,2.6,8.7,.6],[5.8,2.6,8.1,.36]].forEach(([u,a,b,z])=>{for(let y=a,i=0;y<b;y+=.56,i++)put(i%2?'ba':'bk',i%2?SP:BX,lt,q*u,y,z-.04,i%2?.045:.105,i%2?.045:.105,.04,i%2?0:Math.PI/4)});
  /* köşelik: üçgen alana oturan kademeli halka */put('tr',TO,lt,q*2.55,8.35,.23,.43,.43,.16);put('tr2',TO,au,q*2.55,8.35,.24,.255,.255,.07)});
 /* orta friz: triglif çıtaları ve alt damlalar */for(let u=-2.7;u<=2.71;u+=.6)[-.05,0,.05].forEach(a=>put('bl',BX,lt,u+a,9.6,.595,.026,.3,.03));
 /* parapet: dikey yiv panosu */for(let u=-2.1;u<=2.11;u+=.2)if(Math.abs(u)>.42)put('yv',CY,lt,u,10.3,.5,.058,.13,.03);
 Object.values(IN).forEach(o=>{const i=new T.InstancedMesh(o.g,o.m,o.l.length);o.l.forEach((m,k)=>i.setMatrixAt(k,m));i.frustumCulled=false;G.add(i)})}
 /* v216: ayak izini saran içbükey kavisli süpürgelik + duvara kavisli geçiş */
 const strip=(a,b)=>{const p=[],ix=[];a.forEach((v,i)=>{p.push(...v,...b[i]);if(i){const k=2*i-2;ix.push(k,k+1,k+3,k,k+3,k+2)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(p.length/3*2).fill(0),2));g.setIndex(ix);g.computeVertexNormals();add(g,lt,0,0,0)};
 const FP=[[6.06,0],[6.06,.42],[5.55,.42],[5.55,.65],[5,.65],[5,1.1],[2.8,1.1],[2.8,.5],[2.12,.5],[2.12,.3]],TH=[...Array(11).keys()].map(i=>i/10*Math.PI/2);
 [-1,1].forEach(q=>{const nm=(a,b)=>[Math.sign(b[1]-a[1]),-Math.sign(b[0]-a[0])],
  ring2=FP.map((v,i)=>{const n=[0,0];[[FP[i-1],v],[v,FP[i+1]]].forEach(([a,b])=>{if(a&&b){const m=nm(a,b);n[0]+=m[0];n[1]+=m[1]}});return TH.map(t=>{const o=.1*(1-Math.sin(t));return[q*(v[0]+n[0]*o),.03+.33*(1-Math.cos(t)),v[1]+n[1]*o]}).reduce((r,x)=>r.concat([x]),[[q*(v[0]+n[0]*.1),0,v[1]+n[1]*.1]])});
  for(let i=1;i<ring2.length;i++)strip(ring2[i-1],ring2[i]);
  const w=y=>TH.map(t=>[q*(6.05+.2*(1-Math.sin(t))),y,.27*(1-Math.cos(t))]);strip(w(1.22),w(9.5))});
 /* yeşil ahşap kasa, orta kuşak ve yelpaze pencere (duvar yüzünün önünde) */
 [-1,1].forEach(q=>bx(q*1.93,0,.14,Hs,.1,gr));bx(0,4.96,4,.54,.08,gr);[-1,1].forEach(q=>bx(q*.98,5.08,1.7,.3,.11,D180.gd));bx(0,Hs-.08,4,.16,.16,gr);
 {const sh=new T.Shape();sh.absarc(0,0,Ro,0,Math.PI,false);sh.closePath();ex(sh,.015,D180.in,Hs,0);ex(sh,.02,D180.gl,Hs,.04)}
 [[1.94,.07],[1,.035]].forEach(([R,t])=>tor(R,t,gr,0,Hs,.09,0,Math.PI));
 [30,60,90,120,150].forEach(d=>{const r=d*Math.PI/180;add(new T.BoxGeometry(1.75,.045,.05),gr,Math.cos(r)*1.1,Hs+Math.sin(r)*1.1,.085).rotation.z=r});
 ball(0,Hs+.12,.09,.2,gr,1,1,.4);
 [-1,1].forEach(q=>{const zc=H_ZD+q*4.15,a=s*(HX-.15),b=a-s*1.15;W.push({x1:Math.min(a,b),x2:Math.max(a,b),z1:zc-1.95,z2:zc+1.95})})};
}

if(performance.now()-__nt>40)await __nefes(0.398);mkDoor2(HX,H_ZD,Math.PI/2,4.98,2);if(performance.now()-__nt>40)await __nefes(0.401);mkDoor2(-HX,H_ZD,-Math.PI/2,4.98,2);if(performance.now()-__nt>40)await __nefes(0.403);portal3(1);if(performance.now()-__nt>40)await __nefes(0.406);portal3(-1);

if(performance.now()-__nt>40)await __nefes(0.408);const GT=tx(cv(64,64,g=>{const q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'rgba(255,205,140,.8)');q.addColorStop(1,'rgba(255,205,140,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}));
if(performance.now()-__nt>40)await __nefes(0.411);function dflt(i){return cv(1024,768,(g,w,h)=>{let sd=i*7919+13;const r=()=>(sd=sd*16807%2147483647)/2147483647,P=[['#f2d3a0','#d9825a','#6b3f52','#2b2536'],['#cfe2ea','#8fb2c0','#3f6473','#1d3038'],['#f0dcc0','#c98f62','#70452f','#2e1c15'],['#f3cfc4','#c0625c','#5f2b3c','#2a1422'],['#1d2747','#4d4f86','#d9a45b','#120f22'],['#f3d49a','#c77a3a','#5c3419','#23140b'],['#e4e6cf','#9aa877','#4e6143','#1f2a1c'],['#f8e4b4','#e09a5a','#8a4a3a','#33202a']][i%8],mx=(a,b,t)=>{const q=c=>[1,3,5].map(k=>parseInt(c.substr(k,2),16)),A=q(a),B=q(b);return 'rgb('+A.map((v,k)=>Math.round(v+(B[k]-v)*t))+')'};
 for(let y=0;y<h;y+=3){g.fillStyle=mx(P[0],P[1],Math.min(1,y/h*1.5));g.fillRect(0,y,w,3)}
 const sx=w*(.22+.56*r()),sy=h*(.2+.2*r()),q=g.createRadialGradient(sx,sy,8,sx,sy,260);q.addColorStop(0,'rgba(255,246,214,.95)');q.addColorStop(.14,'rgba(255,236,190,.6)');q.addColorStop(1,'rgba(255,230,180,0)');g.fillStyle=q;g.fillRect(0,0,w,h);
 for(let k=0;k<22;k++){g.fillStyle='rgba(255,245,228,'+(.05+r()*.09)+')';g.beginPath();g.ellipse(r()*w,h*(.06+.34*r()),70+r()*170,5+r()*15,0,0,7);g.fill()}
 const tepe=(y0,am,c,f)=>{const a=r()*9,b=r()*9;g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=6)g.lineTo(x,y0-am*(Math.sin(x*.0052*f+a)*.6+Math.sin(x*.013*f+b)*.28+Math.sin(x*.041*f+a*b)*.09));g.lineTo(w,h);g.fill()};
 tepe(h*.5,95,mx(P[1],P[2],.35),1.3);tepe(h*.58,75,mx(P[1],P[2],.62),1);
 if(i%3===1){/* deniz */g.fillStyle=mx(P[1],P[2],.45);g.fillRect(0,h*.6,w,h*.4);for(let k=0;k<520;k++){const y=h*(.6+.4*r()),d=(y/h-.6)*2.4;g.fillStyle=r()<.5?'rgba(255,244,215,'+(.07+.25*Math.max(0,1-Math.abs(0))*(r()*.6))+')':'rgba(10,22,34,.16)';g.fillRect(Math.abs(r()-.5)<.2?sx-90+r()*180:r()*w,y,20+80*d*r(),1.5+3*d)}[.3,.62].forEach((f,k)=>{const x=w*f+r()*90,y=h*(.63+.05*k),z=1+k*.5;g.fillStyle=P[3];g.beginPath();g.moveTo(x-34*z,y);g.quadraticCurveTo(x,y+18*z,x+36*z,y);g.fill();g.fillStyle='#f4ead2';g.beginPath();g.moveTo(x,y-4);g.lineTo(x,y-74*z);g.lineTo(x+32*z,y-8);g.fill();g.beginPath();g.moveTo(x-4,y-4);g.lineTo(x-4,y-58*z);g.lineTo(x-25*z,y-8);g.fill()})}
 else{tepe(h*.7,46,mx(P[2],P[3],.25),.8);/* ağaçlar */for(let k=0;k<26;k++){const x=r()*w,y=h*(.7+.1*r()),z=24+r()*46;g.fillStyle=mx(P[2],P[3],.45+r()*.5);if(i%2){g.beginPath();g.moveTo(x-z*.28,y);g.lineTo(x,y-z*1.9);g.lineTo(x+z*.28,y);g.fill()}else{g.fillRect(x-2,y-z*.8,4,z*.9);for(let u=0;u<7;u++){g.beginPath();g.ellipse(x+(r()-.5)*z*.8,y-z*(.8+r()*.6),z*.34,z*.27,0,0,7);g.fill()}}}tepe(h*.86,26,mx(P[2],P[3],.75),.6);if(i%3===0){g.fillStyle='rgba(255,236,196,.5)';g.beginPath();g.moveTo(w*.44,h);g.quadraticCurveTo(w*.62,h*.9,w*.5,h*.8);g.quadraticCurveTo(w*.46,h*.77,w*.53,h*.74);g.lineTo(w*.54,h*.74);g.quadraticCurveTo(w*.5,h*.77,w*.56,h*.8);g.quadraticCurveTo(w*.74,h*.9,w*.62,h);g.fill()}}
 for(let k=0;k<5200;k++){const x=r()*w,y=r()*h;g.save();g.translate(x,y);g.rotate((r()-.5)*1.1);g.fillStyle=r()<.5?'rgba(255,248,230,.06)':'rgba(25,14,10,.07)';g.fillRect(-10,-1.5,14+r()*20,2+r()*2);g.restore()}
 const v=g.createRadialGradient(w/2,h/2,h*.4,w/2,h/2,w*.68);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(20,8,4,.42)');g.fillStyle=v;g.fillRect(0,0,w,h)})}
if(performance.now()-__nt>40)await __nefes(0.414);const arts=[];if(performance.now()-__nt>40)await __nefes(0.416);const aplikMats={k:0};if(performance.now()-__nt>40)await __nefes(0.419);const artSp=new T.SphereGeometry(.035,10,8),artBl=new T.SphereGeometry(.03,10,8),artCy=new Map();
if(performance.now()-__nt>40)await __nefes(0.421);function art(x,y,z,ry,w,h,E){const hall=y===3.6;if(hall)y=4.25;w=3.2;h=2.28;const i=arts.length,g=new T.Group();g.userData.noMap=1;g.position.set(x,y,z);g.rotation.y=ry;{const ax=Math.abs(x),sd=Math.abs(Math.abs(ry)-Math.PI/2)<.01;if(sd&&ax>HX-1&&ax<HX)g.scale.setScalar(H_SZ);else if(!sd&&ax>HX-4.6&&ax<HX&&z<-.3)g.scale.setScalar(.46);else if(!sd&&ax>HX-4.6&&ax<HX&&Math.abs(z+.22)<.05)g.scale.setScalar(.46)}if(hall)g.scale.multiplyScalar(1.15);S.add(g);const A=w+.3,B=h+.3;const mt=new T.Mesh(new T.PlaneGeometry(A,B),M('#dcd3bf'));mt.position.z=.03;g.add(mt);
CERCEVE(g,A,B,1);/* v226: yeni kabartmalı çerçeve (sarı bant artık titremiyor) */
const im=new T.Mesh(new T.PlaneGeometry(w,h),M('#fff',.7));im.position.z=.035;g.add(im);im.userData={k:'art',i};picks.push(im);
const gl=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:GT,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.3}));gl.position.z=.045;g.add(gl);/* v245: 100 m öteden katmanlar karışmasın */[[im.material,1],[gl.material,2]].forEach(([m,k])=>{m.polygonOffset=true;m.polygonOffsetFactor=m.polygonOffsetUnits=-k});
const L=w*.62,by=h/2+.56,cy=(m,x,y,z,rx,rz,len,r)=>{const k=r+','+len;let cg=artCy.get(k);if(!cg)artCy.set(k,cg=new T.CylinderGeometry(r,r,len,10));const c=new T.Mesh(cg,m);c.position.set(x,y,z);c.rotation.set(rx,0,rz);g.add(c)};
cy(mBrass,0,by,.3,0,Math.PI/2,L,.022);[-1,1].forEach(s=>{cy(mBrass,s*L*.32,by-.04,.17,Math.PI/2,0,.3,.012);const e=new T.Mesh(artSp,mBrass);e.position.set(s*L/2,by,.3);g.add(e)});
if(!aplikMats.b){const wc=document.createElement('canvas');wc.width=64;wc.height=128;const wg=wc.getContext('2d');let gr=wg.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(255,232,178,.95)');gr.addColorStop(.5,'rgba(255,222,155,.38)');gr.addColorStop(1,'rgba(255,210,140,0)');wg.fillStyle=gr;wg.fillRect(0,0,64,128);wg.globalCompositeOperation='destination-in';gr=wg.createLinearGradient(0,0,64,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.2,'rgba(0,0,0,1)');gr.addColorStop(.8,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');wg.fillStyle=gr;wg.fillRect(0,0,64,128);aplikMats.t=new T.CanvasTexture(wc);aplikMats.b=new T.MeshStandardMaterial({color:'#fff3d6',emissive:'#ffc766',emissiveIntensity:0,roughness:.3});aplikMats.w=new T.MeshBasicMaterial({map:aplikMats.t,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0})}
[-.3,0,.3].forEach(k=>{const bl=new T.Mesh(artBl,aplikMats.b);bl.position.set(k*L,by-.05,.3);g.add(bl)});
const wsh=new T.Mesh(new T.PlaneGeometry(w,h),aplikMats.w);aplikMats.w.polygonOffset=true;aplikMats.w.polygonOffsetFactor=aplikMats.w.polygonOffsetUnits=-3;wsh.position.z=.05;g.add(wsh);
const yakin=Math.abs(Math.abs(x)-(HX-.22))<.01&&Math.abs(Math.abs(z-H_ZD)-9.2)<.01;const n=new T.Vector3(Math.sin(ry),0,Math.cos(ry));const rd=Math.abs(x)>HX+.5?2.3:3.4;arts.push({im,x:x+n.x*rd,z:z+n.z*rd,y,w,h,wx:x,wz:z,nx:n.x,nz:n.z});
const r=new T.Mesh(new T.RingGeometry(.5,.58,40),new T.MeshBasicMaterial({color:'#c9a24a',side:2}));r.rotation.x=-Math.PI/2;r.position.set(arts[i].x,.03,arts[i].z);r.userData={k:'art',i};S.add(r);picks.push(r);rings.push(r);
const dc=new T.Mesh(new T.CircleGeometry(.58,24),new T.MeshBasicMaterial({color:'#c9a24a',transparent:true,opacity:.12}));dc.rotation.x=-Math.PI/2;dc.position.set(r.position.x,.025,r.position.z);dc.userData=r.userData;S.add(dc);picks.push(dc);if(yakin){dc.visible=false;gizle()}}
if(performance.now()-__nt>40)await __nefes(0.424);const PI=Math.PI;
if(performance.now()-__nt>40)await __nefes(0.427);function gizle(){const a=arts[arts.length-1];a.im.parent.visible=a.im.visible=false;rings[rings.length-1].visible=false;picks[picks.length-1].visible=false;a.x=a.z=a.wx=a.wz=1e4;rings[rings.length-1].position.y=picks[picks.length-1].position.y=-100}
if(performance.now()-__nt>40)await __nefes(0.429);const _emp=[];/* v128: tablolar kemer ortalarında */
if(performance.now()-__nt>40)await __nefes(0.432);const AX1=Math.abs(H_XB[3]),AX2=Math.abs(H_XB[4]),ASP2=(AX2-AX1)/2,AXC=[AX1+ASP2/2,AX1+1.5*ASP2,(AX2+HX-.15)/2];
if(performance.now()-__nt>40)await __nefes(0.435);[[-AXC[2],0],[-AXC[1],1],[-AXC[0],0],[AXC[0],1],[AXC[1],0],[AXC[2],1]].forEach(a=>a[1]?art(a[0],3.6,(H_ZB+.07),0,0,0,false):_emp.push([a[0],3.6,(H_ZB+.07),0]));
if(performance.now()-__nt>40)await __nefes(0.437);[1,2,4,5].forEach(i=>{const Z1=H_LEN/4,z=i===1?H_ZM+(Z1+H_LEN/2)/2/* v225: karşılıklı eksik iki tablo */:i===5?H_ZM-(Z1+H_LEN/2)/2:H_ZM+(i===2?1:-1)*9.2;if(i===2)return;if(i===4){_emp.push([-(HX-.22),3.6,z,PI/2]);_emp.push([HX-.22,3.6,z,-PI/2])}else{art(-(HX-.22),3.6,z,PI/2,0,0,false);art(HX-.22,3.6,z,-PI/2,0,0,false)}});
if(performance.now()-__nt>40)await __nefes(0.440);[-1,1].forEach(s=>{art(s*(HX+8),4.25,(H_ZD-(CR.w-.18)),0,2.2,1.6);if(s<0)gizle();if(s<0){art(s*(CR.Ui-.18),4.25,H_ZD-24,-s*PI/2,2.2,1.6);if(s<0)gizle();art(s*(HX+17),4.25,(H_ZD+(CR.w-.18)),PI,2.2,1.6);if(s<0)gizle();art(s*(CR.Ui-CR.w),4.25,H_ZD-CR.Lv+.18,0,2.2,1.6);gizle()}});/* v183: son tablo dönüş kolunun ucunda (nihai koordinat, kaydırmaya girmez) */
if(performance.now()-__nt>40)await __nefes(0.442);[-1,1].forEach(s=>AXC.forEach((x,k)=>{k===1?art(s*x,3.6,-.22,PI,0,0,false):_emp.push([s*x,3.6,-.22,PI])}));if(performance.now()-__nt>40)await __nefes(0.445);_emp.forEach(p=>art(p[0],p[1],p[2],p[3],0,0,false));
if(performance.now()-__nt>40)await __nefes(0.448);const nbC=cv(2048,600,()=>{}),nbT=tx(nbC),bd=cv(1024,512,()=>{}),bt=tx(bd);
if(performance.now()-__nt>40)await __nefes(0.450);box(0,2.4,25.97,3.5,1.1,.06,mBeam);if(performance.now()-__nt>40)await __nefes(0.453);const nb=new T.Mesh(new T.PlaneGeometry(3.3,.97),new T.MeshBasicMaterial({map:nbT}));if(performance.now()-__nt>40)await __nefes(0.455);nb.position.set(0,2.4,25.93);if(performance.now()-__nt>40)await __nefes(0.458);nb.rotation.y=Math.PI;if(performance.now()-__nt>40)await __nefes(0.461);S.add(nb);
if(performance.now()-__nt>40)await __nefes(0.463);box(0,4.1,(H_ZB+.07),7.11,3.69,.08,mBeam);if(performance.now()-__nt>40)await __nefes(0.466);const hb=new T.Mesh(new T.PlaneGeometry(6.84,3.42),new T.MeshBasicMaterial({map:bt}));if(performance.now()-__nt>40)await __nefes(0.469);hb.position.set(0,4.1,(H_ZB+.13));if(performance.now()-__nt>40)await __nefes(0.471);S.add(hb);
if(performance.now()-__nt>40)await __nefes(0.474);function drawName(){const g=nbC.getContext('2d');g.fillStyle='#4a1a20';g.fillRect(0,0,2048,600);g.strokeStyle='#c9a24a';g.lineWidth=6;g.strokeRect(24,24,2000,552);g.lineWidth=2;g.strokeRect(44,44,1960,512);g.fillStyle='#efe3cc';g.textAlign='center';let fs=170;g.font=`500 ${fs}px "Cormorant Garamond",Georgia,serif`;while(g.measureText(D.title).width>1800&&fs>60){fs-=6;g.font=`500 ${fs}px "Cormorant Garamond",Georgia,serif`}g.fillText(D.title,1024,300);g.font='italic 500 72px "Cormorant Garamond",Georgia,serif';g.fillStyle='#d9b25a';g.fillText(D.sub,1024,440,1800);nbT.needsUpdate=true}
if(performance.now()-__nt>40)await __nefes(0.476);function drawBoard(){const g=bd.getContext('2d');g.fillStyle='#4a1a20';g.fillRect(0,0,1024,512);g.strokeStyle='#c9a24a';g.lineWidth=4;g.strokeRect(24,24,976,464);g.fillStyle='#efe3cc';g.textAlign='center';g.font='italic 500 70px "Cormorant Garamond",Georgia,serif';g.fillText(D.wt,512,210);g.font='500 34px "Cormorant Garamond",Georgia,serif';(D.wx.match(/.{1,46}(\s|$)/g)||[]).slice(0,4).forEach((l,i)=>g.fillText(l.trim(),512,290+i*46));bt.needsUpdate=true}
if(performance.now()-__nt>40)await __nefes(0.479);const rugC=cv(512,704,()=>{}),rugT=tx(rugC);if(performance.now()-__nt>40)await __nefes(0.482);rugT.wrapS=rugT.wrapT=T.ClampToEdgeWrapping;if(performance.now()-__nt>40)await __nefes(0.484);rugT.repeat.set(1,656/704);if(performance.now()-__nt>40)await __nefes(0.487);rugT.offset.set(0,24/704);
if(performance.now()-__nt>40)await __nefes(0.490);const rug=new T.Mesh(new T.PlaneGeometry(7,8.945),M('#fff',.95,0,{map:rugT,transparent:true,alphaTest:.5}));if(performance.now()-__nt>40)await __nefes(0.492);rug.rotation.x=-PI/2;if(performance.now()-__nt>40)await __nefes(0.495);rug.position.set(0,-.038,H_ZD);if(performance.now()-__nt>40)await __nefes(0.497);S.add(rug);
if(performance.now()-__nt>40)await __nefes(0.500);function drawRug(im){/* yüklenen mozaik iki kat çözünürlükte çizilir */const K=im?2:1;rugC.width=512*K;rugC.height=704*K;const g=rugC.getContext('2d');g.imageSmoothingQuality='high';g.setTransform(K,0,0,K,0,0);g.clearRect(0,0,512,704);
g.save();g.beginPath();g.rect(0,24,512,656);g.clip();if(im){const k=Math.max(512/im.width,656/im.height);g.drawImage(im,(512-im.width*k)/2,24+(656-im.height*k)/2,im.width*k,im.height*k)}else{g.fillStyle='#6a2630';g.fillRect(0,24,512,656);g.strokeStyle='#c9a24a';g.lineWidth=8;g.strokeRect(16,40,480,624);g.lineWidth=2;g.strokeRect(36,60,440,584);g.fillStyle='#c9a24a66';for(let i=0;i<6;i++){const y=130+i*95;g.beginPath();g.moveTo(256,y-40);g.lineTo(306,y);g.lineTo(256,y+40);g.lineTo(206,y);g.fill()}}
for(let i=0;i<4000;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${Math.random()*.06})`;g.fillRect(Math.random()*512,Math.random()*704,2,1)}g.restore();rugT.needsUpdate=true}
if(performance.now()-__nt>40)await __nefes(0.503);const post=new T.LatheGeometry([[0,0],[.19,0],[.19,.025],[.16,.035],[.165,.055],[.11,.075],[.075,.1],[.05,.13],[.062,.15],[.046,.17],[.032,.2],[.036,.45],[.052,.47],[.052,.495],[.034,.515],[.03,.8],[.05,.825],[.04,.845],[.058,.87],[.058,.93],[.04,.945],[.025,.96],[.045,.985],[.056,1.015],[.045,1.045],[.016,1.065],[.012,1.085],[.022,1.1],[0,1.12]].map(a=>new T.Vector2(a[0],a[1])),24),px=[];
if(performance.now()-__nt>40)await __nefes(0.505);const velv=M('#6e1220',.85),V3=(x,y,z)=>new T.Vector3(x,y,z);
if(performance.now()-__nt>40)await __nefes(0.508);const rope=(x1,z1,x2,z2)=>{const A=V3(x1,.9,z1),B=V3(x2,.9,z2),d=B.clone().sub(A).normalize(),A2=A.clone().addScaledVector(d,.07),B2=B.clone().addScaledVector(d,-.07),m=A.clone().lerp(B,.5);m.y=.61;
S.add(new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(A2,m,B2),18,.032,8),velv));[A2,B2].forEach(p=>{const c=new T.Mesh(new T.CylinderGeometry(.04,.04,.09,10),mBrass);c.position.copy(p);c.quaternion.setFromUnitVectors(V3(0,1,0),d);S.add(c)})};
/* her köşe noktası arası ~2,5 m'lik dikmelere bölünür; hat boyunca geçilemez */
if(performance.now()-__nt>40)await __nefes(0.510);const line=pts=>{const q=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/2.5));for(let k=1;k<=n;k++)q.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);
W.push({x1:Math.min(a[0],b[0])-.12,x2:Math.max(a[0],b[0])+.12,z1:Math.min(a[1],b[1])-.12,z2:Math.max(a[1],b[1])+.12})}
q.forEach((p,i)=>{if(!px.some(o=>Math.hypot(o[0]-p[0],o[1]-p[1])<.05))px.push(p);if(i)rope(q[i-1][0],q[i-1][1],p[0],p[1])})};
if(performance.now()-__nt>40)await __nefes(0.513);const rX=4.3,z0=H_ZD+5.4,z1=H_ZD-5.4;if(performance.now()-__nt>40)await __nefes(0.516);line([[-rX,z0],[rX,z0],[rX,z1],[-rX,z1],[-rX,z0]]);
/* salon çevresi: duvardan çıkar, eserlerin önünden döner, kapı kenarlarında duvara geri bağlanır */

/* v161: tablolar revak derinliği (7 m) kadar arkaya taşınmıştı, halat geride kalmıştı: tablo duvarının 1,5 m önü */
if(performance.now()-__nt>40)await __nefes(0.518);const im2=new T.InstancedMesh(post,mBrass,px.length);if(performance.now()-__nt>40)await __nefes(0.521);px.forEach((p,i)=>im2.setMatrixAt(i,new T.Matrix4().setPosition(p[0],0,p[1])));if(performance.now()-__nt>40)await __nefes(0.524);S.add(im2);
if(performance.now()-__nt>40)await __nefes(0.526);const mHide=M('#3c1c15',.42,.05);
if(performance.now()-__nt>40)await __nefes(0.529);function bench(x,z,ry,L=2.4){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;S.add(g);const D2=.8;
const put=(geo,m,px,py,pz)=>{const o=new T.Mesh(geo,m);o.position.set(px,py,pz);g.add(o);return o};
/* kapitone minder: elmas dikişli, kabarık yüzey */
const nx=Math.round(L/.4),cg=new T.BoxGeometry(L,.18,D2,nx*12,2,24),P=cg.attributes.position,btn=[],sB=new T.SphereGeometry(.018,10,8),sR=new T.SphereGeometry(.012,8,6),fC=new T.CylinderGeometry(.03,.027,.045,12);
for(let i=0;i<P.count;i++){const X=P.getX(i),Y=P.getY(i),Z=P.getZ(i),edge=Math.min(1,(L/2-Math.abs(X))/.09,(D2/2-Math.abs(Z))/.09);
if(Y>0){const u=(X+L/2)/.4+Z/.4,v=(X+L/2)/.4-Z/.4,puff=Math.pow(Math.abs(Math.sin(Math.PI*u)*Math.sin(Math.PI*v)),.4);P.setY(i,Y-.045+.06*puff*Math.max(0,edge)-.03*(1-Math.max(0,edge)))}}
cg.computeVertexNormals();put(cg,mHide,0,.46,0);
for(let u=1;u<nx*2;u++)for(let w=-1;w<=1;w++){const X=-L/2+u*.2,Z=w*.2;if((u+w)%2===0&&Math.abs(X)<L/2-.15)btn.push([X,Z])}
btn.forEach(b=>put(sB,mBrass,b[0],.507,b[1]).scale.y=.5);
put(rb(L+.08,.1,D2+.08,.06),mLam,0,.33,0);put(rb(L+.12,.025,D2+.12,.06),mBeam,0,.385,0);
/* pirinç çivi sırası */
for(let X=-L/2+.05;X<=L/2;X+=.09)[-1,1].forEach(f=>put(sR,mBrass,X,.34,f*(D2/2+.04)));
/* tornalı ayaklar */
const leg=new T.LatheGeometry([[0,0],[.025,0],[.032,.05],[.022,.07],[.04,.12],[.058,.2],[.038,.24],[.055,.27],[.055,.31],[0,.31]].map(a=>new T.Vector2(a[0],a[1])),16);
(L>3?[-1,0,1]:[-1,1]).forEach(a=>[-1,1].forEach(f=>{put(leg,mBeam,a*(L/2-.1),0,f*(D2/2-.08));put(fC,mBrass,a*(L/2-.1),.022,f*(D2/2-.08))}));
/* v229: oturma yüksekliği arttı: gövde yukarı, ayaklar uzun */{const dh=.2;g.children.forEach(o=>{if(o.geometry===leg)o.scale.y*=(.31+dh)/.31;else if(o.position.y>.1)o.position.y+=dh});const k=mBeam;(L>3?[-1,0,1]:[-1,1]).forEach(a=>put(new T.BoxGeometry(.045,.045,D2-.2),k,a*(L/2-.1),.2,0));put(new T.BoxGeometry(L-.2,.045,.045),k,0,.2,0)}
const c=Math.abs(Math.sin(ry))>.5,hl=L/2+.15;W.push({x1:x-(c?.55:hl),x2:x+(c?.55:hl),z1:z-(c?hl:.55),z2:z+(c?hl:.55)})}
if(performance.now()-__nt>40)await __nefes(0.531);bench(-28*H_SX,H_ZD,PI/2);if(performance.now()-__nt>40)await __nefes(0.534);bench(28*H_SX,H_ZD,PI/2);if(performance.now()-__nt>40)await __nefes(0.537);bench(0,-38.94*H_SZ,0,4);
if(performance.now()-__nt>40)await __nefes(0.539);const spinners=[];

/* ana salon kolonları (v4): gövde, başlık, kare üst gövde ve tavan kornişi TEK sürekli yüzey (yuvarlaktan yumuşak kareye geçiş); süsler aynı dilde: oluk içindeki ahşap çıta yukarıda yaprağa dönüşür, aralarında yuvarlak ahşap noktalar; sıva dokulu taş, ceviz ve soluk bronz tonlar */
if(performance.now()-__nt>40)await __nefes(0.542);{const DY=UP,HB=10.6+DY,YT=11.56+DY,sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
 const mSl=M('#6d4829',.62,.04),mDk=M('#3a2314',.7,.04),mBd=M('#7b5230',.5,.05),mBz=M('#8a6b3d',.5,.35);mSl.side=mDk.side=T.DoubleSide;
 const Y0=.72,YF=8.3+DY,Y1=10.25+DY,RT=.74,DP=.05,FN=24;
 /* sıva dokulu taş: duvarla aynı krem ton, ince benek */
 const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#f4f4f4';x.fillRect(0,0,256,256);
  for(let i=0;i<2600;i++){const v=200+Math.random()*55|0;x.fillStyle='rgba('+v+','+v+','+v+',.55)';x.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*1.6,1+Math.random()*1.6)}
  for(let i=0;i<500;i++){x.fillStyle='rgba(120,105,85,.10)';x.fillRect(Math.random()*256,Math.random()*256,1,1)}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;try{csFix(t)}catch(e){}return t})();
 const tex2=tex.clone();tex2.repeat.set(.55,.55);tex2.needsUpdate=true;
 const mCol=new T.MeshStandardMaterial({color:'#cfc6b4',map:tex,roughness:.9,metalness:0}),mColX=new T.MeshStandardMaterial({color:'#cfc6b4',map:tex2,roughness:.9,metalness:0});
 const A=y=>{let a;if(y<=YF){const v=(y-Y0)/(YF-Y0);a=.57-.1*v+.02*Math.sin(Math.PI*Math.max(0,Math.min(1,v)))}else if(y<=Y1){a=.47+(RT-.47)*Math.pow((y-YF)/(Y1-YF),2.3)}else a=RT+.04*sm(Y1,10.6+DY,y);
  return a+.12*sm(11.12+DY,11.3+DY,y)+.05*sm(11.36+DY,11.46+DY,y)};
 const N=y=>2+3.2*sm(9.95+DY,10.7+DY,y);
 const surf=(th,y,fl)=>{const a=A(y),n=N(y),c=Math.abs(Math.cos(th)),s=Math.abs(Math.sin(th));let r=a/Math.pow(Math.pow(c,n)+Math.pow(s,n),1/n);
  if(fl){const tf=sm(Y0,Y0+.1,y)*(1-sm(9.95+DY,10.4+DY,y)),q=.5+.5*Math.cos(FN*th);r-=DP*tf*sm(.18,.82,q)}return r};
 const colGeo=(NT,NY)=>{const pos=[],uv=[],idx=[],W1=NT+1;
  for(let j=0;j<=NY;j++){const y=Y0+(YT-Y0)*j/NY;for(let i=0;i<=NT;i++){const th=2*Math.PI*(i%NT)/NT,rr=surf(th,y,1);pos.push(rr*Math.cos(th),y,rr*Math.sin(th));uv.push(i/NT*1.7,y/1.9)}}
  for(let j=0;j<NY;j++)for(let i=0;i<NT;i++){const a=j*W1+i,b=a+1,c=(j+1)*W1+i,d=c+1;idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const nr=g.attributes.normal;for(let j=0;j<=NY;j++){const a=j*W1,b=a+NT,x=nr.getX(a)+nr.getX(b),y=nr.getY(a)+nr.getY(b),z=nr.getZ(a)+nr.getZ(b),l=Math.hypot(x,y,z)||1;nr.setXYZ(a,x/l,y/l,z/l);nr.setXYZ(b,x/l,y/l,z/l)}return g};
 /* yüzeye oturan şerit: genişlik ve yükseklik (offset) fonksiyonlu; oluk içinde kalır, yukarıda yaprağa dönüşür */
 const ribbons=(list,y0,y1,wf,of,NY)=>{const pos=[],idx=[];let k=0;
  list.forEach(thc=>{for(let j=0;j<=NY;j++){const y=y0+(y1-y0)*j/NY,w=wf(y),o=of(y),rr=surf(thc,y,1)+o,hw=w/2/Math.max(rr,.3);[-1,1].forEach(sd=>{const th=thc+sd*hw,r2=surf(th,y,1)+o;pos.push(r2*Math.cos(th),y,r2*Math.sin(th))})}
   for(let j=0;j<NY;j++){const a=k+j*2;idx.push(a,a+1,a+3,a,a+3,a+2)}k+=(NY+1)*2});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g};
 const flutes=[],arris=[];for(let i=0;i<FN;i++){flutes.push(2*Math.PI*i/FN);arris.push(2*Math.PI*(i+.5)/FN)}
 const LY0=8.45+DY,LY1=10.05+DY,LB=9.4+DY;
 const leafW=y=>{if(y<LB)return .032;const t=(y-LB)/(LY1-LB);return .032*(1-t)+.105*Math.pow(Math.sin(Math.PI*t),1.1)},leafO=y=>.012+.042*sm(9.15+DY,9.55+DY,y);
 const leafGeo=ribbons(flutes,LY0,LY1,leafW,leafO,70),veinGeo=ribbons(flutes,9.5+DY,9.98+DY,y=>.009,y=>leafO(y)+.004,20);
 /* kare üst gövde: yüzlerde ince dikey çıtalar (kirişin iki yanında) */
 const pier=[];[0,1,2,3].forEach(f=>[-.68,-.6,-.52,.52,.6,.68].forEach(t=>pier.push(f*Math.PI/2+Math.atan2(t,.78))));
 const pierGeo=ribbons(pier,10.62+DY,11.12+DY,y=>.028,y=>.007,6);
 const dotYs=[];for(let y=8.52+DY;y<9.45+DY;y+=.1)dotYs.push(y);[9.62,9.8,9.97].forEach(y=>dotYs.push(y+DY));
 const dotGeo=new T.SphereGeometry(.017,10,8);
 const armShape=L=>{const s=new T.Shape();s.moveTo(-L,HB+.04);s.lineTo(L,HB+.04);s.lineTo(L,HB-.13);s.bezierCurveTo(L-.75,HB-.13,1.05,10.12+DY,.6,9.95+DY);s.lineTo(-.6,9.95+DY);s.bezierCurveTo(-1.05,10.12+DY,-(L-.75),HB-.13,-L,HB-.13);s.closePath();return s};
 const armC=new Map(),armD=new T.SphereGeometry(.026,12,8);
 const arm=(g,L,t,rot)=>{const ak=L+','+t;let eg=armC.get(ak);if(!eg){eg=new T.ExtrudeGeometry(armShape(L),{depth:t,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:3,curveSegments:32});eg.translate(0,0,-t/2);armC.set(ak,eg)}const m=new T.Mesh(eg,mColX);m.rotation.y=rot;g.add(m);
  [-1,1].forEach(sd=>{const r=new T.Group();r.rotation.y=rot;g.add(r);
   [[HB-.05,.016,mSl],[HB-.085,.009,mDk]].forEach(q=>{const bk=(2*L-.9)+','+q[1];let sg=armC.get(bk);if(!sg)armC.set(bk,sg=new T.BoxGeometry(2*L-.9,q[1],.008));const st=new T.Mesh(sg,q[2]);st.position.set(0,q[0],sd*(t/2+.024));r.add(st)});
   [-1,1].forEach(sx=>{const d=new T.Mesh(armD,mBd);d.position.set(sx*(L-.45),HB-.2,sd*(t/2+.022));r.add(d)})})};
 const ringC=new Map(),ring=(g,y,r,tube,m)=>{const k=r+','+tube;let rg=ringC.get(k);if(!rg)ringC.set(k,rg=new T.TorusGeometry(r,tube,10,64));const t=new T.Mesh(rg,m||mDk);t.rotation.x=Math.PI/2;t.position.y=y;g.add(t)};
 const shadowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),gr=x.createRadialGradient(64,64,10,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(.55,'rgba(0,0,0,.28)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
 const shMat=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
 const cGeo=colGeo(192,210);
 const shG=new T.PlaneGeometry(3.6,3.6),b1G=rb(1.95,.26,1.95,.14),b2G=rb(1.7,.2,1.7,.12),fxG=[new T.BoxGeometry(.024,.12,.012),new T.BoxGeometry(.012,.12,.024)],bsG=new T.LatheGeometry([[0,.46],[.86,.46],[.86,.54],[.8,.58],[.8,.62],[.84,.65],[.84,.7],[.72,.76],[.62,.82],[.58,.88],[0,.88]].map(a=>new T.Vector2(a[0],a[1])),48),ptG=new T.SphereGeometry(1,10,8),egG=new T.SphereGeometry(.05,10,8);
 H_COL.forEach(p=>{const g=new T.Group();g.position.set(p[0],0,p[1]);g.scale.set(1.25,1,1.25);S.add(g);
  {const sh=new T.Mesh(shG,shMat);sh.rotation.x=-Math.PI/2;sh.position.y=.007;g.add(sh)}
  /* yumuşatılmış çift kademeli kaide */
  {const b1=new T.Mesh(b1G,mCol);g.add(b1);const b2=new T.Mesh(b2G,mCol);b2.position.y=.26;g.add(b2);
   [-1,1].forEach(sx=>[0,1].forEach(ax=>[-.2,0,.2].forEach(o=>{const f=new T.Mesh(fxG[ax],mSl);f.position.set(ax?sx*.985:o*1.6,.13,ax?o*1.6:sx*.985);g.add(f)})))}
  g.add(new T.Mesh(bsG,mCol));
  ring(g,.66,.83,.016,mBz);
  g.add(new T.Mesh(cGeo,mCol));
  (()=>{const L=[[.96,.022]];for(let y=1.5,k=0;y<=19.5+DUP;y+=.6,k++)L.push([y,k%3?.013:.02]);return L})().forEach(b=>ring(g,b[0],A(b[0])+.012,b[1],mBz));
  ring(g,8.36+DY,A(8.36+DY)+.012,.022,mBz);ring(g,9.5+DY,A(9.5+DY)+.016,.014,mDk);ring(g,10.04+DY,A(10.04+DY)+.02,.016,mBz);
  g.add(new T.Mesh(leafGeo,mSl),new T.Mesh(veinGeo,mDk),new T.Mesh(pierGeo,mSl));
  /* aralarda yuvarlak küçük ahşap noktalar: çıtaların arasında (oluk sırtlarında) dikey diziler */
  {const im=new T.InstancedMesh(dotGeo,mBd,dotYs.length*FN),o=new T.Object3D();let n=0;
   dotYs.forEach(y=>arris.forEach(th=>{const r=surf(th,y,1)+.002;o.position.set(r*Math.cos(th),y,r*Math.sin(th));o.updateMatrix();im.setMatrixAt(n++,o.matrix)}));im.frustumCulled=false;g.add(im)}
  arm(g,1.6,.62,0);arm(g,1.6,.56,Math.PI/2);
  /* kiriş kesişimi: kara zemin + altında yuvarlak motifli (yumurta-boncuk) başlık, görsel 2'deki gibi */
  {const blk=M('#17100d',.55,.1),gold=M('#b8923a',.35,.8),bead=M('#d8c7a0',.5,.1);
   const pl=new T.Mesh(new T.BoxGeometry(2.7,.14,2.7),blk);pl.position.y=HB-.07;g.add(pl);
   [[0,1.3,2.7,.04],[0,-1.3,2.7,.04]].forEach(q=>{const f=new T.Mesh(new T.BoxGeometry(q[2],.03,.05),gold);f.position.set(q[0],HB-.145,q[1]);g.add(f);const f2=new T.Mesh(new T.BoxGeometry(.05,.03,q[2]),gold);f2.position.set(q[1],HB-.145,q[0]);g.add(f2)});
   const rs=new T.Mesh(new T.CylinderGeometry(.34,.34,.04,32),gold);rs.position.y=HB-.16;g.add(rs);
   for(let i=0;i<12;i++){const a=i*Math.PI/6,pt=new T.Mesh(ptG,bead);pt.scale.set(.07,.02,.16);pt.position.set(Math.cos(a)*.52,HB-.16,Math.sin(a)*.52);pt.rotation.y=-a+Math.PI/2;g.add(pt)}
   const eg=[Y1-.55,Y1-.2],E=36;eg.forEach((yy,k)=>{const im=new T.InstancedMesh(egG,k?gold:bead,E),o=new T.Object3D();for(let i=0;i<E;i++){const th=2*Math.PI*i/E+(k?Math.PI/E:0),r=surf(th,yy,1)+.02;o.position.set(r*Math.cos(th),yy,r*Math.sin(th));o.scale.set(1,k?1:1.45,1);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.frustumCulled=false;g.add(im)});
   ring(g,Y1-.7,A(Y1-.7)+.03,.03,gold);ring(g,Y1-.05,A(Y1-.05)+.03,.026,gold)}
  W.push({x1:p[0]-1.25,x2:p[0]+1.25,z1:p[1]-1.25,z2:p[1]+1.25})})}

/* ===== ÜST KAT (v1): ana salon iki katlı. Duvardan inen kabartmalı (oluklu) pilastrlar, balkon tablası + detaylı demir korkuluk, mermer kolonlu açıklıklar, kiriş kesişimlerinde minimal sarkık avizeler ===== */
if(performance.now()-__nt>40)await __nefes(0.545);(function(){
const mLt=M('#f3ecdb',.6,.02),mBr=M('#b8923a',.35,.8),mWn=M('#3a1218',.65,.04);
const DG=10.92;/* v108: +%30 *//* v82: üst kat galeri derinliği %20 */const R={},reg=(k,geo,mat)=>{R[k]={geo,mat,l:[]}};
const BX=new T.BoxGeometry(1,1,1),CY=new T.CylinderGeometry(.5,.5,1,12);
reg('bLt',BX,mLt);reg('bBr',BX,mBr);reg('bWn',BX,mWn);reg('cLt',CY,mLt);
const tP=new T.Vector3(),tQ=new T.Quaternion(),tS=new T.Vector3(),tE=new T.Euler();
const I=(k,w,x,y,z,sx,sy,sz,rx,ry,rz)=>{tP.set(x,y,z);tE.set(rx||0,ry||0,rz||0);tQ.setFromEuler(tE);tS.set(sx,sy,sz);R[k].l.push(w.m.clone().multiply(new T.Matrix4().compose(tP,tQ,tS)))};
const Yax=new T.Vector3(0,1,0),one=new T.Vector3(1,1,1);

const WL=[
 {px:0,pz:-.15,ry:0,len:2*HX,pil:H_PX,noLowCenter:1},
 {px:0,pz:H_ZB,ry:Math.PI,len:2*HX,pil:H_PX},
 {px:-(HX-.15),pz:H_ZM,ry:-Math.PI/2,len:H_LEN,du:0,pil:H_PUL},
 {px:HX-.15,pz:H_ZM,ry:Math.PI/2,len:H_LEN,du:0,pil:H_PUR}];
WL.forEach(w=>{w.m=new T.Matrix4().compose(new T.Vector3(w.px,0,w.pz),new T.Quaternion().setFromAxisAngle(Yax,w.ry),one)});
/* kabartmalı, oluklu pilastr: taban, oluk zemini + öne çıkan şeritler, akantus başlık */

/* balkon tablası, konsollar ve detaylı korkuluk */
const ledge=w=>{const L=w.len,Lr=L-.3;
 I('cLt',w,0,11.39,-.05,.2,L,.2,0,0,Math.PI/2);I('bBr',w,0,11.34,-.16,L,.04,.03);I('bLt',w,0,11.495,.5,Lr,.012,.9);I('bWn',w,0,11.496,1.6,Lr-1,.008,1.4)};
/* üst kat açıklığı: koyu zemin, iki mermer kolon, lento, bordo friz */

/* alt kat: pilastr aralarında pembe mermer pano + yeşil madalyon (eserler bu aralıklara denk gelir) */

WL.forEach(w=>ledge(w));

/* ===== ÜST KAT ÖN DUVARI (v2): fotoğraftaki gibi kemerli, pilastrlı, balüstradlı. Pilastrlar alt kat pilastrlarıyla (WL.pil) birebir aynı eksende ===== */
{
const F=13.225,YT=25.1+DUP;
const mLt2=M('#e8e1cf',.68,.02),mIr=M('#17130f',.45,.6),mGl=new T.MeshBasicMaterial({color:'#ffdc98'});
const BXg=new T.BoxGeometry(1,1,1),SPg=new T.SphereGeometry(1,8,6);
const batches=new Map();let cw=null;
const _q=new T.Quaternion(),_e=new T.Euler(),_p=new T.Vector3(),_s=new T.Vector3(),_m=new T.Matrix4();
const add=(mat,geo,x,y,z,sx,sy,sz,rx,ry,rz)=>{_p.set(x,y,z);_e.set(rx||0,ry||0,rz||0);_q.setFromEuler(_e);_s.set(sx,sy,sz);_m.compose(_p,_q,_s);_m.premultiply(cw.m);const g=geo.clone();g.applyMatrix4(_m);let b=batches.get(mat);if(!b){b=[];batches.set(mat,b)}b.push(g)};
const bx=(mat,x,y,z,w,h,d)=>add(mat,BXg,x,y,z,w,h,d,0,0,0);
const flush=()=>{batches.forEach((list,mat)=>{let nv=0,ni=0;list.forEach(g=>{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
 const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),IX=new Uint32Array(ni);let vo=0,io=0;
 list.forEach(g=>{const c=g.attributes.position.count;P.set(g.attributes.position.array,vo*3);N.set(g.attributes.normal.array,vo*3);if(g.attributes.uv)U.set(g.attributes.uv.array,vo*2);
  if(g.index){for(let k=0;k<g.index.count;k++)IX[io++]=g.index.array[k]+vo}else{for(let k=0;k<c;k++)IX[io++]=vo+k}vo+=c;g.dispose()});
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setAttribute('uv',new T.BufferAttribute(U,2));G.setIndex(new T.BufferAttribute(IX,1));
 const m=new T.Mesh(G,mat);m.frustumCulled=false;m.userData.noMap=1;S.add(m)});batches.clear()};
const exG=(sh,dep)=>{const g=new T.ExtrudeGeometry(sh,{depth:dep,bevelEnabled:false,curveSegments:40});g.translate(0,0,-dep/2);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/8,uv.getY(i)/8);return g};
/* balüstr: dönme (lathe) korkuluk direği */
const balG=new T.LatheGeometry([[0,0],[.07,0],[.07,.04],[.05,.065],[.045,.12],[.07,.19],[.095,.28],[.1,.34],[.08,.42],[.052,.5],[.045,.55],[.06,.61],[.06,.68],[0,.68]].map(p=>new T.Vector2(p[0],p[1])),10);

/* pilastr (alt kattaki pilastrla aynı u) */


/* ikiz yuvarlak sütunlar: gri mermer gövde, kabartmalı alt bilezik, oval madalyon, akantus + yumurta dizili başlık, kare tabla (alt ve üst kat aynı ölçü) */
const mkM=()=>{const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d'),R=Math.random;g.fillStyle='#8d8984';g.fillRect(0,0,512,1024);
 for(let i=0;i<140;i++){const x=R()*512,y=R()*1024,r=20+R()*90,h=g.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,i%2?'rgba(214,209,201,.22)':'rgba(70,66,66,.18)');h.addColorStop(1,'rgba(140,136,130,0)');g.fillStyle=h;g.fillRect(x-r,y-r,2*r,2*r)}
 const vein=(x,y,w,a,n,col)=>{g.strokeStyle=col;for(let k=0;k<n;k++){g.lineWidth=w*(1-k/n)+.3;g.beginPath();g.moveTo(x,y);a+=(R()-.5)*.8;x+=Math.cos(a)*18;y+=Math.sin(a)*18;g.lineTo(x,y);g.stroke();if(w>1.4&&R()<.12)vein(x,y,w*.45,a+(R()<.5?-.9:.9),n>>1,col)}};
 for(let i=0;i<22;i++)vein(R()*512,R()*1024,1+R()*3,1+R()*.5,24+R()*30|0,i%3?'rgba(244,240,233,.62)':'rgba(46,42,44,.45)');
 const t=new T.CanvasTexture(c);csFix(t);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
window.__mkM=mkM;
/* v229: gerçekçi mermer: bulutlu taş dokusu, dallanan ince damarlar, kristal benekler (yatayda dikişsiz) */
const MERMER=window.__mermer=(tip,sd)=>{const w=512,h=1024,h2=(x,y,s)=>{let q=(x*374761393+y*668265263+(s+sd)*974634777)|0;q=Math.imul(q^(q>>>13),1274126177);return((q^(q>>>16))>>>0)/4294967296},
 n=(x,y,px,py,s)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),a=((i%px)+px)%px,b=(a+1)%px,c=((j%py)+py)%py,d=(c+1)%py,A=h2(a,c,s),B=h2(b,c,s),C_=h2(a,d,s),D_=h2(b,d,s);return A+(B-A)*u+(C_-A)*v+(A-B-C_+D_)*u*v},
 fb=(x,y,p,s)=>n(x*p,y*2*p,p,2*p,s)*.5+n(x*p*2,y*4*p,2*p,4*p,s+1)*.27+n(x*p*4,y*8*p,4*p,8*p,s+2)*.15+n(x*p*9,y*18*p,9*p,18*p,s+3)*.08,
 K=tip==='acik'?[[198,186,177],[172,155,146],[222,214,205],[128,108,101]]:[[190,146,131],[160,110,96],[216,188,173],[116,70,61]];
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x/w,Y=y/h,wx=fb(X,Y,3,1)-.5,wy=fb(X,Y,3,11)-.5,a=fb(X+wx*.28,Y+wy*.16,3,21),b=fb(X+wy*.3,Y+wx*.2,6,31),q=n(x/2.2,y/2.2,233,466,41);
  let v1=1-Math.abs(2*fb(X+wx*.5,Y+wy*.3,2,51)-1),v2=1-Math.abs(2*fb(X-wy*.45,Y+wx*.3,3,61)-1);v1=Math.pow(Math.max(0,v1),26)*(.35+.65*b);v2=Math.pow(Math.max(0,v2),34)*(.3+.7*a);
  const t=Math.max(0,Math.min(1,(a-.32)*2.6)),m=Math.max(0,Math.min(1,(b-.5)*3)),i=(y*w+x)*4;
  for(let k=0;k<3;k++){let z=K[1][k]+(K[0][k]-K[1][k])*t;z+=(K[2][k]-z)*m*.55;z+=(K[3][k]-z)*v2*.62;z+=((k?236-k*5:240)-z)*v1*.78;d[i+k]=z*(.955+.09*q)}d[i+3]=255}
 g.putImageData(im,0,0);const t=new T.CanvasTexture(c);try{csFix(t)}catch(e){}t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
const mkPk=()=>window.__pembe||(window.__pembe=MERMER('pembe',3)),mkPkL=()=>MERMER('acik',17);
const mGM=new T.MeshStandardMaterial({map:mkPk(),roughness:.34,metalness:0}),mWh=M('#e6decd',.65,.02),mAc=M('#cdbf9f',.55,.1);
const mGL=new T.MeshStandardMaterial({map:mkPkL(),roughness:.3,metalness:.05});
const G_={cy:new T.CylinderGeometry(1,1,1,14),sh:new T.CylinderGeometry(.27,.31,1,28,1,true),dr:new T.CylinderGeometry(.33,.33,1,28,1,true),to:new T.TorusGeometry(1,.1,6,22),cu:new T.TorusGeometry(1,.2,6,14,Math.PI*1.5),sp:new T.SphereGeometry(1,8,6),bx:BXg};
let ZC=0;const col={},TK=.95,SPC=1.3,K=1.2*TK;/* v82: gövde %10 kalın, ikiz aralığı %30 geniş */
const put=(g,mat,u,y,z,sx,sy,sz,rx,ry,rz)=>{const k=g+mat.uuid;(col[k]||(col[k]={g:G_[g],mat,l:[]})).l.push(new T.Matrix4().compose(new T.Vector3(u,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0,'YXZ')),new T.Vector3(sx,sy,sz)).premultiply(cw.m))};

const twin=(u,y0,y1,OFS)=>{const z=ZC,H=y1-y0,HP=Math.PI/2;
 (OFS||[-.43*SPC,.43*SPC]).forEach(o=>{const x=u+o,ring=(y,r,m,t)=>put('to',m,x,y,z,r*K,r*K,(t||r)*K,HP);
  put('bx',mWh,x,y0+.12,z,.86*TK,.24,.86*TK);ring(y0+.31,.35,mWh,.7);ring(y0+.47,.32,mWh);
  const a0=y0+.5,a1=y1-.95,d=H*.27;put('sh',mGM,x,(a0+a1)/2,z,K,a1-a0,K);put('dr',mGM,x,a0+d/2,z,K,d,K);
  [a0,a0+d].forEach(y=>{ring(y,.34,mWh);ring(y+.07,.33,mAc,.18)});ring(a1,.29,mWh);
  for(let i=0;i<8;i++){const a=i*Math.PI/4,at=(r,y,g,m,sx,sy,sz,rx,rz,da)=>{const b=a+(da||0);put(g,m,x+Math.cos(b)*r*K,y,z+Math.sin(b)*r*K,sx,sy,sz,rx,HP-b,rz)};
   /* alt bilezik kabartması: karşılıklı kıvrımlar, yaprak, boncuk */
   /* v98_9: pembe sütun gövdesindeki beyaz bilezik kabartması (kıvrımlar + mil) kaldırıldı */
   /* akantus: iki sıra yaprak */
   at(.3,y1-.76,'sp',mWh,.1,.24,.05,.22,0);at(.31,y1-.57,'sp',mWh,.085,.2,.05,.45,0,Math.PI/8);at(.38,y1-.43,'sp',mWh,.05,.05,.06,0,0)}
  ring(y1-.4,.32,mWh);
  for(let i=0;i<16;i++){const a=i*Math.PI/8;put('sp',mWh,x+Math.cos(a)*.34*K,y1-.28,z+Math.sin(a)*.34*K,.062,.11,.062)}
  put('sh',mWh,x,y1-.56,z,K*1.02,.82,K*1.02);ring(y1-.18,.34,mAc,.2);put('bx',mWh,x,y1-.08,z,.86*TK,.16,OFS?Math.min(.64,.86*TK):.86*TK);
  /* v98_9: gövde ortasındaki beyaz madalyon kaldırıldı */})};

const flushCol=()=>{Object.values(col).forEach(r=>{const im=new T.InstancedMesh(r.g,r.mat,r.l.length);r.l.forEach((m,i)=>im.setMatrixAt(i,m));im.frustumCulled=false;im.userData.noMap=1;S.add(im)})};
const WLs=[{px:0,pz:-.15,ry:0,len:2*HX,pil:H_PX},
 {px:0,pz:H_ZB,ry:Math.PI,len:2*HX,pil:H_PX},
 {px:-(HX-.15),pz:H_ZM,ry:-Math.PI/2,len:H_LEN,du:0,pil:H_PUL},
 {px:HX-.15,pz:H_ZM,ry:Math.PI/2,len:H_LEN,du:0,pil:H_PUR}];
/* gerçek tavan ve kiriş yüksekliği: sahnedeki ahşap kirişlerin ve salon tavanının ölçüsünden alınır (el hesabı yerine) */
let CEIL_Y=null,BEAM_Y0=null;
try{S.updateMatrixWorld(true);
 S.traverse(o=>{if(!o.isMesh||!o.geometry||o.material!==mBeamW)return;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.x-b.min.x>20||b.max.z-b.min.z>20){BEAM_Y0=BEAM_Y0===null?b.min.y:Math.min(BEAM_Y0,b.min.y);CEIL_Y=Math.max(CEIL_Y||0,b.max.y)}});
 if(typeof ceilingMeshes!=='undefined')ceilingMeshes.forEach(c=>{const p=c.mesh.geometry.parameters;if(p&&p.width>HX*1.5)CEIL_Y=Math.max(CEIL_Y||0,c.mesh.position.y)})}catch(e_){console.warn('tavan ölçümü:',e_)}
WLs.forEach(w=>{cw={m:new T.Matrix4().compose(new T.Vector3(w.px,0,w.pz),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),w.ry),new T.Vector3(1,1,1))};
  /* v63: üst saçak (korniş) + hemen altında dentil (diş kesimi) sırası */
  /* v88: eski üst saçak + diş sırası kaldırıldı; yerini ovalli korniş hattı (kemerlerin üstünde) alıyor */
  /* gri sütunlar yalnız üst katta, tavan kirişlerinin duvara oturduğu eksenlerde; başlıktan kornişe kavisli konsolla bağlanır */
  
  /* ===== v68: açık galeri (referans fotoğraf): ana kolon | korkuluk | gri mermer sütun | korkuluk | ana kolon; üstte kabartmalı friz ===== */
  const AP={};

  
  /* friz süsleri: hepsi duvar yüzüne (z=-.25) gömülü/değen; rozet + sarkıt + yaprak/meyve çelengi */

  
  AP.arch=[];AP.cols=[];const HW=w.pz===H_ZM?(-.15-H_ZB)/2:HX-.15,KO=HW;AP.bays=[{i:1,oL:-KO,oR:KO}];
  /* v117: köşe yayı yardımcıları (alt kat korniş yayıyla aynı: R=2,1; merkez salon içinde). Yay yalnız uzun duvarların çerçevesinde çizilir */
  const RA=2.1,CXa=KO-RA,NAS=32,La=RA*Math.PI/2,Pa=(sg,r,a)=>[sg*(CXa+r*Math.cos(a)),-RA+r*Math.sin(a)];
  const ringS=(sg,rIn,rOut,y0,y1,mat)=>{const sh=new T.Shape();for(let i=0;i<=NAS;i++){const p=Pa(sg,rOut,Math.PI/2*i/NAS);i?sh.lineTo(p[0],-p[1]):sh.moveTo(p[0],-p[1])}for(let i=NAS;i>=0;i--){const p=Pa(sg,rIn,Math.PI/2*i/NAS);sh.lineTo(p[0],-p[1])}sh.closePath();const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,y0,0);add(mat,g,0,0,0,1,1,1)};
  const frA=(sg,s_,r)=>{r=r||RA;const a=Math.PI/2-s_/RA,c=Math.cos(a),sn=Math.sin(a);return{x:sg*(CXa+r*c),z:-RA+r*sn,nx:-sg*c,nz:-sn,th:Math.atan2(sg*c,sn),tx:sn,tz:-sg*c}};
  AP.bays.forEach(B=>{const len=B.oR-B.oL,n=w.len<60?4:5;B.n=n;B.cols=[];B.cut=[];/* uzun duvarlarda ara payeler tavan kirişi eksenlerine oturur (H_XB), yan duvarlarda eşit aralık */B.pp=[];for(let k=0;k<=n;k++)B.pp.push(w.len>60?[B.oL,H_XB[0],H_XB[1],H_XB[3],H_XB[4],B.oR][k]:B.oL+k*len/n);
  {for(let k=0;k<n;k++){const sg_=B.pp[k+1]-B.pp[k],Wc_=sg_-1.4,eL_=B.pp[k]+.7;B.cut.push({u:eL_+.21*Wc_,gp:.3},{u:eL_+Wc_-.21*Wc_,gp:.3});if(k<n-1){B.cols.push({u:B.pp[k+1],ys:22.6});B.cut.push({u:B.pp[k+1],gp:.5})}}B.cut.sort((a,b)=>a.u-b.u)}for(let k=0;k<n;k++)AP.arch.push({c:(B.pp[k]+B.pp[k+1])/2})});
  AP.bays.forEach(B=>{const {oL,oR}=B;
   /* v87: sutun ve korkuluk ayni hatta (tabla kenari), korkuluk her sutunun yanindan gecer. Duvar/kemer arkada, lento parcasi sutunun ustunde */
   const nB=B.n,SPR=20.715,PWd=1.4,wallZ=0,FZ=-.25;
   const wallS=sh=>add(mCream,exG(sh,.5),0,0,wallZ,1,1,1,0,0,0);
   for(let k=0;k<nB;k++){const pc0=B.pp[k],pc1=B.pp[k+1],eL=pc0+PWd/2,eR=pc1-PWd/2,Wc=eR-eL,ocx=(eL+eR)/2,rx=.29*Wc-.31,ry=Math.min(rx,1.7),sw=.30*Wc;
    {const A_=new T.Shape();A_.moveTo(eL,SPR);A_.lineTo(ocx-rx,SPR);A_.lineTo(ocx-rx,YT);A_.lineTo(eL,YT);A_.closePath();wallS(A_);
     const B_=new T.Shape();B_.moveTo(ocx+rx,SPR);B_.lineTo(eR,SPR);B_.lineTo(eR,YT);B_.lineTo(ocx+rx,YT);B_.closePath();wallS(B_);
     const C_=new T.Shape();C_.moveTo(ocx-rx,SPR);C_.absellipse(ocx,SPR,rx,ry,Math.PI,0,true);C_.lineTo(ocx+rx,YT);C_.lineTo(ocx-rx,YT);C_.closePath();wallS(C_)}
    {const o=new T.Shape(),o2=new T.Shape(),a1=rx+.42,b1=ry+.42,a2=rx+.62,b2=ry+.62;
     o.moveTo(ocx-a1,SPR);o.absellipse(ocx,SPR,a1,b1,Math.PI,0,true);o.lineTo(ocx+rx,SPR);o.absellipse(ocx,SPR,rx,ry,0,Math.PI,false);o.closePath();add(mLt2,exG(o,.24),0,0,FZ-.12,1,1,1,0,0,0);
     o2.moveTo(ocx-a2,SPR);o2.absellipse(ocx,SPR,a2,b2,Math.PI,0,true);o2.lineTo(ocx+a1,SPR);o2.absellipse(ocx,SPR,a1,b1,0,Math.PI,false);o2.closePath();add(mLt2,exG(o2,.12),0,0,FZ-.06,1,1,1,0,0,0);
     bx(mLt2,ocx,SPR+ry+.25,FZ-.16,.44,.5,.3);bx(mLt2,ocx,SPR+ry+.55,FZ-.16,.56,.1,.34);bx(mLt2,ocx,SPR+ry-.1,FZ-.16,.3,.22,.24);
     add(mLt2,SPg,ocx-.2,SPR+ry-.12,FZ-.16,.1,.1,.12);add(mLt2,SPg,ocx+.2,SPR+ry-.12,FZ-.16,.1,.1,.12)}
    /* v88: başlık blokları yarıya indi (en ve boy), sütun eksenine ortalandı; kemer halkası da aynı eksene oturur */
    [eL+.21*Wc,eR-.21*Wc].forEach(xc=>{const bw=sw*.5,y0=20.1;
     bx(mLt2,xc,y0+.05,0,bw,.1,.9);bx(mGL,xc,y0+.25,0,bw-.06,.3,.8);bx(mLt2,xc,y0+.43,0,bw+.04,.06,.96);
     for(let q=xc-bw/2+.1;q<xc+bw/2-.04;q+=.12)bx(mLt2,q,y0+.49,-.49,.06,.05,.05);
     bx(mLt2,xc,y0+.55,0,bw+.06,.07,1.02);bx(mLt2,xc,y0+.6,0,bw+.08,.03,1.06)});
    /* v229: pembe sütun başlığı ile taş blok, blok ile kemer arası yumuşak kavisli silme; kemer çevresinde ince boncuk dizisi */
    [eL+.21*Wc,eR-.21*Wc].forEach(xc=>{const bw=sw*.5;
     /* keskin gönyeli silme: yüz boyunca yumuşak, köşede düzgün birleşim */
     const GON=window.__gon=window.__gon||((pr,w,d)=>{const pos=[],ix=[];[[1,1,-1,1],[-1,1,-1,-1],[-1,-1,1,-1],[1,-1,1,1]].forEach(([a,b,c,e])=>{const k=pos.length/3;pr.forEach(([o,y])=>pos.push(a*(w/2+o),y,b*(d/2+o),c*(w/2+o),y,e*(d/2+o)));for(let j=0;j<pr.length-1;j++){const q=k+j*2;ix.push(q,q+2,q+1,q+1,q+2,q+3)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));g.setIndex(ix);g.computeVertexNormals();return g});
     add(mLt2,GON([[-.45,19.99],[-.12,19.99],[-.12,20.005],...OGE(-.105,.0,20.015,20.12,10),[.025,20.135],[.025,20.165],[0,20.17]],bw,.9),xc,0,0,1,1,1);
     add(mLt2,GON([[.02,20.72],[.02,20.745],...OGE(0,-.2,20.755,21.0,12),[-.24,21.005]],bw+.08,1.06),xc,0,0,1,1,1);
     const nb=Math.round((bw+.02)/.13);for(let i=0;i<=nb;i++)add(mAc,SPg,xc-(bw+.02)/2+(bw+.02)*i/nb,20.745,-.565,.03,.03,.022)});
    {const A=rx+.5,B=ry+.5,n=Math.round(Math.PI*(A+B)/2/.17);for(let i=2;i<n-1;i++){const t=Math.PI*i/n;if(Math.abs(t-Math.PI/2)<.16)continue;add(mAc,SPg,ocx+A*Math.cos(t),SPR+B*Math.sin(t),FZ-.13,.036,.036,.026)}}
    ZC=0;twin(eL+.21*Wc,F,20.1,[0]);twin(eR-.21*Wc,F,20.1,[0])}
   {const us_=[];for(let k=0;k<=nB;k++)us_.push(B.pp[k]);us_.forEach((u0,ii)=>{
     /* köşe: iki duvarın uç payesi yerine köşe noktasına ortalanmış TEK, kare paye (yalnız uzun duvarlar çizer) */
     const E_=(ii===0||ii===nB);if(E_)return;/* v117: 4 köşe payesi kaldırıldı; köşe R=2,1 yayla dönüyor */const u=E_?(ii===0?-HW+.6:HW-.6):u0,zz=E_?-.4:0;
     const pz=.4+zz,Dp=E_?1.4:1.3,DB=E_?1.62:1.45,bz=E_?0:.325,HT=(CEIL_Y||(23+DUP))+3.45/* v98_8: salon tavanı ve kirişleri sonradan (v67) +2×1,725 m yükseltiliyor, paye bu dönüşüme girmediği için tavana ulaşmıyordu */,BY0=BEAM_Y0?BEAM_Y0+3.45:(HT-.915),fr=bz-DB/2;
     /* v98_9: yeni paye: zemin kat silmesinden tavana kadar TEK, dümdüz gövde (katman/basamak yok); ön yüzü korniş çıkıntısının (0,86) önüne çıkar, kornişi payenin olduğu yerde keser. Üzerinde çerçeveli kabartma alan: yan oluklar, orta mil ve baklava (çiçeksi motif yok). Korkuluk payenin yan yüzüne gömülür */
     {const CT=HT+.03,zF=E_?-1.28:-1.12,zE=.3,Wp=1.4,yB=F,yT=CT,zc_=(zF+zE)/2,Dd=zE-zF,CY=window.__cyU||(window.__cyU=new T.CylinderGeometry(1,1,1,12));
      bx(mLt2,u,(yB+yT)/2,zc_,Wp,yT-yB,Dd);
      [-1,1].forEach(q=>add(mLt2,window.__cyU,u+q*Wp/2,(yB+yT)/2,zF,.05,yT-yB,.05,0,0,0));
      bx(mAc,u,yB+.95,zF-.012,1.04,1.34,.02);bx(mGM,u,yB+.95,zF-.022,.92,1.22,.02);
      const yA=yB+2.2,yE=yT-1.1,hh=yE-yA,ym_=(yA+yE)/2,frm=(w_,t,d,y0_,y1_)=>{const h_=y1_-y0_,yc_=(y0_+y1_)/2;[-1,1].forEach(q=>{bx(mLt2,u+q*(w_/2-t/2),yc_,zF-d/2,t,h_,d)});[y0_,y1_].forEach(y=>bx(mLt2,u,y,zF-d/2,w_,t,d))};
      if(hh>1.2){frm(1.12,.07,.05,yA,yE);frm(.84,.04,.04,yA+.2,yE-.2);
       [-.27,.27].forEach(o=>bx(mLt2,u+o,ym_,zF-.03,.07,hh-.75,.06));
       bx(mLt2,u,ym_,zF-.025,.05,hh-.75,.05);
       const nL=Math.max(2,Math.round(hh/1.9));
       for(let i=0;i<nL;i++){const y=yA+.55+(hh-1.1)*(i+.5)/nL;add(mLt2,BXg,u,y,zF-.04,.26,.26,.06,0,0,Math.PI/4);add(mAc,BXg,u,y,zF-.07,.13,.13,.04,0,0,Math.PI/4)}}
      /* v116: ön yüzdeki kabartma dekor yan yüzlere de uygulanır (köşe payelerinde yalnız iç yan); duvar yüzüne (z=-.25) kadar, duvara taşmaz. Duvar ile paye arasında payeyi saran ince çıta */
      {const zW=-.25,Dx=zW-zF,zs=(zF+zW)/2,Wo=Dx-.2,Wi=Wo-.16;
       [-1,1].filter(q=>!E_||q===(u<0?1:-1)).forEach(q=>{
        const fS=(wz,t,d,y0_,y1_)=>{const h_=y1_-y0_,yc_=(y0_+y1_)/2,xc=u+q*(Wp/2+d/2);[-1,1].forEach(r=>bx(mLt2,xc,yc_,zs+r*(wz/2-t/2),d,h_,t));[y0_,y1_].forEach(y=>bx(mLt2,xc,y,zs,d,t,wz))};
        if(hh>1.2){fS(Wo,.07,.05,yA,yE);fS(Wi,.04,.04,yA+.2,yE-.2);
         [-.13,.13].forEach(o=>bx(mLt2,u+q*(Wp/2+.03),ym_,zs+o,.06,hh-.75,.05));
         bx(mLt2,u+q*(Wp/2+.025),ym_,zs,.05,hh-.75,.04);
         const nLs=Math.max(2,Math.round(hh/1.9));for(let i=0;i<nLs;i++){const y=yA+.55+(hh-1.1)*(i+.5)/nLs;add(mLt2,BXg,u+q*(Wp/2+.03),y,zs,.06,.22,.22,Math.PI/4,0,0);add(mAc,BXg,u+q*(Wp/2+.05),y,zs,.04,.11,.11,Math.PI/4,0,0)}}
        /* ince çıta: duvar yüzünde, payenin yan yüzüne bitişik, payeyi saran dar silme + altın filet */
        {const y0c=SPR,y1c=CT,yc=(y0c+y1c)/2,hc=y1c-y0c;
         bx(mLt2,u+q*(Wp/2+.035),yc,zW-.02,.07,hc,.04);
         bx(mAc,u+q*(Wp/2+.075),yc,zW-.02,.014,hc,.045);
         bx(mLt2,u+q*(Wp/2+.035),y0c-.03,zW-.025,.09,.06,.05)}
       })}
      /* v99_2: paye–tavan/kiriş birleşimi: gövdeden tavana yumuşak, içbükey genişleyen TEK kabartma; kirişler içine girer. Yüzeyi izleyen ince çıtalar (taban yakası, ara kuşaklar, yuvarlak dudak) + kiriş girişini kavisle saran ince çıta çerçeve */
      {
       /* v116: kavisli başlık kaldırıldı: gövde tavana dümdüz çıkar */

       
        {const p_=new T.Vector3(u,0,0).applyMatrix4(cw.m),e_=cw.m.elements;(window.__pz||(window.__pz=[])).push([p_.x,p_.z,e_[0],e_[2]])}
        /* v103: kolon-duvar-korniş birleşimi: kolonun iki yanında, korniş kademelerini izleyip kolona kavisle dönen dolgu */
        
        /* v102: ahşap kiriş-kolon birleşimi: altta içbükey konsol + yanlarda kavisli ahşap dolgu (köşe payelerine kiriş gelmez) */
        if(!E_&&BY0<CT){
          /* v115: kirişin oturduğu yumuşak başlık: alttan üste genişleyen tablalar, yuvarlak silmeler, yumurta dizisi */
          const zB=zF-.3;[[.82,.16,-.56],[.92,.14,-.42],[1.08,.18,-.26],[1.16,.1,-.12]].forEach(([hw,h,dy],n)=>{const y=BY0+dy+.05,zf=zB-.08-n*.09;
           bx(n%2?mAc:mLt2,u,y,(zf+zE)/2,2*hw,h,zE-zf);add(mLt2,window.__cyU,u,y,zf,h/2,2*hw,h/2,0,0,Math.PI/2);[-1,1].forEach(q=>{add(mLt2,window.__cyU,u+q*hw,y,(zf+zE)/2,h/2,zE-zf,h/2,Math.PI/2);add(mLt2,SPg,u+q*hw,y,zf,h/2,h/2,h/2)})});
          for(let k=-4;k<=4;k++)add(mLt2,SPg,u+k*.2,BY0-.21,zB-.34,.07,.1,.06)}}
      return}
      })}
  });
  /* sıralı korniş basamakları: kemer taçlarının üstünde, duvara oturur */
  {const Tt=HW-RA,Lw=2*Tt,B_pp=()=>AP.bays[0].pp.slice(1,-1);bx(mLt2,0,23.15,-.12,Lw,.1,.5);bx(mLt2,0,23.27,-.18,Lw,.14,.62);bx(mLt2,0,23.48,-.31,Lw,.32,.12);bx(mLt2,0,23.81,-.36,Lw,.34,.28);
   /* v117: düz kısım teğet noktada biter; köşede aynı basamaklı profil yay boyunca döner, kırmızı noktalar yayda aynı aralıkla devam eder */
   {const nD=Math.max(1,Math.round((Lw-.66)/.6)),spD=(Lw-.66)/nD;for(let k=0;k<=nD;k++){const q=-Tt+.33+k*spD;if(![...B_pp()].some(p=>Math.abs(q-p)<1.55))add(mRose,SPg,q,23.48,-.38,.07,.07,.04)}}
   if(w.len>60)[-1,1].forEach(sg=>{
    [[-.37,.13,23.10,23.20],[-.49,.13,23.20,23.34],[-.37,-.25,23.32,23.64],[-.50,-.22,23.64,23.98]].forEach(([z0,z1,y0,y1])=>ringS(sg,RA+z0,RA+z1,y0,y1,mLt2));
    for(let j=0;j<5;j++){const f=frA(sg,(j+.5)*La/5,RA-.38);add(mRose,SPg,f.x,23.48,f.z,.07,.07,.04,0,f.th,0)}
    /* köşe duvarı: yay üzerinde kemer başlangıcı hizasından (20,715) saçağa kadar kesintisiz duvar; iç yüzü düz duvarların iç yüzüne teğet */
    {const sh=new T.Shape(),pts=[];for(let i=0;i<=NAS;i++)pts.push(Pa(sg,RA-.25,Math.PI/2*i/NAS));pts.push([sg*CXa,.245],[sg*(KO+.245),.245],[sg*(KO+.245),-RA]);
     pts.forEach((p,i)=>i?sh.lineTo(p[0],-p[1]):sh.moveTo(p[0],-p[1]));sh.closePath();
     const g=new T.ExtrudeGeometry(sh,{depth:YT-20.715,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,20.715,0);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/8,uv.getY(i)/8);add(mCream,g,0,0,0,1,1,1)}})}
  /* korkuluk: ana kolon/duvar ucundan gri mermer sütuna; uçlar gövdeye gömülü: kolonun içinden geçmez, havada kalmaz */
  {const m0=cw.m,H=new T.Matrix4().makeTranslation(0,F,0).multiply(new T.Matrix4().makeScale(1,1.15*1.19,1)).multiply(new T.Matrix4().makeTranslation(0,-F,0)),gu=KO-RA;
  AP.bays.forEach(B=>{const gms=B.cut,segs=[];let s0=B.i===1?-gu:B.oL-.1;gms.forEach(g=>{segs.push([s0,g.u-g.gp]);s0=g.u+g.gp});segs.push([s0,gu]);
  cw.m=m0.clone().multiply(H);
  segs.forEach(([s0,s1],si_)=>{const c=(s0+s1)/2,Lb=s1-s0;if(Lb<.6)return;const L2=Lb-.5,nb_=Math.max(1,Math.round(L2/3.3)),endS=(si_===0||si_===segs.length-1),n=endS?Math.max(1,Math.min(nb_*6,Math.round(L2/.45))):nb_*6,st_=L2/n;/* v98_9: beyaz kalın direkler 1/3 azaldı (her 4 aralıkta bir → her 6 aralıkta bir), ince çubuk aralığı aynı *//* v82: eşit bölmeler, her 4 aralıkta bir kalın direk */
   bx(mLt2,c,F+.15,0,Lb,.3,.34);bx(mLt2,c,F+.33,0,Lb,.06,.4);bx(mAc,c,F+.365,0,Lb,.012,.36);
   bx(mLt2,c,F+1.1,0,Lb,.07,.3);bx(mLt2,c,F+1.2,0,Lb,.12,.38);bx(mAc,c,F+1.265,0,Lb,.012,.34);
   bx(mIr,c,F+.42,0,Lb,.035,.06);bx(mIr,c,F+1.04,0,Lb,.035,.06);
   for(let k=0;k<=n;k++){const u=s0+.25+k*st_;
    if(k%6===0||(endS&&k===n)){bx(mLt2,u,F+.77,0,.24,.9,.28);bx(mLt2,u,F+1.31,0,.34,.08,.44);bx(mLt2,u,F+.4,0,.32,.1,.38);bx(mAc,u,F+.77,-.145,.1,.5,.01);put('sp',mAc,u,F+1.47,0,.11,.12,.11);put('sp',mAc,u,F+1.37,0,.14,.04,.14)}
    else{bx(mIr,u,F+.73,0,.05,.62,.05);put('sp',mAc,u,F+1.08,0,.05,.05,.05)}}
   for(let k=0;k<n;k++){const u=s0+.25+(k+.5)*st_;bx(mIr,u,F+.73,0,.022,.62,.022);
    put('to',mIr,u,F+.73,0,.12,.12,.12);put('sp',mAc,u,F+.73,0,.04,.04,.035);
    add(mAc,BXg,u,F+.97,0,.07,.07,.03,0,0,Math.PI/4);add(mAc,BXg,u,F+.5,0,.07,.07,.03,0,0,Math.PI/4);
    [-1,1].forEach(e=>{put('to',mIr,u+e*.19,F+.73,0,.055,.055,.055);bx(mIr,u+e*.12,F+.73,0,.014,.5,.014);put('sp',mAc,u+e*.19,F+.73,0,.02,.02,.02)})}});});
  /* gri köşe sütununa dönen kısa kol: sütuna değer, içinden geçmez */
  /* v117: köşe korkuluğu: alt kat korniş yayıyla aynı yarıçap; ray, direkler ve süsler yay boyunca düz kısımla aynı ölçü/aralıkta */
  if(w.len>60){cw.m=m0.clone().multiply(H);[-1,1].forEach(sg=>{
   [[.17,F,F+.3,mLt2],[.2,F+.3,F+.36,mLt2],[.18,F+.359,F+.371,mAc],[.15,F+1.065,F+1.135,mLt2],[.19,F+1.14,F+1.26,mLt2],[.17,F+1.259,F+1.271,mAc],[.03,F+.4025,F+.4375,mIr],[.03,F+1.0225,F+1.0575,mIr]].forEach(([hw_,y0,y1,mt])=>ringS(sg,RA-hw_,RA+hw_,y0,y1,mt));
   const m_=7;
   for(let j=0;j<m_;j++){const f=frA(sg,(j+.5)*La/m_);
    if(j===3){add(mLt2,BXg,f.x,F+.77,f.z,.24,.9,.28,0,f.th,0);add(mLt2,BXg,f.x,F+1.31,f.z,.34,.08,.44,0,f.th,0);add(mLt2,BXg,f.x,F+.4,f.z,.32,.1,.38,0,f.th,0);add(mAc,BXg,f.x+f.nx*.145,F+.77,f.z+f.nz*.145,.1,.5,.01,0,f.th,0);put('sp',mAc,f.x,F+1.47,f.z,.11,.12,.11);put('sp',mAc,f.x,F+1.37,f.z,.14,.04,.14)}
    else{add(mIr,BXg,f.x,F+.73,f.z,.05,.62,.05,0,f.th,0);put('sp',mAc,f.x,F+1.08,f.z,.05,.05,.05)}}
   for(let j=0;j<=m_;j++){const f=frA(sg,j*La/m_);
    add(mIr,BXg,f.x,F+.73,f.z,.022,.62,.022,0,f.th,0);put('to',mIr,f.x,F+.73,f.z,.12,.12,.12,0,f.th,0);put('sp',mAc,f.x,F+.73,f.z,.04,.04,.035);
    add(mAc,BXg,f.x,F+.97,f.z,.07,.07,.03,0,f.th,Math.PI/4);add(mAc,BXg,f.x,F+.5,f.z,.07,.07,.03,0,f.th,Math.PI/4);
    [-1,1].forEach(e=>{const px=f.x+f.tx*e*.19,pz=f.z+f.tz*e*.19;put('to',mIr,px,F+.73,pz,.055,.055,.055,0,f.th,0);add(mIr,BXg,f.x+f.tx*e*.12,F+.73,f.z+f.tz*e*.12,.014,.5,.014,0,f.th,0);put('sp',mAc,px,F+.73,pz,.02,.02,.02)})}})}
  cw.m=m0}
  AP.bays.forEach(B=>{for(let k=0;k<B.pp.length-1;k++)(window.__bays||(window.__bays=[])).push([k,k+1].map(i=>new T.Vector3(B.pp[i],0,0).applyMatrix4(cw.m)))});
  });
flush();flushCol();
/* fener tipi avizeler (ışık kaynağı yok; parlayan cam) */
{const HI=HX-.15,d=(.55+DG-1.34)/2,Z0_=-.15,Z1_=H_ZB,pos=(window.__bays||[]).map(([p,q])=>{const x=(p.x+q.x)/2,z=(p.z+q.z)/2;
  return Math.abs(p.x-q.x)<.5?[Math.sign(x)*(HI+d),z]:[x,z>(Z0_+Z1_)/2?Z0_+d:Z1_-d]});
 const gold=M('#a8863c',.35,.8),fl=new T.MeshBasicMaterial({color:'#ffe7b5'}),top=23.75+DUP,y=20.4,G=new T.Group(),V=(a,b,c)=>new T.Vector3(a,b,c);
 const add=(g,m,px,py,pz)=>{const o=new T.Mesh(g,m);o.position.set(px,py,pz);G.add(o);return o};
 add(new T.CylinderGeometry(.85,.85,.09,32),mLt2,0,top-.01,0);add(new T.TorusGeometry(.72,.05,8,32),gold,0,top-.07,0).rotation.x=Math.PI/2;add(new T.CylinderGeometry(.5,.35,.18,24),gold,0,top-.12,0);
 const link=new T.TorusGeometry(.09,.022,6,12),hub=y+1.5;for(let h=top-.24,k=0;h>hub;h-=.14,k++)add(link,gold,0,h,0).rotation.y=k%2*Math.PI/2;
 add(new T.SphereGeometry(.2,16,12),gold,0,hub,0);add(new T.CylinderGeometry(.05,.05,1.7,8),gold,0,y+.7,0);add(new T.SphereGeometry(.24,16,12),gold,0,y-.15,0);
 [[1.15,y,.06],[.55,y+.55,.035]].forEach(([r,h,t])=>add(new T.TorusGeometry(r,t,8,48),gold,0,h,0).rotation.x=Math.PI/2);
 const kC1=new T.CylinderGeometry(.11,.06,.09,12),kC2=new T.CylinderGeometry(.04,.04,.36,8),kSp=new T.SphereGeometry(.05,8,8),kOc=new T.OctahedronGeometry(.08);
 for(let k=0;k<8;k++){const a=k*Math.PI/4,c=Math.cos(a),s_=Math.sin(a),p=(r,h)=>V(c*r,h,s_*r),tube=(q,r)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(q),24,r,6,false),gold,0,0,0);
  tube([p(.04,hub),p(.5,y+1),p(.9,y+.15),p(1.15,y)],.03);tube([p(.05,y-.15),p(.6,y-.45),p(1.15,y)],.028);
  add(kC1,gold,c*1.15,y+.08,s_*1.15);add(kC2,mLt2,c*1.15,y+.3,s_*1.15);add(kSp,fl,c*1.15,y+.53,s_*1.15).scale.y=1.8;
  add(kOc,mGl,c*1.15,y-.16,s_*1.15).scale.y=1.7}
 window.__chand={g:G,top};
 pos.forEach(([x,z])=>{const o=G.clone();o.position.set(x,0,z);o.userData.noMap=1;S.add(o)})}
}
{const HXi=HX-.15,mFl=M('#c9bda2',.55,.05),mCe=mCream,Z0=-.15,Z1=H_ZB,XO=HXi+DG,wid=2*XO;
 /* zemin plakaları (üst kat dışarı doğru genişler) */
 /* v201: ana salon üst kat (galeri) zemini: üstü parke, kenarları koyu ahşap; açık renkli (beyaz görünen) plaka kalktı */
 const mFlW=M('#3d2616',.6,.05),upFl=(x,z,w,d)=>{const o=new T.Mesh(new T.BoxGeometry(w,.2,d),[mFlW,mFlW,fm(w,d),mFl,mFlW,mFlW]);o.position.set(x,11.39,z);S.add(o)};
 upFl(0,Z0+DG/2,wid,DG);upFl(0,Z1-DG/2,wid,DG);
 [-1,1].forEach(s=>{upFl(s*(HXi+DG/2),H_ZM,DG,H_LEN);box(s*(HXi+DG/2),23.9+DUP,H_ZM,DG,.2,H_LEN,mCe)});
 box(0,23.9+DUP,Z0+DG/2,wid,.2,DG,mCe);box(0,23.9+DUP,Z1-DG/2,wid,.2,DG,mCe);
 /* dış duvarlar */
 box(0,17.65+DUP/2,Z0+DG+.15,wid+.6,12.7+DUP,.3,mCream);box(0,17.65+DUP/2,Z1-DG-.15,wid+.6,12.7+DUP,.3,mCream);
 [-1,1].forEach(s=>box(s*(XO+.15),17.65+DUP/2,H_ZM,.3,12.7+DUP,H_LEN+.6+2*DG,mCream));
 /* üst kat tavanı: duvar renginde kasetli, meander bordürlü, kabartma rozetli */
 {const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#e5dccb';g.fillRect(0,0,512,512);
  const sq=(i,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.strokeRect(i,i,512-2*i,512-2*i)};
  g.fillStyle='#d3c8b2';g.fillRect(100,100,312,312);sq(100,'#a8987c',10);sq(116,'#f4eee0',6);sq(10,'#b5a78c',6);
  g.strokeStyle='#a39277';g.lineWidth=6;for(let r=0;r<4;r++){g.save();g.translate(256,256);g.rotate(r*Math.PI/2);for(let x=-192;x<192;x+=64){g.beginPath();[[0,-192],[0,-232],[48,-232],[48,-204],[22,-204],[22,-218]].forEach((p,i)=>g[i?'lineTo':'moveTo'](x+p[0],p[1]));g.lineTo(x+22,-218);g.stroke();g.beginPath();g.moveTo(x,-192);g.lineTo(x+64,-192);g.stroke()}g.restore()}
     const ring=(r,col,w,dy)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(256,256+dy,r,0,7);g.stroke()};ring(118,'#a8987c',12,4);ring(118,'#f7f2e6',9,-2);ring(96,'#b5a78c',4,0);
   for(let k=0;k<8;k++){g.save();g.translate(256,256);g.rotate(k*Math.PI/4);[['#a8987c',4],['#f4eee0',0]].forEach(([col,o])=>{g.fillStyle=col;g.beginPath();g.ellipse(0,52+o,17,36,0,0,7);g.fill()});g.restore()}ring(10,'#a8987c',20,3);ring(9,'#f7f2e6',18,0);
const t=new T.CanvasTexture(c);csFix(t);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;
  const mat=(col,e)=>new T.MeshStandardMaterial({color:col,roughness:.85,emissive:col,emissiveIntensity:e}),mR=mat('#efe7d6',.16),mF=mat('#e5dccb',.12),bars=[];
  const cm=new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.03,roughness:.85,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.12}),pg=new T.PlaneGeometry(1,1);
   const reg=(ex,ez)=>{const x0=ex[0],x1=ex[ex.length-1],z0=ez[0],z1=ez[ez.length-1];
    for(let i=0;i<ex.length-1;i++)for(let j=0;j<ez.length-1;j++){const p=new T.Mesh(pg,cm);p.rotation.x=Math.PI/2;p.scale.set(ex[i+1]-ex[i],ez[j+1]-ez[j],1);p.position.set((ex[i]+ex[i+1])/2,23.78+DUP,(ez[j]+ez[j+1])/2);p.userData.noMap=1;S.add(p)}
    ex.forEach(x=>bars.push([x,(z0+z1)/2,.22,z1-z0]));ez.forEach(z=>bars.push([(x0+x1)/2,z,x1-x0,.22]))};
   const a=.55,b=1.34,three=(u,v)=>[0,1,2,3].map(i=>u+(v-u)*i/3);
   /* açıklık sınırlarından kenar listesi */
   
   const BY=window.__bays||[],side=q=>BY.filter(([p,r])=>Math.abs(p.x-r.x)<.5&&p.x*q>0),end=f=>BY.filter(([p,r])=>Math.abs(p.x-r.x)>=.5&&(p.z>(Z0+Z1)/2)===f);
   /* v153: her avize tam bir karenin ortasında; aradaki her yer boşluksuz, eşit kaset */
   const cs=(DG-a-b)/3;
   const run=(lo,hi,list,ax,cross)=>{const cl=list.map(([p,q])=>(p[ax]+q[ax])/2).sort((m,n)=>m-n).filter((v,i,A)=>!i||v-A[i-1]>cs).filter(v=>v-cs/2>lo-.01&&v+cs/2<hi+.01);
    const e=[lo],span=v=>{const u=e[e.length-1],d=v-u;if(d<.01)return;if(d<cs*.45&&e.length>1){return}const n=Math.max(1,Math.round(d/cs));for(let i=1;i<=n;i++)e.push(u+d*i/n)};
    cl.forEach(c=>{const l=c-cs/2;span(l);if(l-e[e.length-1]>.01){if(e.length>1)e[e.length-1]=l;else e.push(l)}e.push(c+cs/2)});
    if(hi-e[e.length-1]<cs*.45)e[e.length-1]=hi;else span(hi);
    if(ax==='x')reg(e,cross);else reg(cross,e)};
   run(b-XO,XO-b,end(true),'x',three(Z0+a,Z0+DG-b));run(b-XO,XO-b,end(false),'x',three(Z1-DG+b,Z1-a));
   run(Z1-a,Z0+a,side(-1),'z',three(b-XO,-HXi-a));run(Z1-a,Z0+a,side(1),'z',three(HXi+a,XO-b));
   const o=new T.Object3D(),inst=(geo,m,list)=>{const im=new T.InstancedMesh(geo,m,list.length);list.forEach((a,i)=>{o.position.set(a[0],a[1],a[2]);o.scale.set(a[3],a[4],a[5]);o.rotation.set(a[6]||0,a[7]||0,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.frustumCulled=false;S.add(im)};
  inst(new T.BoxGeometry(1,1,1),mF,bars.map(b=>[b[0],23.7+DUP,b[1],b[2],.16,b[3]]));
  }
  /* köşe kornişi: iç kenar */
  const mKr=M('#cdb88d',.62,.02);
  [[.18,.2],[.36,.18],[.55,.14]].forEach(([d,h],i)=>{const y=23.7+DUP-[.42,.25,.09][i];[-1,1].forEach(q=>box(q*(HXi+d/2),y,H_ZM,d,h,H_LEN,mKr));box(0,y,Z0+d/2,2*HXi,h,d,mKr);box(0,y,Z1-d/2,2*HXi,h,d,mKr)});
}
Object.values(R).forEach(r=>{if(!r.l.length)return;const im=new T.InstancedMesh(r.geo,r.mat,r.l.length);r.l.forEach((m,i)=>im.setMatrixAt(i,m));im.frustumCulled=false;S.add(im)});
})();

if(performance.now()-__nt>40)await __nefes(0.547);const VINYL_GRID_ROWS = 5;
if(performance.now()-__nt>40)await __nefes(0.550);const VINYL_GRID_COLS = 5;
if(performance.now()-__nt>40)await __nefes(0.552);const VINYL_TOTAL_SLOTS = VINYL_GRID_ROWS * VINYL_GRID_COLS; // 25 Bölme

if(performance.now()-__nt>40)await __nefes(0.555);const VINYL_SLOTS = Array.from({ length: VINYL_TOTAL_SLOTS }, (_, idx) => {
  const row = Math.floor(idx / VINYL_GRID_COLS);
  const col = idx % VINYL_GRID_COLS;
  const isSleeved = (row + col) % 2 === 0;
  return {
    idx,
    row,
    col,
    isSleeved,
    title: isSleeved ? `Hatıra Plağı #${Math.floor(idx / 2) + 1}` : `Görsel Plak #${Math.floor(idx / 2) + 1}`,
    audioUrl: '',
    coverDataUrl: '',
    sleeveGroup: null,
    sleeveMesh: null,
    discGroup: null,
    discMesh: null,
    ledMat: null,
    washMat: null,
    homePos: new T.Vector3(),
    homeQuat: new T.Quaternion(),
    discHomeLocal: new T.Vector3()
  };
});

if(performance.now()-__nt>40)await __nefes(0.558);VINYL_SLOTS.forEach((s) => Object.assign(s, (opts.vinyls || {})[s.idx]));

if(performance.now()-__nt>40)await __nefes(0.560);const VINYL_CLICK_TARGETS = [];

if(performance.now()-__nt>40)await __nefes(0.563);const turntableState = {
  built: false,
  platterGroup: null,
  lidPivot: null,
  tonearmPivot: null,
  armLiftPivot: null,
  lifterBarMesh: null,
  lifterBaseY: 0.012,
  standAnchor: new T.Vector3(),
  standQuat: new T.Quaternion(),
  platterAnchor: new T.Vector3(),
  sleeveSizeWorld: 0.2,
  platterQuat: new T.Quaternion(),
  consoleCenterWorld: new T.Vector3(),
  consoleForwardWorld: new T.Vector3(0, 0, 1),
  consoleRightWorld: new T.Vector3(1, 0, 0),
  birdBaseOffset: new T.Vector3(0, 2.26, 1.56),
  birdLookOffset: new T.Vector3(0, 0.06, 0.02),
  birdOrbitYaw: 0,
  birdOrbitPitch: 0,
  birdPanX: 0,
  targetOrbitYaw: 0,
  targetOrbitPitch: 0,
  targetPanX: 0,
  isDraggingBird: false,
  dragLastX: 0,
  dragLastY: 0,
  tapStartX: 0,
  tapStartY: 0,
  tapStartTime: 0,
  activeSlotSpot: null,
  lampShadeMat: null,
  lampBulbMat: null,
  lampLight: null,
  lampPoolLight: null,
  libraryFillLights: [],
  selectedRoundIdx: -1,
  activeSlotIdx: -1,
  queuedSlotIdx: -1,
  phase: 'idle', // 'idle' | 'flying' | 'playing' | 'returning'
  animT: 0,
  playElapsed: 0,
  targetDimFactor: 1.0,
  currentDimFactor: 1.0,
  targetLampGlow: 0.12,
  currentLampGlow: 0.12,
  cameraOverride: false,
  cameraReturning: false,
  donT: -1,
  savedCamPos: new T.Vector3(),
  savedCamYaw: 0,
  savedCamPitch: 0,
  audioEl: opts.audio || new Audio(),
  synthTimer: null,
  _ctx: null,
  _controlsBound: false,
  _walnutCache: {}
};
if(performance.now()-__nt>40)await __nefes(0.565);turntableState.audioEl.loop = true;

if(performance.now()-__nt>40)await __nefes(0.568);function getActiveSceneRoot() {
  if (typeof S !== 'undefined' && S) return S;
  return null;
}

if(performance.now()-__nt>40)await __nefes(0.571);function bindBirdCameraDragControls() {
  if (turntableState._controlsBound) return;
  turntableState._controlsBound = true;

  const raycaster = new T.Raycaster();
  const ndc = new T.Vector2();

  const tryPickVinylSlot = (clientX, clientY) => {
    if (!turntableState.built || VINYL_CLICK_TARGETS.length === 0) return;
    /* v251: plaklar yalnız plak odasındayken seçilir; girişte, salonda, koltukta ya da fotoğraf modunda duvarın arkasından tetiklenmez */
    const odada = P.position.z > 0.2 && P.position.z < 10 && Math.abs(P.position.x) < 9.6 && !window.__up && !window.__mz;
    if (st.mode !== 'play' || (!turntableState.cameraOverride && (st.open || !odada))) return;
    const canvas = R.domElement;
    const rect = canvas ? canvas.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    if (rect.width <= 0 || rect.height <= 0) return;

    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    C.updateMatrixWorld();
    raycaster.setFromCamera(ndc, C);
    /* v239: çalarken pikabın kendisine dokununca plak yerine döner */
    if (turntableState.phase === 'playing' && raycaster.ray.distanceToPoint(turntableState.platterAnchor) < 0.3) { stopVinylPlaybackAndReturn(-1); return; }
    const hits = raycaster.intersectObjects(VINYL_CLICK_TARGETS, false);
    if (hits && hits.length > 0) {
      let obj = hits[0].object;
      while (obj) {
        if (obj.userData && obj.userData.vinylSlotIdx !== undefined) {
          triggerVinylPlayback(obj.userData.vinylSlotIdx);
          return;
        }
        obj = obj.parent;
      }
    }
  };

  const onDown = (clientX, clientY, target) => {
    if (target && (target.closest('button') || target.closest('input') || target.closest('label') || target.closest('[data-ui]'))) {
      return;
    }
    turntableState.tapStartX = clientX;
    turntableState.tapStartY = clientY;
    turntableState.tapStartTime = performance.now();

    if (!turntableState.cameraOverride) return;
    turntableState.isDraggingBird = true;
    turntableState.dragLastX = clientX;
    turntableState.dragLastY = clientY;
  };

  const onMove = (clientX, clientY) => {
    if (!turntableState.cameraOverride || !turntableState.isDraggingBird) return;
    const dx = clientX - turntableState.dragLastX;
    const dy = clientY - turntableState.dragLastY;
    turntableState.dragLastX = clientX;
    turntableState.dragLastY = clientY;

    const w = Math.max(window.innerWidth, 320);
    const h = Math.max(window.innerHeight, 480);
    turntableState.targetOrbitYaw = Math.max(-0.85, Math.min(0.85, turntableState.targetOrbitYaw - (dx / w) * 1.95));
    turntableState.targetPanX = Math.max(-0.82, Math.min(0.82, turntableState.targetPanX - (dx / w) * 1.45));
    turntableState.targetOrbitPitch = Math.max(-0.34, Math.min(0.32, turntableState.targetOrbitPitch + (dy / h) * 1.15));
  };

  const onUp = (clientX, clientY, target) => {
    turntableState.isDraggingBird = false;
    if (target && (target.closest('button') || target.closest('input') || target.closest('label'))) return;
    const dist = Math.hypot(clientX - turntableState.tapStartX, clientY - turntableState.tapStartY);
    const elapsed = performance.now() - turntableState.tapStartTime;
    if (dist < 14 && elapsed < 550) {
      tryPickVinylSlot(clientX, clientY);
    }
  };

  window.addEventListener('pointerdown', (e) => onDown(e.clientX, e.clientY, e.target), { passive: true });
  window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY), { passive: true });
  window.addEventListener('pointerup', (e) => onUp(e.clientX, e.clientY, e.target), { passive: true });
  window.addEventListener('pointercancel', () => { turntableState.isDraggingBird = false; }, { passive: true });
}

if(performance.now()-__nt>40)await __nefes(0.573);function ensureVinylSkipHUD() {
  if (document.getElementById('vinyl-skip-hud')) return;
  const btn = document.createElement('button');
  btn.id = 'vinyl-skip-hud';
  btn.innerHTML = 'ANİMASYONU GEÇ';
  Object.assign(btn.style, {
    position: 'fixed',
    top: 'calc(66px + env(safe-area-inset-top, 0px))',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: '9999',
    display: 'none'
  });
  btn.onclick = () => skipOrExitVinylCamera();
  document.body.appendChild(btn);
}

if(performance.now()-__nt>40)await __nefes(0.576);function setSkipHudVisible(vis) {
  ensureVinylSkipHUD();
  const el = document.getElementById('vinyl-skip-hud');
  if (el) el.style.display = vis ? 'block' : 'none';
}

if(performance.now()-__nt>40)await __nefes(0.579);function createRichWalnutTextures(repeatX = 1, repeatY = 1, darkBack = false) {
  const key = `${repeatX}_${repeatY}_${darkBack ? 1 : 0}`;
  if (turntableState._walnutCache[key]) return turntableState._walnutCache[key];

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');

  const baseGrad = g.createLinearGradient(0, 0, 512, 0);
  if (darkBack) {
    baseGrad.addColorStop(0.0, '#2c180d');
    baseGrad.addColorStop(0.35, '#381f11');
    baseGrad.addColorStop(0.7, '#28150b');
    baseGrad.addColorStop(1.0, '#331c0f');
  } else {
    baseGrad.addColorStop(0.0, '#4b2c18');
    baseGrad.addColorStop(0.28, '#5a361f');
    baseGrad.addColorStop(0.55, '#432614');
    baseGrad.addColorStop(0.82, '#56331c');
    baseGrad.addColorStop(1.0, '#482a17');
  }
  g.fillStyle = baseGrad;
  g.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 190; i++) {
    const x0 = (i / 190) * 512;
    const dark = i % 3 === 0;
    g.strokeStyle = dark ? 'rgba(18, 8, 3, 0.28)' : 'rgba(128, 78, 42, 0.15)';
    g.lineWidth = (i % 5 === 0) ? 2.4 : 1.1;
    g.beginPath();
    for (let y = 0; y <= 512; y += 16) {
      const wave = Math.sin(y * 0.018 + i * 0.37) * 4.5 + Math.cos(y * 0.045 + i * 0.9) * 1.8;
      if (y === 0) g.moveTo(x0 + wave, y);
      else g.lineTo(x0 + wave, y);
    }
    g.stroke();
  }

  if (darkBack) {
    g.fillStyle = 'rgba(12, 5, 2, 0.42)';
    for (let sx = 64; sx < 512; sx += 64) {
      g.fillRect(sx, 0, 2, 512);
    }
  }

  g.fillStyle = 'rgba(20, 9, 4, 0.20)';
  for (let p = 0; p < 600; p++) {
    const px = (p * 73) % 512;
    const py = (p * 137) % 512;
    g.fillRect(px, py, 1.2, 10 + (p % 18));
  }

  const map = new T.CanvasTexture(c);
  csFix(map);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 16;

  /* bump ayrı doku değil: aynı canvas, aynı tekrar; r128'de bumpMap ham değeri okur, ekran kartına bir kez yüklenir */
  const bump = map;

  const res = { map, bump };
  turntableState._walnutCache[key] = res;
  return res;
}

if(performance.now()-__nt>40)await __nefes(0.581);function drawImageCoverFit(ctx, img, dx, dy, dW, dH) {
  const iw = img.naturalWidth || img.width || dW;
  const ih = img.naturalHeight || img.height || dH;
  if (iw <= 0 || ih <= 0) {
    ctx.drawImage(img, dx, dy, dW, dH);
    return;
  }
  const scale = Math.max(dW / iw, dH / ih);
  const sw = dW / scale;
  const sh = dH / scale;
  const sx = (iw - sw) * 0.5;
  const sy = (ih - sh) * 0.5;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dW, dH);
}

if(performance.now()-__nt>40)await __nefes(0.584);function createVinylArtTexture(slotIdx, isSleeved, customImgSrc, onReady) {
  const palettes = [
    ['#1d2b3a', '#d8a25e', 'GECE YARISI'],
    ['#4a1f28', '#e8c589', 'NOSTALJİ'],
    ['#233831', '#dfb168', 'SONBAHAR'],
    ['#3b2842', '#e6b87d', 'HATIRALAR'],
    ['#59341e', '#f0cf95', 'ANILAR'],
    ['#1e3545', '#d99b52', 'MELODİ'],
    ['#3d2424', '#e5be82', 'ZAMAN'],
    ['#293424', '#d8b46c', 'İZLER']
  ];
  const [bgCol, fgCol, subtitle] = palettes[slotIdx % palettes.length];

  const renderCanvas = (img) => {
    const c = document.createElement('canvas');
    c.width = c.height = 512; /* 1024 idi: ~40 plak dokusu telefonda belleği dolduruyordu */
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';

    if (isSleeved) {
      if (img) {
        drawImageCoverFit(g, img, 0, 0, 512, 512);
      } else {
        g.fillStyle = bgCol;
        g.fillRect(0, 0, 512, 512);

        g.strokeStyle = fgCol;
        g.lineWidth = 8;
        g.strokeRect(22, 22, 468, 468);
        g.lineWidth = 2;
        g.strokeRect(34, 34, 444, 444);

        g.fillStyle = fgCol;
        g.font = 'bold 28px Georgia, serif';
        g.textAlign = 'center';
        g.fillText(subtitle, 256, 236);
        g.font = '18px Georgia, serif';
        g.fillText(`PLAK ARŞİVİ • ${String(Math.floor(slotIdx / 2) + 1).padStart(2, '0')}`, 256, 282);
      }
    } else {
      g.fillStyle = '#09090b';
      g.fillRect(0, 0, 512, 512);

      g.save();
      g.translate(256, 256);
      for (let w = 0; w < 2; w++) {
        g.rotate(w * Math.PI + 0.55);
        const cone = g.createLinearGradient(-256, -70, 256, 70);
        cone.addColorStop(0.0, 'rgba(255,255,255,0)');
        cone.addColorStop(0.45, 'rgba(255,255,255,0.08)');
        cone.addColorStop(0.5, 'rgba(255,255,255,0.14)');
        cone.addColorStop(0.55, 'rgba(255,255,255,0.08)');
        cone.addColorStop(1.0, 'rgba(255,255,255,0)');
        g.fillStyle = cone;
        g.beginPath();
        g.moveTo(0, 0);
        g.arc(0, 0, 252, -0.34, 0.34);
        g.closePath();
        g.fill();
      }
      g.restore();

      for (let r = 98; r < 248; r += 3.5) {
        g.strokeStyle = r % 21 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.72)';
        g.lineWidth = r % 21 === 0 ? 1.3 : 1.0;
        g.beginPath();
        g.arc(256, 256, r, 0, Math.PI * 2);
        g.stroke();
      }
      g.strokeStyle = 'rgba(255,255,255,0.10)';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(256, 256, 92, 0, Math.PI * 2);
      g.stroke();

      g.save();
      g.beginPath();
      g.arc(256, 256, 84, 0, Math.PI * 2);
      g.clip();

      if (img) {
        drawImageCoverFit(g, img, 256 - 84, 256 - 84, 168, 168);
      } else {
        g.fillStyle = fgCol;
        g.fillRect(256 - 84, 256 - 84, 168, 168);
        g.fillStyle = '#1b1510';
        g.font = 'bold 15px Georgia, serif';
        g.textAlign = 'center';
        g.fillText(subtitle, 256, 222);
        g.font = '12px Georgia, serif';
        g.fillText(`33⅓ RPM • ${String(Math.floor(slotIdx / 2) + 1).padStart(2, '0')}`, 256, 302);
      }
      g.restore();

      g.strokeStyle = 'rgba(235, 200, 135, 0.86)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(256, 256, 84, 0, Math.PI * 2);
      g.stroke();

      g.beginPath();
      g.arc(256, 256, 12, 0, Math.PI * 2);
      g.fillStyle = '#09090b';
      g.fill();
      g.strokeStyle = '#c89e54';
      g.lineWidth = 1.6;
      g.stroke();
    }

    const tx = new T.CanvasTexture(c);
    csFix(tx);
    tx.anisotropy = 4;
    if (onReady) onReady(tx);
    return tx;
  };

  if (customImgSrc) return renderCanvas(customImgSrc);
  return renderCanvas(null);
}

if(performance.now()-__nt>40)await __nefes(0.586);function createStrobeRimTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#1c1e22';
  g.fillRect(0, 0, 512, 64);
  g.fillStyle = '#d4d8de';
  for (let x = 0; x < 512; x += 8) {
    g.fillRect(x, 12, 4, 8);
    g.fillRect(x + 2, 28, 4, 10);
    g.fillRect(x, 46, 4, 8);
  }
  const tx = new T.CanvasTexture(c);
  tx.wrapS = tx.wrapT = T.RepeatWrapping;
  tx.repeat.set(4, 1);
  return tx;
}

if(performance.now()-__nt>40)await __nefes(0.589);function startFallbackVinylMelody(slotIdx) {
  stopFallbackVinylMelody();
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!turntableState._ctx) turntableState._ctx = new AudioCtx();
  const ctx = turntableState._ctx;
  if (ctx.state === 'suspended') ctx.resume();

  const scales = [
    [261.63, 329.63, 392.00, 493.88, 523.25],
    [293.66, 349.23, 440.00, 523.25, 587.33],
    [220.00, 261.63, 329.63, 392.00, 440.00],
    [246.94, 293.66, 369.99, 440.00, 493.88]
  ];
  const ezgi = VINYL_SLOTS[slotIdx] && VINYL_SLOTS[slotIdx].melody;
  const notes = scales[(ezgi == null ? slotIdx : ezgi) % scales.length];
  let step = 0;

  turntableState.synthTimer = setInterval(() => {
    if (turntableState.phase === 'idle' || turntableState.phase === 'returning') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(notes[step % notes.length], now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.042, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.72);
    step++;
  }, 560);
}

if(performance.now()-__nt>40)await __nefes(0.592);function stopFallbackVinylMelody() {
  if (turntableState.synthTimer) {
    clearInterval(turntableState.synthTimer);
    turntableState.synthTimer = null;
  }
}

if(performance.now()-__nt>40)await __nefes(0.594);function fadeOutVinylAudio(ms = 900) {
  const a = turntableState.audioEl;
  stopFallbackVinylMelody();
  if (!a || a.paused) { stopAllVinylAudio(); return; }
  turntableState._fade = { t: 0, sure: ms / 1000, v0: a.volume };
}
/* v234: ses kısma da kare süresiyle ilerler */
if(performance.now()-__nt>40)await __nefes(0.597);function stepVinylFade(dt) {
  const f = turntableState._fade, a = turntableState.audioEl;
  if (!f) return;
  f.t += dt;
  const k = Math.min(1, f.t / f.sure);
  try { a.volume = f.v0 * (1 - k); } catch (_) {}
  if (k >= 1) { turntableState._fade = null; try { a.pause(); a.currentTime = 0; a.volume = f.v0; } catch (_) {} }
}

/* v250: gösteri başlarken çalan müziğe ara verilir, kalkınca kaldığı yerden sürer */
if(performance.now()-__nt>40)await __nefes(0.599);const ARA = { on: false, k: 0, el: null, t: 0 };
if(performance.now()-__nt>40)await __nefes(0.602);function muzikCaliyor() { const ts = turntableState; return ts.phase === 'playing' && (!ts.audioEl.paused || !!ts.synthTimer); }
if(performance.now()-__nt>40)await __nefes(0.605);function muzikAraVer() {
  if (ARA.on || !muzikCaliyor()) return false;
  ARA.on = true; ARA.synth = !!turntableState.synthTimer; ARA.v0 = turntableState.audioEl.volume || 1;
  if (!ARA.el) { const d = ARA.el = document.createElement('div'); d.id = 'muzikara'; d.className = 'bilgi'; d.setAttribute('role', 'status'); d.innerHTML = '<b>MÜZİĞE ARA VERİLDİ</b><span>Gösteri bitince kaldığı yerden devam edecek.</span>'; document.body.appendChild(d); void d.offsetWidth; }
  ARA.el.classList.add('on'); clearTimeout(ARA.t); ARA.t = setTimeout(() => ARA.el.classList.remove('on'), 5200);
  return true;
}
if(performance.now()-__nt>40)await __nefes(0.607);function muzikDevam() {
  if (!ARA.on) return;
  ARA.on = false; if (ARA.el) ARA.el.classList.remove('on');
  if (turntableState.phase !== 'playing') return;
  if (ARA.synth) startFallbackVinylMelody(turntableState.activeSlotIdx);
  else turntableState.audioEl.play().catch(() => {});
}
if(performance.now()-__nt>40)await __nefes(0.610);function stepMuzikAra(dt) {
  const ts = turntableState, h = ARA.on ? 1 : 0; if (ARA.k === h) return;
  ARA.k = h > ARA.k ? Math.min(1, ARA.k + dt / 1.4) : Math.max(0, ARA.k - dt / 1.4);
  if (ts.phase !== 'playing') return;
  if (!ARA.synth) { try { ts.audioEl.volume = ARA.v0 * (1 - ARA.k); } catch (_) {} }
  if (ARA.k === 1) { if (ARA.synth) stopFallbackVinylMelody(); else { try { ts.audioEl.pause(); } catch (_) {} } }
  /* iğne kalkar / iner */
  const y = _yum(ARA.k); if (ts.armLiftPivot) ts.armLiftPivot.rotation.x = 0.014 - 0.154 * y; if (ts.lifterBarMesh) ts.lifterBarMesh.position.y = ts.lifterBaseY + 0.009 * y;
}
if(performance.now()-__nt>40)await __nefes(0.613);function stopAllVinylAudio() {
  ARA.on = false; ARA.k = 0;
  turntableState._fade = null;
  try { turntableState.audioEl.volume = 1; } catch (_) {}
  try {
    turntableState.audioEl.pause();
    turntableState.audioEl.currentTime = 0;
  } catch (_) {}
  stopFallbackVinylMelody();
}

if(performance.now()-__nt>40)await __nefes(0.615);function stopVinylPlaybackAndReturn(nextSlotIdx = -1) {
  if (turntableState.activeSlotIdx === -1) return;

  fadeOutVinylAudio(900);
  turntableState.queuedSlotIdx = nextSlotIdx;

  if (turntableState.phase === 'returning') return;

  const slot = VINYL_SLOTS[turntableState.activeSlotIdx];
  const wasFlying = turntableState.phase === 'flying';
  turntableState._camPending = (nextSlotIdx === -1);
  setSkipHudVisible(false);

  /* Çalma sırasında dokunulursa: kesmeden, kendi zarif senaryosuyla geri dön */
  if (!wasFlying && slot && slot._fl && slot.discGroup && slot.sleeveGroup) {
    const ts = turntableState;
    ts._ret = {
      u: 0, discQ: null, inSleeve: false, lights: false,
      armStart: ts.tonearmPivot ? ts.tonearmPivot.rotation.y : 0,
      liftStart: ts.armLiftPivot ? ts.armLiftPivot.rotation.x : 0.014
    };
    const rs = getActiveSceneRoot();
    if (rs && slot.discGroup.parent !== rs) rs.attach(slot.discGroup);
    ts.phase = 'returning';
    return;
  }

  turntableState.phase = 'returning';
  turntableState.targetDimFactor = 1.0;
  turntableState.targetLampGlow = 0.12;
  if (turntableState.activeSlotSpot) turntableState.activeSlotSpot.intensity = 0;
}

if(performance.now()-__nt>40)await __nefes(0.618);function stepVinylReturn(dt) {
  const ts = turntableState, r = ts._ret, slot = VINYL_SLOTS[ts.activeSlotIdx];
  if (!r || !slot || !slot._fl) { ts._ret = null; finalizeVinylReturnToShelf(); return; }
  const sm = (x) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (c * 6 - 15) + 10); };
  const root = getActiveSceneRoot(), fl = slot._fl, disc = slot.discGroup, sl = slot.sleeveGroup;
  const Y = _pvY;

  r.u = Math.min(1, r.u + dt / (PLAK_ANIM_SURE * 1.1));
  const u = r.u;

  /* 1) Plak yavaşça durur, iğne kalkıp yerine döner */
  const w = 2.1 * (1 - sm(u / 0.30));
  if (ts.platterGroup) ts.platterGroup.rotation.y -= dt * w;
  const aL = sm(u / 0.07), aS = sm((u - 0.06) / 0.12);
  if (ts.armLiftPivot) ts.armLiftPivot.rotation.x = T.MathUtils.lerp(r.liftStart, -0.14, aL);
  if (ts.lifterBarMesh) ts.lifterBarMesh.position.y = ts.lifterBaseY + T.MathUtils.lerp(0, 0.009, aL);
  /* İğne kolu önce dışarı çekilir; plak zarfa girdikten sonra yerine döner */
  if (ts.tonearmPivot) ts.tonearmPivot.rotation.y = (r.armStart + (0.6 - r.armStart) * aS) * (1 - sm((u - 0.57) / 0.15));

  /* sleeve: ayakta bekler */
  if (u < 0.58) {
    sl.position.copy(fl.sleeveCurve.getPointAt(1));
    sl.quaternion.copy(ts.standQuat);
    if (ts.lidPivot) ts.lidPivot.rotation.x = -1.62;
  }

  /* 2) Plak döne döne kalkar, ayağa dikilir (disc yerinde dönmeye devam eder) */
  if (u < 0.13) {
    disc.rotateOnWorldAxis(Y, -dt * w);
  } else if (u < 0.57) {
    if (!r.discQ) r.discQ = disc.quaternion.clone();
    r.discQ.premultiply(_pq.setFromAxisAngle(Y, -dt * w));
    const x = 1 - _yum((u - 0.13) / 0.44), sub = Math.max(0, (x - fl.ay) / (1 - fl.ay));
    fl.tum.getPointAt(Math.max(0, Math.min(1, x)), disc.position);
    disc.quaternion.slerpQuaternions(r.discQ, ts.standQuat, sm((1 - sub) / 0.85));
  } else if (!r.inSleeve) {
    r.inSleeve = true;
    sl.add(disc);
    disc.position.copy(slot.discHomeLocal);
    disc.rotation.set(0, 0, 0);
  }

  /* 4) Zarf raftaki yerine zarifçe süzülür; kapak kapanır */
  if (u >= 0.58) {
    const q = _yum((u - 0.58) / 0.42), p1 = 1 - q;
    fl.sleeveCurve.getPointAt(Math.max(0, Math.min(1, p1)), sl.position);
    sl.quaternion.slerpQuaternions(slot.homeQuat, ts.standQuat, sm((p1 - 0.38) / 0.62));
    if (ts.lidPivot) ts.lidPivot.rotation.x = -1.62 * p1;
  }

  /* ışıklar ve kamera sahneyi kesmeden, geç ve yumuşak bırakır */
  if (u >= 0.55 && !r.lights) {
    r.lights = true;
    ts.targetDimFactor = 1.0; ts.targetLampGlow = 0.12;
    if (ts.activeSlotSpot) ts.activeSlotSpot.intensity = 0;
  }
  if (u >= 0.72 && ts._camPending) {
    ts._camPending = false;
    if (ts.cameraOverride) { ts.cameraOverride = false; ts.cameraReturning = true; }
  }

  if (u >= 1) { ts._ret = null; finalizeVinylReturnToShelf(); }
}

if(performance.now()-__nt>40)await __nefes(0.620);function finalizeVinylReturnToShelf() {
  const rootScene = getActiveSceneRoot();
  const prevIdx = turntableState.activeSlotIdx;
  if (prevIdx !== -1) {
    const prev = VINYL_SLOTS[prevIdx];
    if (prev && prev.sleeveGroup && prev.discGroup) {
      if (rootScene && prev.sleeveGroup.parent !== rootScene) rootScene.attach(prev.sleeveGroup);
      prev.sleeveGroup.position.copy(prev.homePos);
      prev.sleeveGroup.quaternion.copy(prev.homeQuat);
      prev.sleeveGroup.add(prev.discGroup);
      prev.discGroup.position.copy(prev.discHomeLocal);
      prev.discGroup.rotation.set(0, 0, 0);
    }
  }
  if (turntableState.lidPivot) turntableState.lidPivot.rotation.x = 0;
  if (turntableState.tonearmPivot) turntableState.tonearmPivot.rotation.y = 0;
  if (turntableState.armLiftPivot) turntableState.armLiftPivot.rotation.x = -0.14;
  if (turntableState.lifterBarMesh) turntableState.lifterBarMesh.position.y = turntableState.lifterBaseY + 0.009;

  if (turntableState._camPending) {
    turntableState._camPending = false;
    if (turntableState.cameraOverride) { turntableState.cameraOverride = false; turntableState.cameraReturning = true; }
  }
  turntableState._ret = null;
  turntableState.activeSlotIdx = -1;
  turntableState.phase = 'idle';
  turntableState.animT = 0;
  turntableState.playElapsed = 0;
  turntableState.targetDimFactor = 1.0;
  turntableState.targetLampGlow = 0.12;
  if (turntableState.activeSlotSpot) turntableState.activeSlotSpot.intensity = 0;

  const queued = turntableState.queuedSlotIdx;
  turntableState.queuedSlotIdx = -1;
  if (queued !== -1) {
    triggerVinylPlayback(queued);
  }
}

if(performance.now()-__nt>40)await __nefes(0.623);function triggerVinylPlayback(slotIdx) {
  const slot = VINYL_SLOTS[slotIdx];
  if (slot && !slot.isSleeved && turntableState.built) {
    turntableState.selectedRoundIdx = (turntableState.selectedRoundIdx === slotIdx) ? -1 : slotIdx;
    return;
  }
  if (!slot || !slot.isSleeved || !turntableState.built) return;

  if (turntableState.activeSlotIdx === slotIdx) {
    if (turntableState.phase === 'flying' && turntableState.animT < 0.25) return;
    stopVinylPlaybackAndReturn(-1);
    return;
  }

  if (turntableState.activeSlotIdx !== -1) {
    stopVinylPlaybackAndReturn(slotIdx);
    return;
  }

  turntableState.activeSlotIdx = slotIdx;
  turntableState.queuedSlotIdx = -1;
  turntableState.phase = 'flying';
  turntableState.animT = 0;
  turntableState.playElapsed = 0;

  turntableState.birdOrbitYaw = 0;
  turntableState.birdOrbitPitch = 0;
  turntableState.birdPanX = 0;
  turntableState.targetOrbitYaw = 0;
  turntableState.targetOrbitPitch = 0;
  turntableState.targetPanX = 0;

  if (turntableState.activeSlotSpot) {
    turntableState.activeSlotSpot.position.copy(slot.homePos).add(new T.Vector3(0, 0.16, 0.28));
    turntableState.activeSlotSpot.intensity = 1.65;
  }

  turntableState.targetDimFactor = 0.65;
  turntableState.targetLampGlow = 3.5;

  if (!turntableState.cameraOverride && !turntableState.cameraReturning && typeof C !== 'undefined') {
    turntableState.savedCamPos.copy(C.position);
    turntableState.savedCamYaw = st.yaw;
    turntableState.savedCamPitch = st.pitch;
  }
  turntableState.cameraReturning = false;
  turntableState.cameraOverride = true;
  turntableState.camT = 0;
  setSkipHudVisible(true);

  stopAllVinylAudio();
  turntableState.audioStarted = false;
  primeVinylAudio(slot);
}

if(performance.now()-__nt>40)await __nefes(0.626);function primeVinylAudio(slot) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (AudioCtx) {
    if (!turntableState._ctx) turntableState._ctx = new AudioCtx();
    if (turntableState._ctx.state === 'suspended') turntableState._ctx.resume().catch(() => {});
  }
  if (slot.audioUrl && slot.audioUrl.trim()) {
    try {
      turntableState.audioEl.src = slot.audioUrl.trim();
      const p = turntableState.audioEl.play();
      if (p && p.catch) p.catch(() => {});
      turntableState.audioEl.pause();
      turntableState.audioEl.currentTime = 0;
    } catch (_) {}
  }
}

if(performance.now()-__nt>40)await __nefes(0.628);function startVinylAudioIfNeeded() {
  if (turntableState.audioStarted) return;
  const idx = turntableState.activeSlotIdx;
  const slot = VINYL_SLOTS[idx];
  if (!slot) return;
  turntableState.audioStarted = true;
  stopAllVinylAudio();
  if (slot.audioUrl && slot.audioUrl.trim()) {
    turntableState.audioEl.src = slot.audioUrl.trim();
    turntableState.audioEl.play().catch(() => startFallbackVinylMelody(idx));
  } else {
    startFallbackVinylMelody(idx);
  }
}

if(performance.now()-__nt>40)await __nefes(0.631);function skipOrExitVinylCamera() {
  if (turntableState.phase === 'flying') {
    turntableState.animT = 1;
    applyVinylFlightPose(1);
    turntableState.phase = 'playing';
    startVinylAudioIfNeeded();
  }
  if (turntableState.cameraOverride) {
    turntableState.cameraOverride = false;
    turntableState.cameraReturning = true;
  }
  setSkipHudVisible(false);
}

/* v234: plağın uçuş yolu; yükleme ekranında hazırlanır */
if(performance.now()-__nt>40)await __nefes(0.634);function vinylYolu(slot) {
    const cg = turntableState.consoleRef, sg = turntableState.standGrpRef;
    cg.updateMatrixWorld(true);
    const sS = turntableState.sleeveSizeWorld;
    const anchor = turntableState.standAnchor;
    const upS = new T.Vector3(0, 1, 0).applyQuaternion(turntableState.standQuat);
    const fwd = new T.Vector3(0, 0, 1).transformDirection(cg.matrixWorld);
    const boardTopY = sg.localToWorld(new T.Vector3(0, 0.36, -0.05)).y;
    const yCross = boardTopY + sS * 0.5 + 0.2;
    const D = Math.max(0.1, (yCross - anchor.y) / Math.max(0.5, upS.y));
    const P3 = anchor.clone().addScaledVector(upS, D);
    const home = slot.homePos.clone();
    const room = turntableState.cellHWorld ? Math.max(0.02, (turntableState.cellHWorld - sS) / 2 - 0.004) : 0.05;
    const lift = Math.min(0.034, room);
    const H = home.clone(); H.y += lift;
    const Hf = H.clone().addScaledVector(fwd, 0.12);
    const P1 = H.clone().addScaledVector(fwd, 0.4);
    const P1b = new T.Vector3(P1.x, Math.max(P1.y + 0.12, yCross), P1.z).addScaledVector(fwd, 0.24); /* v250: dik köşe yerine yay */
    const P2 = P1b.clone().lerp(P3, 0.55);
    const sleeveCurve = new T.CatmullRomCurve3([home, H, Hf, P1, P1b, P2, P3, anchor.clone()], false, 'centripetal');
    const sP = anchor.clone().addScaledVector(upS, 0.008);
    const exitPos = sP.clone().addScaledVector(upS, sS * 1.02);
    const pa = turntableState.platterAnchor;
    const hoverY = pa.y + 0.36;
    const Qm = new T.Vector3((exitPos.x + pa.x) / 2, Math.max(exitPos.y + 0.08, hoverY) + 0.05, (exitPos.z + pa.z) / 2);
    const Qh = new T.Vector3(pa.x, hoverY, pa.z);
    /* v250: zarftan çıkış ve pikaba iniş tek eğri: arada hız ve yön sıçraması yok */
    const tum = new T.CatmullRomCurve3([sP, sP.clone().lerp(exitPos, 0.33), sP.clone().lerp(exitPos, 0.66), exitPos, Qm, Qh, pa.clone()], false, 'centripetal');
    sleeveCurve.arcLengthDivisions = tum.arcLengthDivisions = 600;
    const ay = sP.distanceTo(exitPos) / tum.getLength();
    sleeveCurve.getLengths();
    slot._fl = { sleeveCurve, sP, exitPos, tum, ay };
}
if(performance.now()-__nt>40)await __nefes(0.636);window.__plakHazirla = () => VINYL_SLOTS.forEach((s) => { if (s.isSleeved && s.homePos && s.sleeveGroup && !s._fl) vinylYolu(s); });
/* v250: plak sahnesinin ortak zaman çizelgesi: bölümler arasında donup bekleme yok */
if(performance.now()-__nt>40)await __nefes(0.639);const _yum = (x) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
if(performance.now()-__nt>40)await __nefes(0.641);const PLK = { zarf: (t) => _yum(t / 0.42), plak: (t) => _yum((t - 0.41) / 0.31), kol: (t) => _yum((t - 0.70) / 0.15), igne: (t) => _yum((t - 0.85) / 0.11) };
/* kamera: düz bakışla (yana yatmadan) yaw/pitch üzerinden tek yumuşak hareket */
if(performance.now()-__nt>40)await __nefes(0.644);const _bakV = new T.Vector3();
if(performance.now()-__nt>40)await __nefes(0.647);const _bak = (q) => { const d = _bakV.set(0, 0, -1).applyQuaternion(q); return [Math.atan2(d.x, -d.z), Math.asin(Math.max(-1, Math.min(1, d.y)))]; };
if(performance.now()-__nt>40)await __nefes(0.649);const _bakKur = (a, b, k) => { const P = Math.PI, dy = (((b[0] - a[0] + P) % (2 * P)) + 2 * P) % (2 * P) - P; C.rotation.set(a[1] + (b[1] - a[1]) * k, -(a[0] + dy * k), 0, 'YXZ'); C.rotation.order = 'YXZ'; return Math.abs(dy); };
if(performance.now()-__nt>40)await __nefes(0.652);const _kamS = new T.Vector3();
if(performance.now()-__nt>40)await __nefes(0.654);const _pv1 = new T.Vector3(),_pv2 = new T.Vector3(),_pvY = new T.Vector3(0, 1, 0),_pq = new T.Quaternion(),_dnP = new T.Vector3(),_pm4 = new T.Matrix4();

if(performance.now()-__nt>40)await __nefes(0.657);function applyVinylFlightPose(t) {
  const rootScene = getActiveSceneRoot();
  const slot = VINYL_SLOTS[turntableState.activeSlotIdx];
  if (!slot || !slot.sleeveGroup || !slot.discGroup) return;

  const smoother = (x) => {
    const c = Math.max(0, Math.min(1, x));
    return c * c * c * (c * (c * 6 - 15) + 10);
  };

  const p1 = PLK.zarf(t), p2 = PLK.plak(t), p3 = PLK.kol(t), p4 = PLK.igne(t);

  if (rootScene && slot.sleeveGroup.parent !== rootScene) {
    rootScene.attach(slot.sleeveGroup);
  }

  if (!slot._fl) vinylYolu(slot);
  const fl = slot._fl;
  fl.sleeveCurve.getPointAt(p1, slot.sleeveGroup.position);
  slot.sleeveGroup.quaternion.slerpQuaternions(slot.homeQuat, turntableState.standQuat, smoother((p1 - 0.38) / 0.62));

  if (turntableState.lidPivot) {
    turntableState.lidPivot.rotation.x = -1.62 * p1;
  }

  if (p2 <= 0.001) {
    if (slot.discGroup.parent !== slot.sleeveGroup) {
      slot.sleeveGroup.add(slot.discGroup);
    }
    slot.discGroup.position.copy(slot.discHomeLocal);
    slot.discGroup.rotation.set(0, 0, 0);
  } else {
    if (rootScene && slot.discGroup.parent !== rootScene) {
      rootScene.attach(slot.discGroup);
    }
    fl.tum.getPointAt(p2, slot.discGroup.position);
    slot.discGroup.quaternion.slerpQuaternions(turntableState.standQuat, turntableState.platterQuat, smoother((p2 - fl.ay) / (1 - fl.ay) / 0.85));
  }

  if (turntableState.tonearmPivot) {
    /* İğne kolu plak inene kadar dışarıda bekler (plak iğnenin içinden geçmesin), sonra plağa yatar */
    turntableState.tonearmPivot.rotation.y = 0.6 * smoother((t - 0.28) / 0.14) * (1 - p3) + (-0.36) * p3;
  }
  if (turntableState.armLiftPivot) {
    turntableState.armLiftPivot.rotation.x = T.MathUtils.lerp(-0.14, 0.014, p4);
  }
  if (turntableState.lifterBarMesh) {
    turntableState.lifterBarMesh.position.y = turntableState.lifterBaseY + T.MathUtils.lerp(0.009, 0.0, p4);
  }
}

if(performance.now()-__nt>40)await __nefes(0.660);function updateVinylLibraryAndTurntable(rawDt) {
  /* v250: plak sahnesi ekranın gerçek kare aralığıyla ilerler */
  const sahnede = turntableState.phase !== 'idle' || turntableState.cameraOverride || turntableState.cameraReturning;
  const dt = sahnede ? Math.min(KARE.ak || rawDt || 0.016, 0.1) : Math.min(rawDt || 0.016, DT_MAX);
  stepVinylFade(dt); stepMuzikAra(dt);
  const damp = 1 - Math.exp(-5.0 * dt);

  for (let i = 0; i < VINYL_SLOTS.length; i++) {
    const s = VINYL_SLOTS[i];
    if (!s.isSleeved && s.discGroup && turntableState.selectedRoundIdx !== i) {
      s.discGroup.rotation.z += dt * 0.52;
    }
  }

  if (Math.abs(turntableState.targetDimFactor - turntableState.currentDimFactor) > 0.002) {
    turntableState.currentDimFactor += (turntableState.targetDimFactor - turntableState.currentDimFactor) * (1 - Math.exp(-2.2 * dt));
    const fillLights = turntableState.libraryFillLights;
    for (let i = 0; i < fillLights.length; i++) {
      const fl = fillLights[i];
      fl.intensity = fl.userData._origIntensity * turntableState.currentDimFactor;
    }
  }

  if (Math.abs(turntableState.targetLampGlow - turntableState.currentLampGlow) > 0.002) {
    turntableState.currentLampGlow += (turntableState.targetLampGlow - turntableState.currentLampGlow) * damp;
    const glowNorm = Math.max(0, (turntableState.currentLampGlow - 0.12) / (3.5 - 0.12));
    if (turntableState.lampShadeMat) {
      turntableState.lampShadeMat.emissiveIntensity = turntableState.currentLampGlow;
    }
    if (turntableState.lampBulbMat) {
      turntableState.lampBulbMat.emissiveIntensity = 0.2 + glowNorm * 5.2;
    }
    if (turntableState.lampLight) {
      turntableState.lampLight.intensity = glowNorm * 4.8;
    }
    if (turntableState.lampPoolLight) {
      turntableState.lampPoolLight.intensity = glowNorm * 3.2;
    }
  }

  if (turntableState.phase === 'flying') {
    turntableState.animT = Math.min(1, turntableState.animT + dt / PLAK_ANIM_SURE);
    applyVinylFlightPose(turntableState.animT);
    if (turntableState.animT >= 0.88) startVinylAudioIfNeeded();
    if (turntableState.animT >= 1) {
      turntableState.phase = 'playing';
      turntableState.playElapsed = 0;
    }
  } else if (turntableState.phase === 'playing') {
    const don = 2.1 * (1 - _yum(ARA.k)); /* ara verilince plak yavaşça durur */
    turntableState.playElapsed += dt * (1 - ARA.k);
    const activeSlot = VINYL_SLOTS[turntableState.activeSlotIdx];
    if (activeSlot && activeSlot.discGroup) {
      activeSlot.discGroup.rotateOnWorldAxis(_pvY, -dt * don);
    }
    if (turntableState.platterGroup) {
      turntableState.platterGroup.rotation.y -= dt * don;
    }
    if (turntableState.tonearmPivot) {
      const grooveProgress = Math.min(1, turntableState.playElapsed / 180);
      turntableState.tonearmPivot.rotation.y = -0.36 - 0.14 * grooveProgress;
    }
  } else if (turntableState.phase === 'returning' && turntableState._ret) {
    stepVinylReturn(dt);
  } else if (turntableState.phase === 'returning') {
    turntableState.animT = Math.max(0, turntableState.animT - dt / (PLAK_ANIM_SURE * .9));
    if (turntableState._camPending && turntableState.animT <= 0.3) {
      turntableState._camPending = false;
      if (turntableState.cameraOverride) { turntableState.cameraOverride = false; turntableState.cameraReturning = true; }
    }
    applyVinylFlightPose(turntableState.animT);
    if (turntableState.animT <= 0.001) {
      finalizeVinylReturnToShelf();
    }
  }

  if (typeof C !== 'undefined') {
    const camDamp = 1 - Math.exp(-4.2 * dt);
    if (turntableState.cameraOverride) {
      turntableState.donT = -1;
      turntableState.birdOrbitYaw += (turntableState.targetOrbitYaw - turntableState.birdOrbitYaw) * camDamp * 1.8;
      turntableState.birdOrbitPitch += (turntableState.targetOrbitPitch - turntableState.birdOrbitPitch) * camDamp * 1.8;
      turntableState.birdPanX += (turntableState.targetPanX - turntableState.birdPanX) * camDamp * 1.8;

      const fwd = turntableState.consoleForwardWorld;
      const right = turntableState.consoleRightWorld;
      const up = _pvY;

      const dist = turntableState.birdBaseOffset.z;
      const baseHeight = turntableState.birdBaseOffset.y;
      const yawA = turntableState.birdOrbitYaw;
      const hOffset = Math.max(0.95, baseHeight - turntableState.birdOrbitPitch * 1.25);

      const focusPt = _pv1.copy(turntableState.consoleCenterWorld)
        .addScaledVector(up, turntableState.birdLookOffset.y)
        .addScaledVector(right, turntableState.birdPanX);

      const desiredPos = _pv2.copy(focusPt)
        .addScaledVector(up, hOffset)
        .addScaledVector(fwd, Math.cos(yawA) * dist)
        .addScaledVector(right, Math.sin(yawA) * dist);

      const ts = turntableState;
      if (!ts.camT) { _kamS.copy(C.position); ts._bak0 = _bak(C.quaternion); }
      const hedef = _bak(_pq.setFromRotationMatrix(_pm4.lookAt(desiredPos, focusPt, up)));
      /* zarf raftan gelirken bakış ona eşlik eder, yerine otururken pikaba iner */
      const ucan = VINYL_SLOTS[ts.activeSlotIdx];
      if (ts.phase === 'flying' && ts.animT < 0.43 && ucan && ucan.sleeveGroup) {
        const w = 1 - _akis((ts.animT - 0.02) / 0.41);
        ucan.sleeveGroup.getWorldPosition(_dnP).sub(desiredPos);
        const ya = Math.atan2(_dnP.x, -_dnP.z), pa = Math.atan2(_dnP.y, Math.hypot(_dnP.x, _dnP.z)), P = Math.PI;
        hedef[0] += ((((ya - hedef[0] + P) % (2 * P)) + 2 * P) % (2 * P) - P) * w; hedef[1] += (Math.min(0.5, pa) - hedef[1]) * w;
      }
      if (!ts.camT) { const P = Math.PI, dy = Math.abs((((hedef[0] - ts._bak0[0] + P) % (2 * P)) + 2 * P) % (2 * P) - P); ts.camS = Math.min(6.4, 3.3 + dy * 1.05 + _kamS.distanceTo(desiredPos) * 0.14); ts._hy = ts._bak0[0]; }
      { const P = Math.PI; hedef[0] = ts._hy = ts._hy + (((hedef[0] - ts._hy + P) % (2 * P)) + 2 * P) % (2 * P) - P; }
      ts.camT = (ts.camT || 0) + dt;
      const x = Math.min(1, ts.camT / ts.camS), k = _akis(x);
      C.position.lerpVectors(_kamS, desiredPos, k);
      C.rotation.set(ts._bak0[1] + (hedef[1] - ts._bak0[1]) * k, -(ts._bak0[0] + (hedef[0] - ts._bak0[0]) * k), 0, 'YXZ');
    } else if (turntableState.cameraReturning) {
      if (turntableState.donT < 0) { turntableState.donT = 0; _dnP.copy(C.position); turntableState._bak1 = _bak(C.quaternion); const P = Math.PI, dy = Math.abs((((turntableState.savedCamYaw - turntableState._bak1[0] + P) % (2 * P)) + 2 * P) % (2 * P) - P); turntableState.donS = Math.min(6.4, 3.1 + dy * 1.05); }
      turntableState.donT = Math.min(1, turntableState.donT + dt / turntableState.donS);
      const u = turntableState.donT, e = _akis(u);
      C.position.lerpVectors(_dnP, turntableState.savedCamPos, e);
      _bakKur(turntableState._bak1, [turntableState.savedCamYaw, turntableState.savedCamPitch], e);
      if (u >= 1) {
        turntableState.donT = -1;
        C.position.copy(turntableState.savedCamPos);
        st.yaw = turntableState.savedCamYaw;
        st.pitch = turntableState.savedCamPitch;
        turntableState.cameraReturning = false;
      }
    }
  }
}

/* v225: kitaplık yenilendi: sırtı yuvarlak, kapaklı, sayfa bloklu ciltler; raflar dolu, araya yatay desteler ve küçük objeler (hepsi örneklemeli çizim) */
if(performance.now()-__nt>40)await __nefes(0.662);const BOOKS=(()=>{let gC=null,gP=null,gU=null,gK=null;const mats=[];
 const geo=()=>{if(gC)return;const s=new T.Shape(),n=8,t=.1;s.moveTo(-.5,.5);s.lineTo(-.5,-.42);for(let i=1;i<n;i++){const a=Math.PI*i/n;s.lineTo(-.5*Math.cos(a),-.42-.08*Math.sin(a))}s.lineTo(.5,-.42);s.lineTo(.5,.5);s.lineTo(.5-t,.5);s.lineTo(.5-t,-.36);s.lineTo(-.5+t,-.36);s.lineTo(-.5+t,.5);s.closePath();
  gC=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});gC.rotateX(-Math.PI/2);gC.translate(0,-.5,0);gC.computeVertexNormals();/* ön (sırt) +z */
  const p=gC.attributes.position,u=gC.attributes.uv,N=gC.attributes.normal;for(let i=0;i<p.count;i++){const f=N.getZ(i)>.25&&p.getZ(i)>.4;u.setXY(i,f?p.getX(i)+.5:.02+.02*p.getZ(i),f?p.getY(i)+.5:.5+.02*p.getY(i))}
  gP=new T.BoxGeometry(1,1,1);gU=new T.LatheGeometry([[0,0],[.3,0],[.32,.05],[.16,.12],[.13,.2],[.36,.42],[.44,.62],[.38,.8],[.2,.9],[.24,.97],[.2,1],[0,1]].map(a=>new T.Vector2(a[0],a[1])),24);gK=new T.SphereGeometry(.5,24,16)};
 const PAL=[['#6b1f26','#dcb867'],['#1b3048','#d8b46c'],['#214534','#e0be78'],['#7c4a26','#ecd29c'],['#cdbb98','#5a3a22'],['#23262c','#cfa355'],['#8f6a2e','#22160e'],['#8a3524','#ecca90'],['#3c2a46','#d8b46c'],['#4b3426','#d9b56c'],['#2b4d58','#e3c98c'],['#5b1630','#e6c27a'],['#e0d4b8','#7a2a24'],['#39442a','#d6bd7c']];
 const T1=['ANILAR','MEKTUPLAR','ŞİİRLER','SEYAHAT','MÜZİK','SANAT','TARİH','BAHÇE','GÜNLÜK','MASALLAR','DENİZ','İSTANBUL','RESİM','HİKÂYE'];
 const mat=i=>{if(mats[i])return mats[i];const[b,k]=PAL[i],c=document.createElement('canvas');c.width=128;c.height=512;const g=c.getContext('2d');g.fillStyle=b;g.fillRect(0,0,128,512);
  for(let q=0;q<2600;q++){g.fillStyle=q%2?'rgba(255,240,215,.05)':'rgba(0,0,0,.07)';g.fillRect(Math.random()*128,Math.random()*512,1+Math.random()*3,1+Math.random()*2)}
  const bant=y=>{const r=g.createLinearGradient(0,y-9,0,y+9);r.addColorStop(0,'rgba(0,0,0,.35)');r.addColorStop(.35,'rgba(255,245,220,.28)');r.addColorStop(.7,'rgba(0,0,0,.05)');r.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=r;g.fillRect(0,y-9,128,18);g.fillStyle=k;g.fillRect(0,y-14,128,2.5);g.fillRect(0,y+12,128,2.5)};
  const ys=i%3===0?[70,150,330,420]:i%3===1?[96,400]:[60,200,360,452];ys.forEach(bant);g.fillStyle=k;g.fillRect(0,14,128,4);g.fillRect(0,22,128,1.6);g.fillRect(0,494,128,4);g.fillRect(0,488,128,1.6);
  const a=ys[i%3===1?0:1]+22,e=ys[i%3===1?1:2]-22,m=(a+e)/2;if(i%2){g.fillStyle=i%4===1?'#2a130f':'#10202e';g.fillRect(8,a,112,e-a);g.strokeStyle=k;g.lineWidth=2;g.strokeRect(14,a+6,100,e-a-12)}
  g.save();g.translate(64,m);g.rotate(Math.PI/2);g.fillStyle=k;g.textAlign='center';g.textBaseline='middle';let f=44;do{g.font='bold '+f+'px Georgia,serif';f-=2}while(g.measureText(T1[i]).width>e-a-24&&f>12);g.fillText(T1[i],0,2);g.restore();
  const sus=y=>{g.strokeStyle=k;g.fillStyle=k;g.lineWidth=2;for(let q=0;q<4;q++){g.beginPath();g.ellipse(64,y,18,6,q*Math.PI/4,0,7);g.stroke()}g.beginPath();g.arc(64,y,4,0,7);g.fill()};sus((ys[ys.length-1]+488)/2);sus((ys[0]+22)/2);
  const sh=g.createLinearGradient(0,0,128,0);sh.addColorStop(0,'rgba(0,0,0,.5)');sh.addColorStop(.3,'rgba(255,255,255,.1)');sh.addColorStop(.55,'rgba(255,255,255,.04)');sh.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=sh;g.fillRect(0,0,128,512);
  const t=new T.CanvasTexture(c);csFix(t);t.anisotropy=16;return mats[i]=new T.MeshStandardMaterial({map:t,roughness:.5,metalness:.1})};
 const col=p=>p.userData.bk||(p.userData.bk={c:PAL.map(()=>[]),p:[],u:[],k:[],pl:[]}),E=new T.Euler();
 const mk=(x,y,z,sx,sy,sz,rx,ry,rz)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(E.set(rx||0,ry||0,rz||0)),new T.Vector3(sx,sy,sz));
 const book=(p,v,x,y,z,w,h,d,rz,flat,ry)=>{const o=col(p);if(flat){o.c[v].push([mk(x,y,z,w,h,d,0,ry||0,Math.PI/2),1]);o.p.push([mk(x,y,z-.004,h*.965,w*.8,d*.93,0,ry||0,0)])}else{o.c[v].push([mk(x,y,z,w,h,d,0,0,rz||0),1]);o.p.push([mk(x,y,z-.004,w*.8,h*.965,d*.93,0,0,rz||0)])}};
 const bay=(p,x0,x1,y,H,zf,seed)=>{geo();let s=(seed*9301+49297)%233280;const r=()=>(s=(s*9301+49297)%233280)/233280,W=x1-x0;if(W<.24)return;let x=x0+.012;const end=x1-.012,o=col(p),NV=PAL.length;
  const stack=()=>{const h=.2+r()*.04,n=2+Math.floor(r()*3),cx=x+h/2+.012;if(cx+h/2>end)return false;let cy=y;for(let k=0;k<n;k++){const w=.032+r()*.018,d=.17+r()*.04;book(p,Math.floor(r()*NV),cx,cy+w/2,zf-d/2-.02,w,h*(1-k*.06),d,0,true,(r()-.5)*.16);cy+=w+.001}
   if(r()>.45&&H>.3)o[r()>.5?'u':'k'].push([mk(cx,cy+(0),zf-.12,.1,.12,.1)]);x=cx+h/2+.015;return true};
  let sinceS=0;while(x<end-.03){const left=end-x;if(sinceS>7+seed%4&&left>.3&&r()>.35){stack();sinceS=0;continue}
   /* takım ciltler: aynı renk ve boyda 3-5 cilt yan yana */const set=r()>.62?2+Math.floor(r()*3):1,v=Math.floor(r()*NV),hh=H*(.66+r()*.25),w0=.03+r()*.026,d=.18+r()*.05;
   for(let k=0;k<set;k++){const w=set>1?w0:.03+r()*.028;if(x+w>end)break;const h=set>1?hh:H*(.64+r()*.28);book(p,v,x+w/2,y+h/2,zf-d/2-.012-(set>1?.004:r()*.018),w,h,d);x+=w+.0012;sinceS++}
   if(end-x<.035)break;if(end-x<.12&&r()>.4){const w=.034,h=H*.74,a=Math.min(.3,(end-x-w)/h*1.0);if(a>.05)book(p,Math.floor(r()*NV),x+w/2+Math.sin(a)*h/2+.004,y+Math.cos(a)*h/2+.004,zf-.12,w,h,.2,-(-a));break}}};
 const flush=(p,brass)=>{const o=p.userData.bk;if(!o)return;const im=(g,m,l,c)=>{if(!l.length)return;const q=new T.InstancedMesh(g,m,l.length);l.forEach((a,i)=>q.setMatrixAt(i,a[0]));q.frustumCulled=false;p.add(q)};
  o.c.forEach((l,i)=>im(gC,mat(i),l));const pt=document.createElement('canvas');pt.width=8;pt.height=64;{const g=pt.getContext('2d');for(let y=0;y<64;y++){const k=205+Math.random()*35|0;g.fillStyle='rgb('+k+','+(k-14)+','+(k-42)+')';g.fillRect(0,y,8,1)}}const t=new T.CanvasTexture(pt);csFix(t);im(gP,new T.MeshStandardMaterial({map:t,roughness:.9}),o.p);
  im(gU,brass,o.u);im(gK,new T.MeshStandardMaterial({color:'#2d4a5a',roughness:.35,metalness:.2}),o.k.map(a=>{const m=a[0].clone();m.elements[13]+=.05;return[m]}));p.userData.bk=null};
 return{bay,flush}})();
if(performance.now()-__nt>40)await __nefes(0.665);function populateNaturalBookshelfBay(parent,xStart,xEnd,yFloor,shelfH,zFront,spineMaterials,brassMat,seed){BOOKS.bay(parent,xStart,xEnd,yFloor,shelfH,zFront,seed)}

if(performance.now()-__nt>40)await __nefes(0.668);function buildMonumentalVinylLibraryAndConsole(wallX, wallY0, wallZ, facingDir, explicitW, explicitH, upperPanelTopY) {
  const rootScene = getActiveSceneRoot();
  bindBirdCameraDragControls();
  VINYL_CLICK_TARGETS.length = 0;
  turntableState.libraryFillLights.length = 0;

  const libW = explicitW;
  const libH = explicitH;
  const libD = 0.56;
  const baseH = Math.min(0.68, libH * 0.17);
  const crownH = 0.14;
  const cheekW = Math.min(0.36, libW * 0.048);
  const centerPierW = Math.min(0.28, libW * 0.036);
  const shelfThick = 0.048;

  const root = new T.Group();
  root.position.set(wallX, wallY0, wallZ);
  root.rotation.y = facingDir;
  if (rootScene) rootScene.add(root);

  const texH = createRichWalnutTextures(2.4, 0.6, false);
  const texV = createRichWalnutTextures(0.6, 2.4, false);
  const texBack = createRichWalnutTextures(3.4, 2.6, true);

  const mWalnutH = new T.MeshStandardMaterial({
    map: texH.map,
    bumpMap: texH.bump,
    bumpScale: 0.004,
    roughness: 0.48,
    metalness: 0.06
  });
  const mWalnutV = new T.MeshStandardMaterial({
    map: texV.map,
    bumpMap: texV.bump,
    bumpScale: 0.004,
    roughness: 0.48,
    metalness: 0.06
  });
  const mWalnutDark = new T.MeshStandardMaterial({
    map: texH.map,
    bumpMap: texH.bump,
    bumpScale: 0.004,
    color: '#c29e80',
    roughness: 0.56,
    metalness: 0.05
  });
  const mBackWalnut = new T.MeshStandardMaterial({
    map: texBack.map,
    bumpMap: texBack.bump,
    bumpScale: 0.004,
    roughness: 0.60,
    metalness: 0.04
  });
  const mBrass = new T.MeshStandardMaterial({ color: '#d2a556', roughness: 0.28, metalness: 0.80 });
  const mChrome = new T.MeshStandardMaterial({ color: '#d8dde3', roughness: 0.22, metalness: 0.86 });
  const mMatteBlack = new T.MeshStandardMaterial({ color: '#18191c', roughness: 0.45, metalness: 0.35 });
  const mAcrylic = new T.MeshPhysicalMaterial({
    color: '#dce8f2',
    transparent: true,
    opacity: 0.44,
    roughness: 0.08,
    metalness: 0.08
  });

  const addBox = (parent, w, h, d, mat, x, y, z) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };

  addBox(root, libW, crownH, libD + 0.04, mWalnutH, 0, libH - crownH / 2, (libD + 0.04) / 2);
  addBox(root, libW, baseH, libD + 0.02, mWalnutDark, 0, baseH / 2, (libD + 0.02) / 2);
  addBox(root, libW - cheekW * 1.6, libH - baseH - crownH, 0.03, mBackWalnut, 0, baseH + (libH - baseH - crownH) / 2, 0.02);

  [-libW / 2 + cheekW / 2, libW / 2 - cheekW / 2].forEach((px) => {
    addBox(root, cheekW, libH - baseH - crownH, libD + 0.025, mWalnutV, px, baseH + (libH - baseH - crownH) / 2, (libD + 0.025) / 2);
    addBox(root, cheekW * 0.46, libH - baseH - crownH - 0.24, 0.018, mWalnutDark, px, baseH + (libH - baseH - crownH) / 2, libD + 0.032);
  });

  const doorCount = 6;
  const doorW = (libW - cheekW * 2) / doorCount;
  const knobGeo = new T.SphereGeometry(0.016, 12, 10);
  for (let d = 0; d < doorCount; d++) {
    const dx = -libW / 2 + cheekW + doorW * (d + 0.5);
    addBox(root, doorW - 0.018, baseH - 0.08, 0.022, mWalnutH, dx, baseH / 2 + 0.01, libD + 0.028);
    const knob = new T.Mesh(knobGeo, mBrass);
    knob.position.set(dx + (d % 2 === 0 ? doorW * 0.34 : -doorW * 0.34), baseH * 0.62, libD + 0.048);
    root.add(knob);
  }

  /* Kitaplığın devamı: kartonpiyere değmeden, ona kadar uzanan ahşap üst panel */
  if (upperPanelTopY && upperPanelTopY - wallY0 > libH + 0.05) {
    const upH = (upperPanelTopY - wallY0) - libH;
    const upD = libD + 0.02;
    addBox(root, libW, upH, upD, mWalnutV, 0, libH + upH / 2, upD / 2);
    for (let d = 0; d < doorCount; d++) {
      const dx = -libW / 2 + cheekW + doorW * (d + 0.5);
      addBox(root, doorW - 0.10, upH - 0.14, 0.018, mWalnutH, dx, libH + upH / 2, upD + 0.009);
    }
  }

  const netInnerW = libW - cheekW * 2 - centerPierW;
  const gridAreaW = netInnerW * 0.60;
  const archiveAreaW = netInnerW - gridAreaW;
  const gridStartX = -libW / 2 + cheekW;
  const dividerX = gridStartX + gridAreaW + centerPierW / 2;

  addBox(root, centerPierW, libH - baseH - crownH, libD + 0.02, mWalnutV, dividerX, baseH + (libH - baseH - crownH) / 2, (libD + 0.02) / 2);
  addBox(root, centerPierW * 0.44, libH - baseH - crownH - 0.24, 0.018, mWalnutDark, dividerX, baseH + (libH - baseH - crownH) / 2, libD + 0.028);

  const innerH = libH - baseH - crownH;
  const cellW = (gridAreaW - shelfThick * (VINYL_GRID_COLS - 1)) / VINYL_GRID_COLS;
  const cellH = (innerH - shelfThick * (VINYL_GRID_ROWS - 1)) / VINYL_GRID_ROWS;

  for (let r = 1; r < VINYL_GRID_ROWS; r++) {
    const ry = baseH + r * (cellH + shelfThick) - shelfThick / 2;
    addBox(root, gridAreaW, shelfThick, libD - 0.02, mWalnutH, gridStartX + gridAreaW / 2, ry, libD / 2);
  }
  for (let c = 1; c < VINYL_GRID_COLS; c++) {
    const cx = gridStartX + c * (cellW + shelfThick) - shelfThick / 2;
    addBox(root, shelfThick, innerH, libD - 0.02, mWalnutV, cx, baseH + innerH / 2, libD / 2);
  }

  [-0.32, -0.10, 0.14].forEach((xRatio, idx) => {
    const fillL = new T.PointLight(0xffd796, 0.72, libW * 0.95);
    fillL.position.set(libW * xRatio, baseH + innerH * (idx === 1 ? 0.68 : 0.45), 1.15);
    fillL.userData._origIntensity = 0.72;
    root.add(fillL);
    turntableState.libraryFillLights.push(fillL);
  });

  const activeSpot = new T.PointLight(0xffe1a8, 0.0, 1.8);
  activeSpot.userData.isVinylSystemLight = true;
  if (rootScene) rootScene.add(activeSpot);
  turntableState.activeSlotSpot = activeSpot;

  const minCell = Math.min(cellW, cellH);
  const discR = minCell * 0.33;
  const sleeveSize = minCell * 0.66;
  turntableState.sleeveSizeWorld = sleeveSize;
  turntableState.cellHWorld = cellH;

  const sharedGuardGeo = new T.CylinderGeometry(0.006, 0.006, cellW * 0.90, 10);
  const sharedCradleGeo = new T.BoxGeometry(sleeveSize * 1.06, 0.018, 0.048);
  
  const sharedSleevePanelGeo = new T.BoxGeometry(sleeveSize, sleeveSize, 0.004);
  const sharedRimBGeo = new T.BoxGeometry(sleeveSize, 0.012, 0.012);
  const sharedRimSGeo = new T.BoxGeometry(0.012, sleeveSize, 0.012);
  const sharedDiscGeo = new T.CylinderGeometry(discR, discR, 0.009, 36);
  const sharedPinGeo = new T.CylinderGeometry(0.009, 0.012, 0.24, 12);
  const sharedCapGeo = new T.CylinderGeometry(0.020, 0.020, 0.012, 16);
  const rimMat = new T.MeshStandardMaterial({ color: '#2a1c16', roughness: 0.7 });
  const sharedHitGeo = new T.PlaneGeometry(cellW * 0.92, cellH * 0.9);
  const sharedHitMat = new T.MeshBasicMaterial({ visible: false, side: T.DoubleSide });

  VINYL_SLOTS.forEach((slot) => {
    const cx = gridStartX + slot.col * (cellW + shelfThick) + cellW / 2;
    const cy = libH - crownH - slot.row * (cellH + shelfThick) - cellH / 2;
    const cz = 0.24;
    const floorY = cy - cellH / 2;
    const sy = floorY + 0.018 + sleeveSize / 2;

    if (slot.isSleeved) {
      const sleeveTex = createVinylArtTexture(slot.idx, true, slot.coverDataUrl);
      const innerDiscTex = createVinylArtTexture(slot.idx, false, slot.coverDataUrl);

      const cradle = new T.Mesh(sharedCradleGeo, mWalnutDark);
      cradle.position.set(cx, floorY + 0.009, cz + 0.004);
      root.add(cradle);

      const sleeveGrp = new T.Group();
      sleeveGrp.position.set(cx, sy, cz);
      sleeveGrp.rotation.x = -0.05;
      sleeveGrp.userData.vinylSlotIdx = slot.idx;
      root.add(sleeveGrp);

      const sleeveMat = new T.MeshStandardMaterial({ map: sleeveTex, roughness: 0.56, metalness: 0.06 });
      const sleeveMesh = new T.Mesh(sharedSleevePanelGeo, sleeveMat);
      sleeveMesh.position.z = 0.0075;
      sleeveMesh.userData.vinylSlotIdx = slot.idx;
      sleeveGrp.add(sleeveMesh);
      const sleeveBack = new T.Mesh(sharedSleevePanelGeo, sleeveMat);
      sleeveBack.position.z = -0.0075;
      sleeveGrp.add(sleeveBack);
      const rimB = new T.Mesh(sharedRimBGeo, rimMat);
      rimB.position.set(0, -sleeveSize / 2 + 0.006, 0);
      sleeveGrp.add(rimB);
      [-1, 1].forEach((sx) => {
        const rimS = new T.Mesh(sharedRimSGeo, rimMat);
        rimS.position.set(sx * (sleeveSize / 2 - 0.006), 0, 0);
        sleeveGrp.add(rimS);
      });
      slot.sleeveMesh = sleeveMesh;
      VINYL_CLICK_TARGETS.push(sleeveMesh);

      const hitBox = new T.Mesh(sharedHitGeo, sharedHitMat);
      hitBox.position.set(cx, cy, cz + 0.06);
      hitBox.userData.vinylSlotIdx = slot.idx;
      root.add(hitBox);
      VINYL_CLICK_TARGETS.push(hitBox);

      const innerDiscGrp = new T.Group();
      innerDiscGrp.position.set(0, 0.008, 0);
      const discMesh = new T.Mesh(
        sharedDiscGeo,
        new T.MeshStandardMaterial({ map: innerDiscTex, roughness: 0.24, metalness: 0.36 })
      );
      discMesh.scale.set(0.92, 1, 0.92);
      discMesh.rotation.x = Math.PI / 2;
      discMesh.userData.vinylSlotIdx = slot.idx;
      innerDiscGrp.add(discMesh);
      sleeveGrp.add(innerDiscGrp);
      slot.discMesh = discMesh;
      VINYL_CLICK_TARGETS.push(discMesh);

      const guardBar = new T.Mesh(sharedGuardGeo, mBrass);
      guardBar.rotation.z = Math.PI / 2;
      guardBar.position.set(cx, sy - sleeveSize * 0.5 + 0.016, libD - 0.05);
      guardBar.userData.vinylSlotIdx = slot.idx;
      root.add(guardBar);
      VINYL_CLICK_TARGETS.push(guardBar);

      root.updateMatrixWorld(true);
      sleeveGrp.getWorldPosition(slot.homePos);
      sleeveGrp.getWorldQuaternion(slot.homeQuat);
      slot.discHomeLocal.copy(innerDiscGrp.position);
      slot.sleeveGroup = sleeveGrp;
      slot.discGroup = innerDiscGrp;
    } else {
      const mountPin = new T.Mesh(sharedPinGeo, mBrass);
      mountPin.rotation.x = Math.PI / 2;
      mountPin.position.set(cx, cy, 0.14);
      root.add(mountPin);

      const frontCap = new T.Mesh(sharedCapGeo, mBrass);
      frontCap.rotation.x = Math.PI / 2;
      frontCap.position.set(cx, cy, cz + 0.010);
      root.add(frontCap);

      const discTex = createVinylArtTexture(slot.idx, false, slot.coverDataUrl);
      const discGrp = new T.Group();
      discGrp.position.set(cx, cy, cz);
      root.add(discGrp);

      const discBody = new T.Mesh(
        sharedDiscGeo,
        new T.MeshStandardMaterial({ map: discTex, roughness: 0.24, metalness: 0.36 })
      );
      discBody.rotation.x = Math.PI / 2;
      discGrp.add(discBody);
      slot.discMesh = discBody;
      slot.discGroup = discGrp;
      discBody.userData.vinylSlotIdx = slot.idx;
      VINYL_CLICK_TARGETS.push(discBody);
    }
  });

  const bookRows = 11;
  const bookShelfThick = 0.028;
  const bookCellH = (innerH - bookShelfThick * (bookRows - 1)) / bookRows;
  const archStartX = dividerX + centerPierW / 2;
  const archColW = (archiveAreaW - shelfThick) / 2;

  addBox(root, shelfThick, innerH, libD - 0.03, mWalnutV, archStartX + archColW + shelfThick / 2, baseH + innerH / 2, libD / 2);
  for (let r = 1; r < bookRows; r++) {
    const ry = baseH + r * (bookCellH + bookShelfThick) - bookShelfThick / 2;
    addBox(root, archiveAreaW, bookShelfThick, libD - 0.03, mWalnutH, archStartX + archiveAreaW / 2, ry, libD / 2);
  }

  const bookFillLight = new T.PointLight(0xffd796, 0.65, libW * 0.85);
  bookFillLight.position.set(archStartX + archiveAreaW / 2, baseH + innerH * 0.58, 1.15);
  bookFillLight.userData._origIntensity = 0.65;
  root.add(bookFillLight);
  turntableState.libraryFillLights.push(bookFillLight);


  for (let r = 0; r < bookRows; r++) {
    for (let c = 0; c < 2; c++) {
      const bayX0 = archStartX + c * (archColW + shelfThick);
      const bayX1 = bayX0 + archColW;
      const by0 = baseH + r * (bookCellH + bookShelfThick);
      populateNaturalBookshelfBay(
        root,
        bayX0,
        bayX1,
        by0,
        bookCellH,
        libD - 0.06,
        null,
        mBrass,
        r * 13 + c * 5 + 3
      );
    }
  }

  BOOKS.flush(root,mBrass);
  const consoleGrp = new T.Group();
  consoleGrp.position.set(0, 0, 3.95);
  root.add(consoleGrp);

  const cW = 3.06, cH = 1.06, cD = 0.82;
  addBox(consoleGrp, cW, 0.072, cD, mWalnutH, 0, cH - 0.036, 0);
  /* v245: yan tahtalar üst tablanın altında biter (üstte ve yanda titriyordu) */
  addBox(consoleGrp, 0.075, cH - 0.072, cD, mWalnutV, -cW / 2 + 0.0375, (cH - 0.072) / 2, 0);
  addBox(consoleGrp, 0.075, cH - 0.072, cD, mWalnutV, cW / 2 - 0.0375, (cH - 0.072) / 2, 0);
  addBox(consoleGrp, 0.056, cH - 0.07, cD - 0.06, mWalnutV, -0.48, (cH - 0.07) / 2, 0);
  addBox(consoleGrp, 0.056, cH - 0.07, cD - 0.06, mWalnutV, 0.48, (cH - 0.07) / 2, 0);
  addBox(consoleGrp, cW - 0.14, 0.048, cD - 0.04, mWalnutDark, 0, 0.54, 0);
  addBox(consoleGrp, cW - 0.14, 0.048, cD - 0.04, mWalnutDark, 0, 0.11, 0);

  const consoleBays = [
    [-cW / 2 + 0.08, -0.51, 0.564, 0.42, 11],
    [-0.45, 0.45, 0.564, 0.42, 22],
    [0.51, cW / 2 - 0.08, 0.564, 0.42, 33],
    [-cW / 2 + 0.08, -0.51, 0.134, 0.38, 44],
    [-0.45, 0.45, 0.134, 0.38, 55],
    [0.51, cW / 2 - 0.08, 0.134, 0.38, 66]
  ];
  consoleBays.forEach(([x0, x1, y0, bh, seedVal], bIdx) => {
    populateNaturalBookshelfBay(consoleGrp, x0, x1, y0, bh, cD / 2 - 0.05, null, mBrass, seedVal);
    if (bIdx % 2 === 0) {
      const leanSleeve = new T.Mesh(
        new T.BoxGeometry(0.018, bh * 0.78, 0.34),
        new T.MeshStandardMaterial({ map: createVinylArtTexture((bIdx * 4) % VINYL_TOTAL_SLOTS, true, ''), roughness: 0.6 })
      );
      leanSleeve.position.set(x1 - 0.09, y0 + bh * 0.39, 0.02);
      leanSleeve.rotation.z = 0.24;
      consoleGrp.add(leanSleeve);
    }
  });

  BOOKS.flush(consoleGrp,mBrass);
  const ttGrp = new T.Group();
  ttGrp.position.set(-0.96, cH, 0.02);
  ttGrp.scale.setScalar(1.24);
  consoleGrp.add(ttGrp);

  const footGeo = new T.CylinderGeometry(0.024, 0.028, 0.016, 16);
  [[-0.24, -0.18], [0.24, -0.18], [-0.24, 0.18], [0.24, 0.18]].forEach(([fx, fz]) => {
    const fMesh = new T.Mesh(footGeo, mMatteBlack);
    fMesh.position.set(fx, 0.008, fz);
    ttGrp.add(fMesh);
  });

  addBox(ttGrp, 0.60, 0.058, 0.48, mWalnutDark, 0, 0.045, 0);
  addBox(ttGrp, 0.56, 0.008, 0.44, mMatteBlack, 0, 0.078, 0);

  addBox(ttGrp, 0.036, 0.016, 0.036, mChrome, -0.23, 0.088, 0.16);
  const strobeDot = new T.Mesh(
    new T.SphereGeometry(0.006, 10, 8),
    new T.MeshStandardMaterial({ color: '#ff5a36', emissive: '#ff4518', emissiveIntensity: 2.2 })
  );
  strobeDot.position.set(-0.214, 0.092, 0.145);
  ttGrp.add(strobeDot);

  addBox(ttGrp, 0.042, 0.012, 0.032, mChrome, -0.22, 0.086, 0.11);
  addBox(ttGrp, 0.026, 0.012, 0.022, mBrass, -0.175, 0.086, 0.155);
  addBox(ttGrp, 0.026, 0.012, 0.022, mBrass, -0.142, 0.086, 0.155);

  addBox(ttGrp, 0.026, 0.006, 0.16, mChrome, 0.24, 0.084, 0.06);
  addBox(ttGrp, 0.018, 0.014, 0.022, mMatteBlack, 0.24, 0.092, 0.06);

  const restPost = new T.Mesh(new T.CylinderGeometry(0.004, 0.005, 0.026, 10), mChrome);
  restPost.position.set(0.148, 0.095, 0.11);
  ttGrp.add(restPost);
  const restCradle = new T.Mesh(new T.TorusGeometry(0.008, 0.0022, 8, 14, Math.PI), mMatteBlack);
  restCradle.rotation.z = Math.PI;
  restCradle.position.set(0.148, 0.108, 0.11);
  ttGrp.add(restCradle);

  const platterGrp = new T.Group();
  platterGrp.position.set(-0.04, 0.084, 0.01);
  const strobeTex = createStrobeRimTexture();
  const platterCapMat = new T.MeshStandardMaterial({ color: '#1b1c20', roughness: 0.78 });
  const platterMesh = new T.Mesh(
    new T.CylinderGeometry(0.196, 0.200, 0.020, 44),
    [
      new T.MeshStandardMaterial({ map: strobeTex, metalness: 0.72, roughness: 0.28 }),
      platterCapMat,
      platterCapMat
    ]
  );
  platterGrp.add(platterMesh);
  const spindle = new T.Mesh(new T.CylinderGeometry(0.006, 0.006, 0.042, 12), mBrass);
  spindle.position.y = 0.021;
  platterGrp.add(spindle);
  ttGrp.add(platterGrp);
  turntableState.platterGroup = platterGrp;

  const armBaseMount = new T.Group();
  armBaseMount.position.set(0.21, 0.082, -0.14);
  ttGrp.add(armBaseMount);

  const basePlate = new T.Mesh(new T.CylinderGeometry(0.036, 0.040, 0.014, 24), mChrome);
  basePlate.position.y = 0.007;
  armBaseMount.add(basePlate);

  const vtaRing = new T.Mesh(new T.CylinderGeometry(0.028, 0.028, 0.012, 20), mBrass);
  vtaRing.position.y = 0.018;
  armBaseMount.add(vtaRing);

  const antiSkateRod = new T.Mesh(new T.CylinderGeometry(0.0018, 0.0018, 0.042, 8), mChrome);
  antiSkateRod.rotation.z = Math.PI / 2;
  antiSkateRod.position.set(0.026, 0.026, -0.01);
  armBaseMount.add(antiSkateRod);
  const antiSkateThread = new T.Mesh(new T.CylinderGeometry(0.0008, 0.0008, 0.022, 6), mChrome);
  antiSkateThread.position.set(0.044, 0.015, -0.01);
  armBaseMount.add(antiSkateThread);
  const antiSkateWeight = new T.Mesh(new T.CylinderGeometry(0.005, 0.005, 0.010, 12), mBrass);
  antiSkateWeight.position.set(0.044, 0.005, -0.01);
  armBaseMount.add(antiSkateWeight);

  const tonearmPivot = new T.Group();
  tonearmPivot.position.set(0, 0.026, 0);
  armBaseMount.add(tonearmPivot);
  turntableState.tonearmPivot = tonearmPivot;

  addBox(tonearmPivot, 0.034, 0.024, 0.022, mChrome, 0, 0.012, 0);

  const cueLever = new T.Mesh(new T.CylinderGeometry(0.0022, 0.0022, 0.038, 8), mChrome);
  cueLever.rotation.x = Math.PI / 3;
  cueLever.position.set(0.024, 0.012, 0.024);
  tonearmPivot.add(cueLever);

  const lifterStem = new T.Mesh(new T.CylinderGeometry(0.0025, 0.0025, 0.020, 8), mChrome);
  lifterStem.position.set(-0.008, 0.012, 0.048);
  tonearmPivot.add(lifterStem);

  const lifterBar = new T.Mesh(new T.BoxGeometry(0.042, 0.003, 0.006), mMatteBlack);
  lifterBar.position.set(-0.012, 0.020, 0.048);
  tonearmPivot.add(lifterBar);
  turntableState.lifterBarMesh = lifterBar;

  const armLiftPivot = new T.Group();
  armLiftPivot.position.set(0, 0.018, 0);
  armLiftPivot.rotation.x = -0.14;
  tonearmPivot.add(armLiftPivot);
  turntableState.armLiftPivot = armLiftPivot;

  const rearStub = new T.Mesh(new T.CylinderGeometry(0.004, 0.004, 0.065, 10), mChrome);
  rearStub.rotation.x = Math.PI / 2;
  rearStub.position.set(0, 0, -0.032);
  armLiftPivot.add(rearStub);

  const counterweight = new T.Mesh(new T.CylinderGeometry(0.016, 0.016, 0.028, 20), mChrome);
  counterweight.rotation.x = Math.PI / 2;
  counterweight.position.set(0, 0, -0.048);
  armLiftPivot.add(counterweight);

  const scaleRing = new T.Mesh(new T.CylinderGeometry(0.0166, 0.0166, 0.006, 20), mMatteBlack);
  scaleRing.rotation.x = Math.PI / 2;
  scaleRing.position.set(0, 0, -0.034);
  armLiftPivot.add(scaleRing);

  const sCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, 0, 0),
    new T.Vector3(0, 0.002, 0.09),
    new T.Vector3(-0.018, 0.002, 0.16),
    new T.Vector3(-0.048, 0.001, 0.22),
    new T.Vector3(-0.062, 0.0, 0.255)
  ]);
  const sTubeMesh = new T.Mesh(new T.TubeGeometry(sCurve, 24, 0.0038, 10, false), mChrome);
  armLiftPivot.add(sTubeMesh);

  const collar = new T.Mesh(new T.CylinderGeometry(0.0055, 0.0055, 0.010, 12), mBrass);
  collar.rotation.x = Math.PI / 2;
  collar.rotation.y = 0.28;
  collar.position.set(-0.063, 0, 0.258);
  armLiftPivot.add(collar);

  const headshellGrp = new T.Group();
  headshellGrp.position.set(-0.066, -0.001, 0.268);
  headshellGrp.rotation.y = 0.28;
  armLiftPivot.add(headshellGrp);

  addBox(headshellGrp, 0.016, 0.004, 0.032, mMatteBlack, 0, 0.002, 0.014);
  const fingerLift = new T.Mesh(new T.CylinderGeometry(0.0012, 0.0012, 0.018, 8), mChrome);
  fingerLift.rotation.z = Math.PI / 2;
  fingerLift.position.set(-0.012, 0.004, 0.016);
  headshellGrp.add(fingerLift);
  addBox(headshellGrp, 0.012, 0.008, 0.018, mBrass, 0, -0.003, 0.016);
  const stylusTip = new T.Mesh(new T.ConeGeometry(0.0018, 0.007, 8), mChrome);
  stylusTip.rotation.x = Math.PI;
  stylusTip.position.set(0, -0.009, 0.021);
  headshellGrp.add(stylusTip);

  const lidPivot = new T.Group();
  lidPivot.position.set(0, 0.074, -0.232);
  ttGrp.add(lidPivot);
  turntableState.lidPivot = lidPivot;

  [-0.19, 0.19].forEach((hx) => {
    addBox(ttGrp, 0.034, 0.022, 0.018, mChrome, hx, 0.078, -0.232);
  });

  const lidW = 0.58, lidH = 0.092, lidD = 0.46;
  const lidBox = new T.Mesh(new T.BoxGeometry(lidW, lidH, lidD), mAcrylic);
  lidBox.position.set(0, lidH / 2, lidD / 2);
  lidPivot.add(lidBox);

  const edgeMat = new T.LineBasicMaterial({ color: '#e8dfd1', transparent: true, opacity: 0.72 });
  const lidEdges = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(lidW, lidH, lidD)), edgeMat);
  lidEdges.position.copy(lidBox.position);
  lidPivot.add(lidEdges);

  const lampGrp = new T.Group();
  lampGrp.position.set(0.96, cH, -0.05);
  lampGrp.scale.setScalar(1.22);
  consoleGrp.add(lampGrp);

  const lampFoot = new T.Mesh(new T.CylinderGeometry(0.095, 0.115, 0.024, 28), mBrass);
  lampFoot.position.y = 0.012;
  lampGrp.add(lampFoot);

  const lampWoodStem = new T.Mesh(new T.CylinderGeometry(0.024, 0.046, 0.22, 24), mWalnutDark);
  lampWoodStem.position.y = 0.13;
  lampGrp.add(lampWoodStem);

  const lampNeck = new T.Mesh(new T.CylinderGeometry(0.014, 0.018, 0.08, 16), mBrass);
  lampNeck.position.y = 0.27;
  lampGrp.add(lampNeck);

  const bulbMat = new T.MeshStandardMaterial({
    color: '#fff6de',
    emissive: '#ffb84d',
    emissiveIntensity: 0.2,
    roughness: 0.2
  });
  const lampBulb = new T.Mesh(new T.SphereGeometry(0.036, 16, 14), bulbMat);
  lampBulb.position.y = 0.35;
  lampGrp.add(lampBulb);
  turntableState.lampBulbMat = bulbMat;

  const shadeMat = new T.MeshStandardMaterial({
    color: '#f5dfb8',
    emissive: '#ff9d3b',
    emissiveIntensity: 0.12,
    roughness: 0.52,
    side: T.DoubleSide
  });
  const lampShade = new T.Mesh(new T.CylinderGeometry(0.135, 0.225, 0.23, 32, 1, true), shadeMat);
  lampShade.position.y = 0.39;
  lampGrp.add(lampShade);

  const shadeTopRing = new T.Mesh(new T.RingGeometry(0.02, 0.135, 32), mBrass);
  shadeTopRing.rotation.x = -Math.PI / 2;
  shadeTopRing.position.y = 0.504;
  lampGrp.add(shadeTopRing);

  const finial = new T.Mesh(new T.SphereGeometry(0.018, 14, 12), mBrass);
  finial.position.y = 0.525;
  lampGrp.add(finial);
  turntableState.lampShadeMat = shadeMat;

  const lampLight = new T.PointLight(0xff9b38, 0.0, 9.5, 1.4);
  lampLight.position.set(0, 0.36, 0.06);
  lampLight.userData.isVinylSystemLight = true;
  lampGrp.add(lampLight);
  turntableState.lampLight = lampLight;

  const lampPoolLight = new T.PointLight(0xffb454, 0.0, 4.2, 1.5);
  lampPoolLight.position.set(-0.22, 0.24, 0.16);
  lampPoolLight.userData.isVinylSystemLight = true;
  lampGrp.add(lampPoolLight);
  turntableState.lampPoolLight = lampPoolLight;

  const standGrp = new T.Group();
  standGrp.position.set(0.0, cH, 0.05);
  standGrp.scale.setScalar(1.22);
  consoleGrp.add(standGrp);
  addBox(standGrp, 0.38, 0.026, 0.28, mWalnutDark, 0, 0.013, 0);
  const backProp = addBox(standGrp, 0.34, 0.32, 0.022, mWalnutH, 0, 0.16, -0.05);
  backProp.rotation.x = -0.32;
  addBox(standGrp, 0.384, 0.028, 0.026, mBrass, 0, 0.032, 0.045);

  root.updateMatrixWorld(true);
  const nF = new T.Vector3(0, Math.sin(0.32), Math.cos(0.32));
  const uF = new T.Vector3(0, Math.cos(0.32), -Math.sin(0.32));
  const faceC = new T.Vector3(0, 0.16, -0.05).addScaledVector(nF, 0.011);
  const faceBot = new T.Vector3(0, 0.03, faceC.z - Math.tan(0.32) * (0.03 - faceC.y));
  const standTargetLocal = faceBot.clone().addScaledVector(nF, 0.0095).addScaledVector(uF, (sleeveSize / 1.22) / 2);
  standGrp.localToWorld(standTargetLocal);
  turntableState.standAnchor.copy(standTargetLocal);
  turntableState.consoleRef = consoleGrp;
  turntableState.standGrpRef = standGrp;

  const dummyObj = new T.Object3D();
  standGrp.add(dummyObj);
  dummyObj.rotation.set(-0.32, 0, 0);
  dummyObj.updateMatrixWorld(true);
  dummyObj.getWorldQuaternion(turntableState.standQuat);
  standGrp.remove(dummyObj);

  const platterTargetLocal = new T.Vector3(0, 0.022, 0);
  platterGrp.localToWorld(platterTargetLocal);
  turntableState.platterAnchor.copy(platterTargetLocal);

  const dummyDisc = new T.Object3D();
  platterGrp.add(dummyDisc);
  dummyDisc.rotation.set(-Math.PI / 2, 0, 0);
  dummyDisc.updateMatrixWorld(true);
  dummyDisc.getWorldQuaternion(turntableState.platterQuat);
  platterGrp.remove(dummyDisc);

  const consoleCenterLocal = new T.Vector3(0, cH, 0);
  consoleGrp.localToWorld(consoleCenterLocal);
  turntableState.consoleCenterWorld.copy(consoleCenterLocal);
  turntableState.consoleForwardWorld.set(Math.sin(facingDir), 0, Math.cos(facingDir)).normalize();
  turntableState.consoleRightWorld.set(Math.cos(facingDir), 0, -Math.sin(facingDir)).normalize();

  turntableState.birdBaseOffset.set(0, 2.26, 1.56);

  turntableState.built = true;
}

if(performance.now()-__nt>40)await __nefes(0.670);window.updateVinylSlotData = (slotIdx, { title, audioUrl, coverImgSrc }) => {
  const s = VINYL_SLOTS[slotIdx];
  if (!s) return;
  if (typeof title === 'string') s.title = title;
  if (typeof audioUrl === 'string') s.audioUrl = audioUrl;
  if (coverImgSrc !== undefined) {
    s.coverDataUrl = coverImgSrc;
    if (s.isSleeved) {
      createVinylArtTexture(s.idx, true, coverImgSrc, (sleeveTx) => {
        if (s.sleeveMesh && s.sleeveMesh.material) {
          if (s.sleeveMesh.material.map) s.sleeveMesh.material.map.dispose();
          s.sleeveMesh.material.map = sleeveTx;
          s.sleeveMesh.material.needsUpdate = true;
        }
      });
      createVinylArtTexture(s.idx, false, coverImgSrc, (discTx) => {
        if (s.discMesh && s.discMesh.material) {
          if (s.discMesh.material.map) s.discMesh.material.map.dispose();
          s.discMesh.material.map = discTx;
          s.discMesh.material.needsUpdate = true;
        }
      });
    } else {
      createVinylArtTexture(s.idx, false, coverImgSrc, (discTx) => {
        if (s.discMesh && s.discMesh.material) {
          if (s.discMesh.material.map) s.discMesh.material.map.dispose();
          s.discMesh.material.map = discTx;
          s.discMesh.material.needsUpdate = true;
        }
      });
    }
  }
};

if(performance.now()-__nt>40)await __nefes(0.673);buildMonumentalVinylLibraryAndConsole(9.0,0,5,-Math.PI/2,9.55,6.0,6.54);
if(performance.now()-__nt>40)await __nefes(0.675);W.push({x1:8.35,x2:9.3,z1:.1,z2:9.9});if(performance.now()-__nt>40)await __nefes(0.678);W.push({x1:4.55,x2:5.55,z1:3.4,z2:6.6});
if(performance.now()-__nt>40)await __nefes(0.681);const spinM=new T.Mesh(new T.PlaneGeometry(.9,.9),new T.MeshStandardMaterial({side:2,roughness:.7}));if(performance.now()-__nt>40)await __nefes(0.683);spinM.position.set(-6.8,1.6,5);if(performance.now()-__nt>40)await __nefes(0.686);spinM.userData={k:'spin'};if(performance.now()-__nt>40)await __nefes(0.688);spinM.visible=false;if(performance.now()-__nt>40)await __nefes(0.691);S.add(spinM);
if(performance.now()-__nt>40)await __nefes(0.694);const st={mode:'intro',yaw:0,pitch:0,focus:-1,dim:0,t0:0,open:false},P=new T.Group();if(performance.now()-__nt>40)await __nefes(0.696);P.position.set(0,0,12.5);
if(performance.now()-__nt>40)await __nefes(0.699);const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
if(performance.now()-__nt>40)await __nefes(0.702);function setIntro(){$('#t1').textContent=D.title;$('#t2').textContent=D.sub;$('#t3').textContent=D.note}
/* v251: tek görsel değişince yalnız o eser yenilenir (eskiden 28 tablonun hepsi yeniden çizilip yükleniyordu) */
if(performance.now()-__nt>40)await __nefes(0.704);function eserCiz(i){const a=arts[i];if(!a||!D.arts[i])return;const set=c=>{const om=a.im.material.map;a.im.material.map=tx(c);a.im.material.emissiveMap=a.im.material.map;if(om&&om.dispose)om.dispose();a.im.material.emissive.set('#2a2a2a');a.im.material.needsUpdate=true};const e=D.arts[i];set(e.el||(e.bekle?bosTuval(1024,730):dflt(i)))}
/* görseli yoldayken duran boş keten tuval */
if(performance.now()-__nt>40)await __nefes(0.707);function bosTuval(w,h){return cv(w/4,h/4,(g,w,h)=>{g.fillStyle='#cbbfa8';g.fillRect(0,0,w,h);const r=g.createRadialGradient(w/2,h/2,h*.2,w/2,h/2,w*.7);r.addColorStop(0,'rgba(255,250,238,.35)');r.addColorStop(1,'rgba(60,40,20,.28)');g.fillStyle=r;g.fillRect(0,0,w,h)})}
if(performance.now()-__nt>40)await __nefes(0.709);function haliCiz(){drawRug(D.rugEl||null)}
if(performance.now()-__nt>40)await __nefes(0.712);function applyAll(){setIntro();setPortalSign(D.ps[0],D.ps[1]);drawBoard();drawName();
arts.forEach((a,i)=>eserCiz(i));
haliCiz()}
/* v251: yazı alanına yazarken yürünmez; pencere odağı gidince basılı kalmış tuş/parmak bırakılır; Esc yalnız açık tablo penceresini kapatır */
if(performance.now()-__nt>40)await __nefes(0.715);const keys={},yazi=e=>e.target&&e.target.matches&&e.target.matches('input,textarea,select');if(performance.now()-__nt>40)await __nefes(0.717);addEventListener('keydown',e=>{if(!e.key||yazi(e))return;const k=e.key.toLowerCase();keys[k]=1;if(k==='escape'&&$('#insp').classList.contains('on'))closeI();if(k==='e'&&st.focus>=0&&!st.open&&st.mode==='play')openI(st.focus)});
if(performance.now()-__nt>40)await __nefes(0.720);const birak=()=>{for(const k in keys)keys[k]=0;dr=null;jid=null;jv.x=jv.y=0;kn.style.transform='';turntableState.isDraggingBird=false};if(performance.now()-__nt>40)await __nefes(0.723);addEventListener('blur',birak);
if(performance.now()-__nt>40)await __nefes(0.725);document.addEventListener('visibilitychange',()=>{const t=turntableState;if(document.hidden){birak();t._gizli=!t.audioEl.paused;if(t._gizli)t.audioEl.pause();if(t._ctx&&t._ctx.state==='running'){t._ctxG=true;t._ctx.suspend().catch(()=>{})}}else{if(t._gizli&&t.phase==='playing'&&!ARA.on)t.audioEl.play().catch(()=>{});t._gizli=false;if(t._ctxG){t._ctxG=false;t._ctx.resume().catch(()=>{})}}});if(performance.now()-__nt>40)await __nefes(0.728);addEventListener('keyup',e=>{if(e.key)keys[e.key.toLowerCase()]=0});
if(performance.now()-__nt>40)await __nefes(0.730);const jv={x:0,y:0};if(performance.now()-__nt>40)await __nefes(0.733);let jid=null;if(performance.now()-__nt>40)await __nefes(0.736);const joy=$('#joy'),kn=$('#knob');
if(performance.now()-__nt>40)await __nefes(0.738);let jr=null;if(performance.now()-__nt>40)await __nefes(0.741);joy.onpointerdown=e=>{jid=e.pointerId;jr=joy.getBoundingClientRect();joy.setPointerCapture(jid);jm(e)};if(performance.now()-__nt>40)await __nefes(0.743);joy.onpointermove=e=>{if(e.pointerId==jid)jm(e)};if(performance.now()-__nt>40)await __nefes(0.746);joy.onpointerup=joy.onpointercancel=()=>{jid=null;jv.x=jv.y=0;kn.style.transform=''};
if(performance.now()-__nt>40)await __nefes(0.749);function jm(e){const b=jr;let x=e.clientX-b.left-56,y=e.clientY-b.top-56;const l=Math.hypot(x,y),m=44;if(l>m){x*=m/l;y*=m/l}kn.style.transform=`translate(${x}px,${y}px)`;jv.x=x/m;jv.y=y/m}
if(performance.now()-__nt>40)await __nefes(0.751);let dr=null;if(performance.now()-__nt>40)await __nefes(0.754);const ray=new T.Raycaster(),pt=new T.Vector2();
if(performance.now()-__nt>40)await __nefes(0.757);R.domElement.onpointerdown=e=>{if(!dr)dr={id:e.pointerId,x:e.clientX,y:e.clientY,m:0}};if(performance.now()-__nt>40)await __nefes(0.759);st.ry=st.rp=0;if(performance.now()-__nt>40)await __nefes(0.762);addEventListener('pointerup',e=>setTimeout(()=>{if(dr&&dr.id===e.pointerId)dr=null},0));if(performance.now()-__nt>40)await __nefes(0.764);addEventListener('pointercancel',e=>{if(dr&&dr.id===e.pointerId)dr=null});
if(performance.now()-__nt>40)await __nefes(0.767);addEventListener('pointermove',e=>{if(dr&&e.pointerId===dr.id&&e.target==R.domElement&&st.mode!=='intro'&&st.mode!=='dolly'){const dx=e.clientX-dr.x;dr.m+=Math.abs(dx)+Math.abs(e.clientY-dr.y);const f=e.pointerType==='mouse'?.42:.8;st.ry+=dx*.006*f;st.rp-=(e.clientY-dr.y)*.004*f;dr.x=e.clientX;dr.y=e.clientY}});
if(performance.now()-__nt>40)await __nefes(0.770);R.domElement.onpointerup=e=>{if(!dr||e.pointerId!==dr.id)return;if(dr&&dr.m<8&&st.mode=='play'&&!st.open&&!turntableState.cameraOverride&&!turntableState.cameraReturning){pt.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(pt,C);const h=ray.intersectObjects(picks.filter(p=>p.visible))[0];if(h&&h.distance<5){const u=h.object.userData;if(u.k=='art'){if(!(opts.onPick&&opts.onPick('painting',u.i)))openI(u.i)}else if(u.k=='spin')openI(-1);else if(u.k=='door')doors[u.i].force=!doors[u.i].force}}dr=null};
if(performance.now()-__nt>40)await __nefes(0.772);function openI(i){st.open=true;const sp=i<0,a=sp?{tag:'Dönen eser',t:'Senin Eserin',n:'Panelden kendi görselini yükle.'}:D.arts[i],im=sp?spinM.material.map.image:arts[i].im.material.map.image;$('#iimg').src=im.toDataURL?im.toDataURL('image/jpeg',.95):im.src;$('#itag').textContent=(sp?'':String(i+1).padStart(2,'0')+' · ')+a.tag.toLocaleUpperCase('tr');$('#ititle').textContent=a.t;$('#inote i').textContent=a.n;$('#insp').classList.add('on')}
if(performance.now()-__nt>40)await __nefes(0.775);function closeI(){if(!$('#insp').classList.contains('on'))return;st.open=false;$('#insp').classList.remove('on')}if(performance.now()-__nt>40)await __nefes(0.777);$('#x').onclick=closeI;if(performance.now()-__nt>40)await __nefes(0.780);$('#look').onclick=()=>st.focus<0?openI(-1):window.__view(st.focus);
/* v235: fotoğraf açıları: konum, bakış noktası, kare kadrajın görüş açısı */
if(performance.now()-__nt>40)await __nefes(0.783);let ang='free',artI=-1;if(performance.now()-__nt>40)await __nefes(0.785);const PRE={bird:[0,21.5,-1.4,0,5.2,-40,74],cross:[-41,2,-3,8,10.2,-38,64],cross2:[41,2,-47.5,-8,10.2,-12,64],front:[0,1.9,-4,0,10.5,-57,62],ceil:[3,1.2,-15,-4,20,-36,78],rec:[-3.4,1.7,8.9,7.2,2.9,3.1,62],read:[2.3,1.55,4.3,5.5,1.55,.2,60],tomb:[-2.2,1.9,8.9,-6.4,.9,4.4,58],hall:[0,1.5,24.5,0,2.6,10,62]};
if(performance.now()-__nt>40)await __nefes(0.788);const asili=()=>arts.map((a,i)=>i).filter(i=>Math.abs(arts[i].wx)<60&&arts[i].im.parent.visible);
if(performance.now()-__nt>40)await __nefes(0.791);const selArt=()=>{let b=0,m=1e9;asili().forEach(i=>{const a=arts[i],d=Math.hypot(a.wx-P.position.x,a.wz-P.position.z);if(d<m){m=d;b=i}});return b};
if(performance.now()-__nt>40)await __nefes(0.793);function presetCam(){let p=PRE[ang];if(ang=='art'){const a=arts[artI];p=[a.wx+a.nx*6,a.y-.4,a.wz+a.nz*6,a.wx,a.y-.1,a.wz]}C.position.set(p[0],p[1],p[2]);C.lookAt(p[3],p[4],p[5])}
/* kare vizör: ekranda nerede duruyorsa kameranın ortası oraya gelir; çekilen kare vizördekiyle birebir aynıdır */
if(performance.now()-__nt>40)await __nefes(0.796);const kareAci=()=>ang=='art'?Math.min(70,2*Math.atan((arts[artI].w+1.1)/2/6)*180/Math.PI+8):ang=='free'?58:PRE[ang][6];
if(performance.now()-__nt>40)await __nefes(0.798);function kadraj(){const b=$('#vf').getBoundingClientRect(),w=innerWidth,h=innerHeight;if(!b.height)return;C.fov=2*Math.atan(Math.tan(kareAci()*Math.PI/360)*h/b.height)*180/Math.PI;C.setViewOffset(w,h,w/2-(b.left+b.width/2),h/2-(b.top+b.height/2),w,h)}
if(performance.now()-__nt>40)await __nefes(0.801);function tabloSec(i){artI=i;$('#aad').textContent=String(i+1).padStart(2,'0')+' · '+D.arts[i].t;[...$('#arow').children].forEach(q=>{const o=+q.dataset.i===i;q.classList.toggle('on',o);if(o)q.scrollIntoView({block:'nearest',inline:'center'})});if(st.mode==='card')kadraj()}
if(performance.now()-__nt>40)await __nefes(0.804);function tabloSerit(){const R_=$('#arow');R_.textContent='';asili().forEach(i=>{const b=document.createElement('button');b.type='button';b.dataset.i=i;b.setAttribute('aria-label',D.arts[i].t);const m=arts[i].im.material.map,im=m&&m.image;b.append(cv(132,96,(g,w,h)=>{g.fillStyle='#3a2a1e';g.fillRect(0,0,w,h);if(im&&im.width){const k=Math.max(w/im.width,h/im.height);g.drawImage(im,(w-im.width*k)/2,(h-im.height*k)/2,im.width*k,im.height*k)}}));R_.append(b)})}
if(performance.now()-__nt>40)await __nefes(0.806);$('#arow').onclick=e=>{const b=e.target.closest('button');if(b)tabloSec(+b.dataset.i)};
if(performance.now()-__nt>40)await __nefes(0.809);function setAng(){document.querySelectorAll('#angles button').forEach(b=>{const o=b.dataset.a==ang;b.classList.toggle('on',o);if(o&&st.mode==='card')b.scrollIntoView({block:'nearest',inline:'center'})});$('#joy').style.display=ang=='free'?'block':'none';$('#studio').classList.toggle('tablo',ang=='art');if(ang=='art'){tabloSerit();tabloSec(artI<0||!asili().includes(artI)?selArt():artI)}else if(st.mode==='card')kadraj()}
if(performance.now()-__nt>40)await __nefes(0.812);$('#bpol').onclick=()=>{/* v251: plak sahnesi sürerken fotoğraf moduna geçilmez, önce kamera yerine döner */if(turntableState.cameraOverride||turntableState.cameraReturning||st.open){if(turntableState.cameraOverride)skipOrExitVinylCamera();return}st.mode='card';ang='free';artI=-1;$('#hud').style.display='none';$('#studio').style.display='block';document.body.classList.add('cm');setAng()};
if(performance.now()-__nt>40)await __nefes(0.814);$('#angles').onclick=e=>{const b=e.target.closest('button');if(b){ang=b.dataset.a;setAng()}};
if(performance.now()-__nt>40)await __nefes(0.817);$('#sback').onclick=()=>{st.mode='play';ang='free';C.clearViewOffset();C.fov=58;C.updateProjectionMatrix();$('#studio').style.display='none';$('#hud').style.display='flex';$('#joy').style.display='block';document.body.classList.remove('cm')};
if(performance.now()-__nt>40)await __nefes(0.819);$('#oc').onclick=()=>$('#out').classList.remove('on');
/* Polaroid: 88×107 mm kâğıt, 79 mm kare görüntü, altta geniş beyaz boşluk */
if(performance.now()-__nt>40)await __nefes(0.822);$('#shut').onclick=()=>{const N=1440,F=1078,q=kareAci();C.clearViewOffset();C.aspect=1;C.fov=q;C.updateProjectionMatrix();R.setPixelRatio(1);R.setSize(N,N,false);R.render(S,C);
const kare=cv(F,F,g=>{g.imageSmoothingQuality='high';g.drawImage(R.domElement,0,0,F,F)});
R.setPixelRatio(PR);R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;kadraj();R.render(S,C);
const out=cv(1200,1459,(g,w,h)=>{const r=16;g.beginPath();g.moveTo(r,0);g.arcTo(w,0,w,h,r);g.arcTo(w,h,0,h,r);g.arcTo(0,h,0,0,r);g.arcTo(0,0,w,0,r);g.closePath();g.clip();
 const k=g.createLinearGradient(0,0,w,h);k.addColorStop(0,'#fdfcf9');k.addColorStop(1,'#f5f3ed');g.fillStyle=k;g.fillRect(0,0,w,h);
 g.drawImage(kare,61,75);g.strokeStyle='rgba(30,24,18,.28)';g.lineWidth=2;g.strokeRect(61,75,F,F);
 const n=$('#cnote').value.trim();if(n){let f=64;g.fillStyle='#3b342e';g.textAlign='center';g.textBaseline='middle';do{g.font='italic 500 '+f+'px "Cormorant Garamond",Georgia,serif';f-=3}while(g.measureText(n).width>1020&&f>26);g.fillText(n,600,1306)}});
const u=out.toDataURL('image/png'),fl=$('#flash');$('#oimg').src=u;$('#dl').href=u;fl.style.transition='none';fl.style.opacity=.9;requestAnimationFrame(()=>requestAnimationFrame(()=>{fl.style.transition='';fl.style.opacity=0}));$('#out').classList.add('on')};
if(performance.now()-__nt>40)await __nefes(0.825);let _rw=0,_rh=0;if(performance.now()-__nt>40)await __nefes(0.827);function resize(){if(innerWidth===_rw&&innerHeight===_rh)return;_rw=innerWidth;_rh=innerHeight;R.setSize(_rw,_rh);C.aspect=_rw/_rh;C.updateProjectionMatrix();if(st.mode==='card')kadraj()}if(performance.now()-__nt>40)await __nefes(0.830);let _rt=0;if(performance.now()-__nt>40)await __nefes(0.832);addEventListener('resize',()=>{clearTimeout(_rt);_rt=setTimeout(resize,120)});if(performance.now()-__nt>40)await __nefes(0.835);resize();
/* uyarlamalı çözünürlük: kare süresi uzarsa çözünürlüğü düşür, rahatlarsa geri yükselt */
if(performance.now()-__nt>40)await __nefes(0.838);function adaptiveRes(now){if(window.__olcek)window.__olcek(now)}
if(performance.now()-__nt>40)await __nefes(0.840);$('#go').onclick=()=>{/* v234: ses motoru ilk plakta değil burada açılıp uyutulur */try{const A=window.AudioContext||window.webkitAudioContext;if(A&&!turntableState._ctx){turntableState._ctx=new A();turntableState._ctx.suspend().catch(()=>{})}}catch(e){}$('#intro').style.opacity=0;setTimeout(()=>$('#intro').style.display='none',1300);if(st.mode!=='intro')return;const it=Math.min((st.ia||0)*INTRO_WALK_SPEED_MULT/9,1);st.v0=4.1*.5*Math.PI/9*INTRO_WALK_SPEED_MULT*Math.sin(Math.PI*it);st.mode='dolly';st.t0=performance.now();st.dd=0;if(st.iz==null)st.iz=25.6};
/* kapıya yürüyüş: süre, hızlanma payı */
if(performance.now()-__nt>40)await __nefes(0.843);const DOLLY_T=10/1.05/INTRO_WALK_SPEED_MULT,DOLLY_UP=3.8/1.05/INTRO_WALK_SPEED_MULT;
/* o anki hızdan yumuşakça hızlanır, sonra uzun uzun yavaşlayıp kapıda durur; 0..1 yol oranı döner */
if(performance.now()-__nt>40)await __nefes(0.846);function dollyEase(time,dist,v0){const T1=DOLLY_UP,T2=DOLLY_T-T1,vp=(2*dist-T1*v0)/DOLLY_T,S3=u=>u*u*u-u*u*u*u/2,x=Math.min(time,DOLLY_T);
 let d;if(x<T1){const u=x/T1;d=T1*(v0*u+(vp-v0)*S3(u))}else{const u=(x-T1)/T2;d=T1*(v0+vp)/2+T2*vp*(u-S3(u))}return Math.min(1,d/dist)}
if(performance.now()-__nt>40)await __nefes(0.848);const MV={x:0,z:0};
if(performance.now()-__nt>40)await __nefes(0.851);(()=>{const gt=document.createElement('canvas');gt.width=gt.height=128;const gg=gt.getContext('2d'),gr=gg.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,214,140,.85)');gr.addColorStop(1,'rgba(255,214,140,0)');gg.fillStyle=gr;gg.fillRect(0,0,128,128);
const glowT=new T.CanvasTexture(gt);csFix(glowT);
const glowM=new T.MeshBasicMaterial({map:glowT,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false});
const shM=new T.MeshStandardMaterial({color:'#fff3d6',emissive:'#ffd48a',emissiveIntensity:1.6,roughness:.3,transparent:true,opacity:.92});
const V=(x,y,z)=>new T.Vector3(x,y,z);
/* 8 aplik aynı geometrileri paylaşır (her aplikte yeniden üretilmez) */
const pgG=new T.CylinderGeometry(.075,.075,.02,24);pgG.rotateZ(Math.PI/2);pgG.scale(1,1.9,1);
const rsG=new T.SphereGeometry(.03,12,10),cupG=new T.CylinderGeometry(.028,.016,.025,12),shG=new T.SphereGeometry(.04,14,10),capG=new T.ConeGeometry(.013,.025,10),finG=new T.SphereGeometry(.02,10,8),glG=new T.PlaneGeometry(1.1,1.1);
const tubeG={};[-1,1].forEach(s=>{tubeG[s]=new T.TubeGeometry(new T.CatmullRomCurve3([V(.03,-.02,0),V(.09,-.06,s*.07),V(.14,-.01,s*.13),V(.15,.06,s*.155)]),20,.0075,8)});
const sconce=(x,z,dir,ry)=>{const g=new T.Group();g.position.set(x,2.15,z);g.rotation.y=ry!==undefined?ry:dir>0?Math.PI:0;
 const pl=new T.Mesh(pgG,mBrass);pl.position.x=.01;g.add(pl);
 const rs=new T.Mesh(rsG,mBrass);rs.scale.set(.6,1,1);rs.position.set(.03,0,0);g.add(rs);
 [-1,1].forEach(s=>{g.add(new T.Mesh(tubeG[s],mBrass));
  const cup=new T.Mesh(cupG,mBrass);cup.position.set(.15,.07,s*.155);g.add(cup);
  const sh=new T.Mesh(shG,shM);sh.scale.set(1,1.7,1);sh.position.set(.15,.135,s*.155);g.add(sh);
  const cap=new T.Mesh(capG,mBrass);cap.position.set(.15,.215,s*.155);g.add(cap)});
 const fin=new T.Mesh(finG,mBrass);fin.scale.set(1,1.7,1);fin.position.set(.04,-.13,0);g.add(fin);
 const gl=new T.Mesh(glG,glowM);gl.rotation.y=Math.PI/2;gl.position.set(.004,.1,0);g.add(gl);
 S.add(g)};
[15.4,19.5,23.6].forEach(z=>{sconce(-2.19,z,-1);sconce(2.19,z,1)});sconce(-1.795,11.61,0,-Math.PI/2);sconce(1.795,11.61,0,-Math.PI/2);
})();
if(performance.now()-__nt>40)await __nefes(0.853);C.position.set(0,1.7,25);if(performance.now()-__nt>40)await __nefes(0.856);C.lookAt(0,1.6,0);if(performance.now()-__nt>40)await __nefes(0.859);applyAll();
if(performance.now()-__nt>40)await __nefes(0.861);const hit=(x,z)=>{for(let i=0;i<W.length;i++){const b=W[i];if(x>b.x1-.35&&x<b.x2+.35&&z>b.z1-.35&&z<b.z2+.35)return true}return false};
if(performance.now()-__nt>40)await __nefes(0.864);const upOK=(x,z)=>Math.abs(x)<=HX+7.75&&z<=7.7&&z>=H_ZB-7.7&&!(Math.abs(x)<HX+.65&&z<.65&&z>H_ZB-.8);
if(performance.now()-__nt>40)await __nefes(0.866);{
/* v208: restorasyon: üst kat kapalı (false yapılırsa eski davranış döner) */window.__ustKatKapali=true;{const tt=document.createElement('div');tt.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 108px);z-index:31;max-width:82vw;padding:10px 18px;text-align:center;opacity:0;pointer-events:none;transition:opacity .35s';tt.className='bilgi uyari';document.body.appendChild(tt);window.__restToast=m=>{tt.textContent=m;tt.style.opacity=1;clearTimeout(window.__rtT);window.__rtT=setTimeout(()=>{tt.style.opacity=0},3400)}}
window.__stairBtn=()=>{};/* v229: üst kat kapalı: düğme ekranda yok */}
if(performance.now()-__nt>40)await __nefes(0.869);const lookB=$('#look');
/* v238: kare süresi, kodun çalıştığı andan değil ekranın yenilenme damgasından okunur; son 6 karenin ortalaması kullanılır */
/* v252: sinematik saat: tek tek geciken kareler hareketi zıplatmaz, fark sonraki karelere azar azar dağıtılır; toplam süre gerçek süreyle aynı kalır */
/* düzgün hızlı geçiş: yumuşak kalkış, sabit hız, yumuşak duruş (tepe hız ortalamanın 1,54 katı) */
if(performance.now()-__nt>40)await __nefes(0.872);const _akis=x=>{const r=.35,m=1/(1-r);x=Math.max(0,Math.min(1,x));const A=u=>r*m*(u*u*u*(1-u*.5));return x<r?A(x/r):x>1-r?1-A((1-x)/r):m*(x-r*.5)};
if(performance.now()-__nt>40)await __nefes(0.874);const KARE={ak:0,ao:1/60,ae:0,son:0,b:new Float32Array(6),n:0,i:0,ham:0};
if(performance.now()-__nt>40)await __nefes(0.877);function kareDt(t){const h=KARE.son?Math.max(0,t-KARE.son)/1000:1/60;KARE.son=t;KARE.ham=h;if(h>.25){KARE.ae=0;KARE.ak=KARE.ao}else{KARE.ao+=(h-KARE.ao)*.15;const q=KARE.ao*.15;KARE.ak=KARE.ao+Math.max(-q,Math.min(q,KARE.ae*.08));KARE.ae+=h-KARE.ak}KARE.b[KARE.i]=Math.min(h,DT_MAX);KARE.i=(KARE.i+1)%6;if(KARE.n<6)KARE.n++;let a=0;for(let i=0;i<KARE.n;i++)a+=KARE.b[i];return a/KARE.n}
/* duvara değerken adım tümden iptal edilmez, duvara kadar kısalır */
if(performance.now()-__nt>40)await __nefes(0.880);const bosMu=(x,z)=>!hit(x,z);
if(performance.now()-__nt>40)await __nefes(0.882);function yuru(serbest,mx,mz){const p=P.position;for(let i=0,k=1;i<4;i++,k*=.5)if(serbest(p.x+mx*k,p.z)){p.x+=mx*k;break}for(let i=0,k=1;i<4;i++,k*=.5)if(serbest(p.x,p.z+mz*k)){p.z+=mz*k;break}}
/* v248: yan kapıya hangi açıdan yürünürse yürünsün kanat önceden açılır (eskiden çapraz gelince kapalı kanada çarpılıp bekleniyordu) */
if(performance.now()-__nt>40)await __nefes(0.885);function kapiyaGelen(d,dx,dz,now){const p=P.position,vx=p.x-(d.px===undefined?p.x:d.px),vz=p.z-(d.pz===undefined?p.z:d.pz),v=Math.hypot(vx,vz),m=Math.hypot(dx,dz);d.px=p.x;d.pz=p.z;if(v>.002&&v<2&&m<9.5&&-(dx*vx+dz*vz)/(v*(m||1))>.45)d.gel=now+700;return now<(d.gel||0)}
if(performance.now()-__nt>40)await __nefes(0.887);function loop(ts){if(PORT.bitti)return;requestAnimationFrame(loop);const now=ts||performance.now(),dt=kareDt(now),p=P.position;st.lo=st.mode=='intro'?1:st.mode=='dolly'?1-ease(Math.min((st.dd||0)/DOLLY_T,1)):0;st.sdt=(st.sdt||1/60)+(dt-(st.sdt||1/60))*.08;R.toneMappingExposure=.69*(1-.4*st.lo)*(.5+.5*turntableState.currentDimFactor);if(window.bkW)bkW.visible=p.z<25.9;let fx=Math.sin(st.yaw),fz=-Math.cos(st.yaw);
if(st.mode=='intro'){st.ia=(st.ia||0)+st.sdt;const t=Math.min(st.ia*INTRO_WALK_SPEED_MULT/9,1),z=25.6-4.1*(.5-.5*Math.cos(Math.PI*t));p.z=z;C.position.set(0,1.7,z);C.lookAt(0,1.6,0);st.iz=z}else if(st.mode=='dolly'){st.dd=(st.dd||0)+st.sdt;const t=Math.min(st.dd/DOLLY_T,1),z0=st.iz||25.6,es=dollyEase(st.dd,z0-12.5,st.v0||0),z=z0-es*(z0-12.5);p.z=z;{const e=es;C.position.set(0,1.7-.05*e,z);C.lookAt(0,1.6+.05*e,(z-1)*e)}doors[0].force=es>.6;if(t>=1){p.z=12.5;st.mode='play';if(PR<PRmax){PR=PRmax;R.setPixelRatio(PR);R.setSize(innerWidth,innerHeight)}doors[0].force=false;st.yaw=0;st.pitch=0;st.ry=0;st.rp=0;MV.x=0;MV.z=0;C.position.set(0,1.65,12.5);C.lookAt(0,1.65,11.5);$('#hud').style.display='flex';$('#joy').style.display='block'}}
else{{/* v236: bakış parmağı doğrudan izler; yalnız tek karelik titremeyi süzer */const a=1-Math.exp(-TURN_SMOOTH*dt),my=st.ry*a,mp=st.rp*a;st.yaw+=my;st.ry-=my;st.pitch=Math.max(-.7,Math.min(.7,st.pitch+mp));st.rp-=mp;
const ok=(keys.arrowright?1:0)-(keys.arrowleft?1:0);st.vk=(st.vk||0)+(ok*1.8-(st.vk||0))*(1-Math.exp(-TURN_SMOOTH*dt));if(Math.abs(st.vk)<.002)st.vk=0;st.yaw+=st.vk*dt}fx=Math.sin(st.yaw);fz=-Math.cos(st.yaw);let ix=(keys.d?1:0)-(keys.a?1:0)+jv.x,iz=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+jv.y;if(st.open||turntableState.cameraOverride||turntableState.cameraReturning||(st.mode=='card'&&ang!='free'))ix=iz=0;let l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l;l=1}if(l<JOY_DEADZONE){ix=iz=0}else{const q=(l-JOY_DEADZONE)/(1-JOY_DEADZONE)/l;ix*=q;iz*=q}/* v241: kademeli hız: itme miktarı hızı belirler; yumuşatma yalnız bu hedefe yaklaşmayı yumuşatır, orantıyı değiştirmez */
const it=Math.min(1,Math.hypot(ix,iz)),ga=(!it?0:(jid===null?(keys.shift?1:.55):JOY_MIN_SPEED_FRAC+(1-JOY_MIN_SPEED_FRAC)*Math.pow(it,JOY_CURVE))/it)*(iz>0?1-.3*Math.min(iz,1):1),ka=1-Math.exp(-3/(it?ACCEL_TIME:STOP_TIME)*dt);
MV.x+=(ix*ga-MV.x)*ka;MV.z+=(iz*ga-MV.z)*ka;if(!it&&Math.hypot(MV.x,MV.z)<.03)MV.x=MV.z=0;
{const bx=p.z<0?1:p.z<10?.68:.79,bz=bx*(p.z<0?.92:.8),kb=1-Math.exp(-5*dt);if(MV.bx===undefined){MV.bx=bx;MV.bz=bz}MV.bx+=(bx-MV.bx)*kb;MV.bz+=(bz-MV.bz)*kb}
{const h=jid!==null&&it>.8;if(h!==joy._h){joy._h=h;joy.style.borderColor=h?'#e9c877':'';joy.style.boxShadow=h?'0 0 14px #e9c87766':''}}const mx=(fx*-MV.z+Math.cos(st.yaw)*MV.x)*WALK_SPEED*MV.bx*dt,mz=(fz*-MV.z+Math.sin(st.yaw)*MV.x)*WALK_SPEED*MV.bz*dt;if(mx||mz)yuru(window.__up?upOK:window.__mz?window.__mzOK:bosMu,mx,mz);window.__stairStep&&window.__stairStep(p,st);
let nf=-1;for(let i=0;i<rings.length;i++){const r=rings[i];if(Math.hypot(r.position.x-p.x,r.position.z-p.z)<1.5)nf=r.userData.k=='spin'?-2:r.userData.i}if(window.__up)nf=-1;st.focus=nf>=0?nf:-1;
st.dim+=(((st.mode!=='card'&&nf!=-1||(st.open&&!window.__viewing))?1:0)-st.dim)*Math.min(1,dt*3);{const g=(nf!=-1&&!st.open&&st.mode=='play')?'block':'none';if(lookB.style.display!==g)lookB.style.display=g}
if(nf>=0){const a=arts[nf];spot.position.set(a.x,4.2,a.z);spot.target.position.set(a.wx,a.y,a.wz)}spot.intensity=st.dim*(nf>=0?3.5:0);
const vd=turntableState.currentDimFactor,k=(1-.7*st.dim)*vd;amb.intensity=.2*k;hemi.intensity=.14*k;sun.intensity=.3*k;for(let i=0;i<LS.length;i++)LS[i][0].intensity=LS[i][1]*(1-.8*st.dim)*vd;
if(turntableState.cameraOverride||turntableState.cameraReturning||(window.__sit&&window.__sit.on)){}else if(st.mode=='card'&&ang!='free')presetCam();else{const ey=window.__up?14.87:1.65+(window.__stairH?window.__stairH(p.x,p.z):0);C.position.set(p.x,ey,p.z);const cp=Math.cos(st.pitch);C.lookAt(p.x+fx*cp,ey+Math.sin(st.pitch),p.z+fz*cp)}}
if(window.__extra)window.__extra(dt);
for(let i=0;i<doors.length;i++){const d=doors[i],dx=p.x-d.x,dz=p.z-d.z,dn=dx*d.nx+dz*d.nz,dtan=Math.abs(-dx*d.nz+dz*d.nx);if(d.o<.04)d.dir=dn>=0?-1:1;const inZ=Math.abs(dn)<6.48&&dtan<1.9,hold=d.o>.12&&Math.abs(dn)<3.1&&dtan<1.7,gel=i>0&&!d.locked&&kapiyaGelen(d,dx,dz,now),tg=d.locked?0:(inZ||hold||gel||d.force)?1:0;if(d.led&&d._tg!==tg){d._tg=tg;const c=tg?'#38e07b':'#ff5a36';d.led.color.set(c);d.sL.color.set(c)}d.vel+=(tg-d.o)*11*dt;d.vel*=Math.exp(-6.2*dt);d.o=Math.max(0,Math.min(1,d.o+d.vel*dt));const a=d.o*1.52*d.dir;if(d.L.length===1){d.L[0].rotation.y=a}else{d.L[0].rotation.y=-a;d.L[1].rotation.y=a}const op=d.o>.55;if(op!==d.op){d.op=op;Object.assign(d.col,op?(d.far||FAR):d.r)}}
for(let i=0;i<spinners.length;i++)spinners[i].rotation.y+=dt*.5;
updateVinylLibraryAndTurntable(dt);{const on=turntableState.targetDimFactor<1?1:0;aplikMats.k+=(on-aplikMats.k)*Math.min(1,dt*3);if(aplikMats.b){aplikMats.b.emissiveIntensity=aplikMats.k*4;aplikMats.w.opacity=aplikMats.k*.7}for(let i=0;i<arts.length;i++){const m=arts[i].im.material;if(m.map&&m.emissiveMap!==m.map){m.emissive.set('#ffffff');m.emissiveMap=m.map;m.needsUpdate=true}m.emissiveIntensity=.12+.35*aplikMats.k}}adaptiveRes(now);if(window.__sitTick)window.__sitTick(dt,now);R.render(S,C)}
if(performance.now()-__nt>40)await __nefes(0.890);function stabilize(){const an=Math.min(16,R.capabilities.getMaxAnisotropy()||1),seen=new Set();
 S.traverse(o=>{const ms=o.material;if(!ms)return;(Array.isArray(ms)?ms:[ms]).forEach(m=>{if(!m||seen.has(m))return;seen.add(m);
  ['map','bumpMap','roughnessMap','emissiveMap','normalMap'].forEach(k=>{const t=m[k];if(t&&t.isTexture&&t.anisotropy<an){t.anisotropy=an;t.needsUpdate=true}});
  if(m.isMeshStandardMaterial&&!m.transparent&&m.metalness<.3&&m.roughness<.38)m.roughness=.38;if(m.bumpMap&&m.bumpScale&&!m.userData.__bs){m.userData.__bs=1;m.bumpScale*=.5}})})}
/* ===== v238: #debug göstergesi. Adresin sonunda #debug yoksa hiç kurulmaz ===== */
if(performance.now()-__nt>40)await __nefes(0.893);if(ANAHTAR.has('debug')){const d=document.createElement('pre');d.id='olcer';d.style.cssText='position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(56px + env(safe-area-inset-top,0px));z-index:99999;margin:0;padding:6px 8px;background:rgba(0,0,0,.72);color:#b8f5b0;font:11px/1.45 ui-monospace,Menlo,monospace;pointer-events:none';d.textContent='ölçülüyor…';document.body.appendChild(d);
let n=0,t0=0,enk=0,son=0,is=0,taz=0;const ic=loop;loop=function(ts){const a=performance.now();ic(ts);const b=performance.now(),t=ts||a;is=Math.max(is,b-a);if(son){const f=t-son;enk=Math.max(enk,f);if(f>25)taz++}son=t;if(!t0)t0=t;else n++;if(t-t0>=1000){const i=window.__motor();d.textContent='FPS ort   '+(n*1000/(t-t0)).toFixed(1)+'\nen kötü   '+enk.toFixed(1)+' ms\n25ms üstü '+taz+' kare/sn\nişlemci   '+is.toFixed(1)+' ms\nçizim     '+i.ciz+'\nüçgen     '+(i.uc/1e6).toFixed(2)+' M\npiksel    x'+i.PR;n=0;t0=t;enk=is=taz=0}}}
if(performance.now()-__nt>40)await __nefes(0.895);window.__startLoop=()=>{if(window.__ls)return;window.__ls=1;try{stabilize()}catch(e){}window.__hazir=false;/* ilk kare, sahne kurulumu bittikten sonra başlar */PORT.dongu=true};

/* ===== SOL BÖLME: BAĞIMSIZ LAHİT SERGİSİ ===== */
if(performance.now()-__nt>40)await __nefes(0.898);(function(){
const CX=-5.65,CZ=5,PW=2.64,PD=5.6;                      /* sol boşluk: x -9.15..-2.6, z 0..10 -> platform ~%25 */
const k=Math.SQRT1_2;
const LW=4.87,LD=PW*k;                                 /* lahit: platformun %50'si (uzun eksen z) */
const g=new T.Group();g.position.set(CX,0,CZ);g.scale.setScalar(.8);S.add(g);
function mk(geo,mat,x,y,z,P){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);(P||g).add(m);return m}
/* --- platform --- */
const anth=new T.MeshStandardMaterial({color:'#0b0b0d',roughness:.22,metalness:.25});
const base=new T.MeshStandardMaterial({color:'#050506',roughness:.5});
mk(new T.BoxGeometry(PW-.5,.06,PD-.4),base,0,.03,0);
const PH=.3,PY=.06;
mk(new T.BoxGeometry(PW,PH,PD),anth,0,PY+PH/2,0);
const top=PY+PH;
/* LED şerit */
const ledM=new T.MeshBasicMaterial({color:'#e8c39b'});
const lt=.025;
mk(new T.BoxGeometry(PW+.01,lt,.03),ledM,0,top-.03,PD/2+.003);
mk(new T.BoxGeometry(PW+.01,lt,.03),ledM,0,top-.03,-PD/2-.003);
mk(new T.BoxGeometry(.03,lt,PD+.01),ledM,PW/2+.003,top-.03,0);
mk(new T.BoxGeometry(.03,lt,PD+.01),ledM,-PW/2-.003,top-.03,0);
[1,-1].forEach(q=>{mk(new T.BoxGeometry(PW+.06,.025,.04),ledM,0,PY+.03,q*(PD/2+.01));mk(new T.BoxGeometry(.04,.025,PD+.06),ledM,q*(PW/2+.01),PY+.03,0)});
const ledGlow=new T.PointLight('#ffe9c8',.315,5,2);ledGlow.position.set(CX,.5,CZ);S.add(ledGlow);const ledE=[ledGlow,.315];ledE.b=.315;LS.push(ledE);
/* --- mermer dokusu --- */
function creamTex(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
 x.fillStyle='#e9dfca';x.fillRect(0,0,512,512);
 for(let i=0;i<9000;i++){const v=150+Math.random()*80|0;x.fillStyle='rgba('+v+','+(v-6)+','+(v-20)+','+(.04+Math.random()*.07)+')';x.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*1.6,1+Math.random()*1.6)}
 for(let i=0;i<260;i++){x.fillStyle='rgba(90,78,60,'+(.05+Math.random()*.1)+')';x.beginPath();x.arc(Math.random()*512,Math.random()*512,.5+Math.random()*1.3,0,7);x.fill()}
 for(let i=0;i<40;i++){x.fillStyle='rgba('+(196+Math.random()*26|0)+','+(184+Math.random()*24|0)+','+(160+Math.random()*24|0)+',.12)';x.beginPath();x.arc(Math.random()*512,Math.random()*512,20+Math.random()*70,0,7);x.fill()}
 x.lineCap='round';
 for(let i=0;i<14;i++){x.strokeStyle='rgba(120,100,75,'+(.12+Math.random()*.25)+')';x.lineWidth=.6+Math.random()*1.8;x.beginPath();let px=Math.random()*512,py=Math.random()*512;x.moveTo(px,py);for(let j=0;j<7;j++){px+=(Math.random()-.3)*80;py+=(Math.random()-.5)*80;x.lineTo(px,py)}x.stroke()}
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t}
const cTex=creamTex();
const cream=()=>new T.MeshStandardMaterial({map:cTex,color:'#bbb09c',roughness:.62,metalness:0});
/* --- lahit --- */
const L=new T.Group();L.rotation.y=Math.PI/2;L.scale.setScalar(.74);L.position.y=top*(1-.74);g.add(L);
const BH=1.25,BY=top,SH=.28;
const plain=new T.MeshStandardMaterial({color:'#ada28b',roughness:.66,metalness:0});
const mCr=cream(),faceMats=Array(7).fill(mCr),cornMats=Array(6).fill(mCr);   /* +x,-x,+y,-y,+z,-z */
mk(new T.BoxGeometry(LW+.5,.28,LD+.5),anth,0,top+.14,0,L);          /* alt kaide */
const body=mk(new T.BoxGeometry(LW,BH,LD),mCr,0,BY+SH+BH/2,0,L);
const cy=BY+SH+BH;
mk(new T.BoxGeometry(LW+.3,.12,LD+.3),mCr,0,cy+.06,0,L);            /* korniş */
const sh=new T.Shape();sh.moveTo(-(LD+.3)/2,0);sh.lineTo((LD+.3)/2,0);sh.lineTo(0,.64);sh.closePath();
const pg=new T.ExtrudeGeometry(sh,{depth:LW+.3,bevelEnabled:false});pg.translate(0,0,-(LW+.3)/2);pg.rotateY(Math.PI/2);
const rg=pg.index?pg.toNonIndexed():pg,rp=rg.attributes.position,ru=new Float32Array(rp.count*2);rg.computeBoundingBox();const rb=rg.boundingBox;
for(let i=0;i<rp.count;i+=3){const a=new T.Vector3().fromBufferAttribute(rp,i),b=new T.Vector3().fromBufferAttribute(rp,i+1),c=new T.Vector3().fromBufferAttribute(rp,i+2),n=b.sub(a).cross(c.sub(a)).normalize(),gb=Math.abs(n.x)>.9;
 for(let j=0;j<3;j++){const x=rp.getX(i+j),y=rp.getY(i+j),z=rp.getZ(i+j);ru[(i+j)*2]=gb?(z-rb.min.z)/(rb.max.z-rb.min.z):(x-rb.min.x)/(rb.max.x-rb.min.x);ru[(i+j)*2+1]=gb?y/(rb.max.y-rb.min.y):(z-rb.min.z)/(rb.max.z-rb.min.z)}}
rg.setAttribute('uv',new T.BufferAttribute(ru,2));
mk(rg,faceMats[6],0,cy+.12,0,L);
{const gold=new T.MeshStandardMaterial({color:'#b09c72',roughness:.5,metalness:.65}),y0=BY+SH,y1=cy,hx=LW/2,hz=LD/2,rh=cy+.12,fh=BH-.45;
const inst=(geo,mat,pts)=>{const m=new T.InstancedMesh(geo,mat,pts.length),d=new T.Object3D();pts.forEach((p,i)=>{d.position.set(p[0],p[1],p[2]);d.rotation.set(0,p[3]||0,0);d.updateMatrix();m.setMatrixAt(i,d.matrix)});L.add(m)};
[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(q=>{const x=q[0]*hx,z=q[1]*hz;
 mk(new T.CylinderGeometry(.16,.17,.08,18),plain,x,y0+.04,z,L);
 mk(new T.CylinderGeometry(.11,.125,BH-.17,18),plain,x,y0+BH/2-.005,z,L);
 mk(new T.BoxGeometry(.32,.09,.32),plain,x,y1-.045,z,L);
 mk(new T.TorusGeometry(.115,.016,8,18),gold,x,y1-.12,z,L).rotation.x=Math.PI/2});
mk(new T.BoxGeometry(LW+.1,.1,LD+.1),plain,0,y0+.05,0,L);
[1,-1].forEach(q=>{[y0+.22,y0+.22+fh].forEach(y=>{mk(new T.BoxGeometry(LW-.55,.05,.03),plain,0,y,q*(hz+.014),L);mk(new T.BoxGeometry(.03,.05,LD-.55),plain,q*(hx+.014),y,0,L)});
 [1,-1].forEach(r=>{mk(new T.BoxGeometry(.05,fh,.03),plain,r*(hx-.3),y0+.22+fh/2,q*(hz+.014),L);mk(new T.BoxGeometry(.03,fh,.05),plain,q*(hx+.014),y0+.22+fh/2,r*(hz-.3),L)})});
const dn=[];
for(let x=-hx-.1;x<=hx+.11;x+=.16)[1,-1].forEach(q=>dn.push([x,y1-.035,q*(hz+.09),0]));
for(let z=-hz;z<=hz+.01;z+=.16)[1,-1].forEach(q=>dn.push([q*(hx+.09),y1-.035,z,Math.PI/2]));
inst(new T.BoxGeometry(.08,.07,.08),plain,dn);
const hw=(LD+.3)/2,sa=Math.atan2(.64,hw),sl=Math.hypot(hw,.64);
mk(new T.CylinderGeometry(.06,.06,LW+.4,12),gold,0,rh+.66,0,L).rotation.z=Math.PI/2;
[1,-1].forEach(q=>{const x=q*(hx+.162);
 mk(new T.CylinderGeometry(.2,.2,.03,24),gold,x,rh+.24,0,L).rotation.z=Math.PI/2;
 mk(new T.TorusGeometry(.26,.02,8,24),plain,x,rh+.24,0,L).rotation.y=Math.PI/2;
 mk(new T.CylinderGeometry(.17,.17,.04,20),gold,q*(hx+.2),rh+.8,0,L).rotation.z=Math.PI/2;
 [1,-1].forEach(r=>mk(new T.ConeGeometry(.09,.24,4),plain,q*(hx+.1),rh+.1,r*hw*.95,L))})}

/* --- kabartma motifleri: çatı materyalini paylaşır; görsel kabartmaların üstünden kesintisiz akar --- */
{const rm=faceMats[6],ry=cy+.12,XG=(LW+.3)/2,hw=(LD+.3)/2,H=.64,sa=Math.atan2(H,hw),dm=new T.Object3D();
const rel=(g,x,y,z,rx,ryy,rz,m)=>{dm.position.set(x,y,z);dm.rotation.set(rx||0,ryy||0,rz||0);dm.updateMatrix();g.applyMatrix4(dm.matrix);
 const p=g.attributes.position,u=new Float32Array(p.count*2);
 for(let i=0;i<p.count;i++){if(m=='g'){u[2*i]=(p.getZ(i)+hw)/(2*hw);u[2*i+1]=p.getY(i)/H}else{u[2*i]=(p.getX(i)+XG)/(2*XG);u[2*i+1]=(p.getZ(i)+hw)/(2*hw)}}
 g.setAttribute('uv',new T.BufferAttribute(u,2));mk(g,rm,0,ry,0,L)};
const tri=(w,h,d)=>{const t=new T.Shape();t.moveTo(-w/2,0);t.lineTo(w/2,0);t.lineTo(0,h);t.closePath();const g=new T.ExtrudeGeometry(t,{depth:d,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:2});g.translate(0,0,-d/2);return g};
/* alın (üçgen) yüzleri */
[1,-1].forEach(s=>{const rz=-s*Math.PI/2,fx=s*XG;
 for(let j=0;j<7;j++){const z=(.42+.1*j)*(j%2?1:1),yy=.05;[1,-1].forEach(q=>{
  if(j%2==0)rel(new T.SphereGeometry(.036,14,10),fx,yy,q*z,0,0,0,'g');
  else rel(new T.ConeGeometry(.045,.06,3),fx+s*.025,yy,q*z,0,0,rz,'g')})}
 for(let i=0;i<9;i++){const t=.06+.075*i;[1,-1].forEach(q=>rel(new T.ConeGeometry(.032,.05,3),fx+s*.02,H*t-.047,q*(hw*(1-t)-.028),0,0,rz,'g'))}
 [1,-1].forEach(q=>{const z=q*.62,y=.14;
  rel(new T.CylinderGeometry(.07,.07,.04,24),fx+s*.01,y,z,0,0,rz,'g');
  rel(new T.CylinderGeometry(.035,.035,.06,20),fx+s*.02,y,z,0,0,rz,'g');
  for(let k=0;k<6;k++){const a=k*Math.PI/3;rel(new T.ConeGeometry(.03,.05,3),fx+s*.018,y+Math.sin(a)*.105,z+Math.cos(a)*.105,0,0,rz,'g')}})});
/* saçak: üçgen alınlıklar + inci dizisi */
for(let x=-XG+.2;x<XG-.15;x+=.26)[1,-1].forEach(q=>{
 rel(tri(.12,.15,.035),x,0,q*(hw-.03),0,0,0,'t');
 rel(new T.SphereGeometry(.04,14,10),x+.13,.04,q*(hw-.03),0,0,0,'t');
 rel(new T.CylinderGeometry(.055,.055,.03,24),x+.18-.05+.05,.32+.02*Math.cos(sa),q*(hw/2+.02*Math.sin(sa)),q*sa,0,0,'t');
 rel(new T.CylinderGeometry(.03,.03,.05,20),x+.13,.32+.03*Math.cos(sa),q*(hw/2+.03*Math.sin(sa)),q*sa,0,0,'t')});
/* sırt: üçgen tepelik */
for(let x=-XG+.2;x<XG-.15;x+=.26)rel(tri(.14,.13,.03),x,.7,0,0,0,0,'t');
}
/* --- gövde kabartmaları: yüz malzemesini paylaşır, görsel üzerlerinden akar --- */
{const y0=BY+SH,hx=LW/2,hz=LD/2,yc=y0+.62,dm=new T.Object3D(),blk=new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.5,depthWrite:false});
const F=(g,x,y,z,rx,ry,rz,k)=>{dm.position.set(x,y,z);dm.rotation.set(rx||0,ry||0,rz||0);dm.updateMatrix();g.applyMatrix4(dm.matrix);
 const p=g.attributes.position,u=new Float32Array(p.count*2);
 for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);u[2*i]=k=='front'?(X+hx)/LW:k=='back'?1-(X+hx)/LW:k=='right'?(hz-Z)/LD:(Z+hz)/LD;u[2*i+1]=(Y-y0)/BH}
 g.setAttribute('uv',new T.BufferAttribute(u,2));mk(g,faceMats[{front:4,back:5,right:0,left:1}[k]],0,0,0,L)};
const dia=(w,h)=>{const d=new T.Shape();d.moveTo(0,-h);d.lineTo(w,0);d.lineTo(0,h);d.lineTo(-w,0);d.closePath();const g=new T.ExtrudeGeometry(d,{depth:.04,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2});g.translate(0,0,-.02);return g};
[[1,'front'],[-1,'back']].forEach(([q,k])=>{const zf=q*(hz+.02),rx=q*Math.PI/2;
 F(new T.TorusGeometry(.24,.035,10,32),0,yc,zf,0,0,0,k);F(new T.CylinderGeometry(.13,.13,.06,28),0,yc,zf,rx,0,0,k);
 for(let a=0;a<12;a++){const t=a*Math.PI/6;F(new T.ConeGeometry(.035,.07,3),Math.cos(t)*.31,yc+Math.sin(t)*.31,zf+q*.01,rx,0,0,k)}
 [1,-1].forEach(s=>{F(dia(.19,.27),s*1.0,yc,zf+q*.012,0,0,0,k);F(new T.SphereGeometry(.05,14,10),s*1.0,yc,zf+q*.03,0,0,0,k);
  const cx=s*1.7;const c=mk(new T.CircleGeometry(.14,28),blk,cx,yc,q*(hz+.016),L);c.rotation.y=q>0?0:Math.PI;F(new T.TorusGeometry(.14,.03,10,28),cx,yc,zf,0,0,0,k)});
 for(let x=-1.9;x<=1.95;x+=.3)if(Math.abs(x)>.45)[1,-1].forEach(v=>F(new T.ConeGeometry(.04,.06,3),x,yc+v*.36,zf,rx,0,0,k))});
[[1,'right'],[-1,'left']].forEach(([s,k])=>{const xf=s*(hx+.02),rz=-s*Math.PI/2;
 F(new T.TorusGeometry(.26,.035,10,32),xf,yc,0,0,Math.PI/2,0,k);F(new T.CylinderGeometry(.14,.14,.06,28),xf,yc,0,0,0,rz,k);
 for(let a=0;a<12;a++){const t=a*Math.PI/6;F(new T.ConeGeometry(.035,.07,3),xf+s*.01,yc+Math.sin(t)*.34,Math.cos(t)*.34,0,0,rz,k)}
 [1,-1].forEach(v=>F(dia(.1,.2),xf+s*.012,yc,v*.45,0,Math.PI/2,0,k))});
/* ek motifler: mevcut kabartmaların aralarındaki boşluklara oturur, hiçbiri üst üste binmez */
[[1,'front'],[-1,'back']].forEach(([q,k])=>{const zf=q*(hz+.02),rx=q*Math.PI/2;
 [1,-1].forEach(s=>{const x0=s*.6;
  F(new T.TorusGeometry(.1,.016,8,24),x0,yc,zf,0,0,0,k);F(new T.SphereGeometry(.04,12,10),x0,yc,zf+q*.012,0,0,0,k);
  for(let a=0;a<8;a++){const t=a*Math.PI/4;F(new T.ConeGeometry(.022,.045,3),x0+Math.cos(t)*.13,yc+Math.sin(t)*.13,zf+q*.005,rx,0,0,k)}
  for(let j=-2;j<=2;j++)F(new T.SphereGeometry(.024,10,8),s*1.36,yc+j*.095,zf+q*.004,0,0,0,k);
  F(dia(.06,.16),s*1.99,yc,zf+q*.012,0,0,0,k)})});
[[1,'right'],[-1,'left']].forEach(([s,k])=>{const xf=s*(hx+.02);
 [1,-1].forEach(v=>{for(let j=-2;j<=2;j++)F(new T.SphereGeometry(.024,10,8),xf+s*.004,yc+j*.095,v*.7,0,0,0,k)})});
}
/* akroter */
[[-1],[1]].forEach(s=>{mk(new T.BoxGeometry(.28,.3,.28),plain,s[0]*(LW+.3)/2*.92,cy+.12+.05,0,L)});
/* --- görkem: kademeli kaide, altın şeritler, madalyon çerçeveleri, palmetli akroterler --- */
{const au=new T.MeshStandardMaterial({color:'#bca878',roughness:.46,metalness:.7,emissive:'#2a2110',emissiveIntensity:.1});
const hx=LW/2,hz=LD/2,y0=BY+SH,yc=y0+.62,ch=(LD+.3)/2;
mk(new T.BoxGeometry(LW+.95,.1,LD+.95),anth,0,top+.05,0,L);
mk(new T.BoxGeometry(LW+.97,.018,LD+.97),au,0,top+.109,0,L);
mk(new T.BoxGeometry(LW+.57,.018,LD+.57),au,0,top+.289,0,L);
[1,-1].forEach(a=>[1,-1].forEach(b=>{const x=a*((LW+.95)/2-.07),z=b*((LD+.95)/2-.07);
 mk(new T.CylinderGeometry(.05,.06,.14,14),au,x,top+.17,z,L);mk(new T.SphereGeometry(.062,14,10),au,x,top+.26,z,L)}));
[1,-1].forEach(q=>{
 mk(new T.BoxGeometry(LW+.04,.03,.04),au,0,y0+.15,q*(hz+.02),L);mk(new T.BoxGeometry(.04,.03,LD+.04),au,q*(hx+.02),y0+.15,0,L);
 mk(new T.BoxGeometry(LW+.32,.02,.02),au,0,cy+.075,q*(ch+.01),L);mk(new T.BoxGeometry(.02,.02,LD+.32),au,q*(hx+.16),cy+.075,0,L);
 mk(new T.TorusGeometry(.29,.018,10,36),au,0,yc,q*(hz+.04),L);
 mk(new T.TorusGeometry(.32,.018,10,36),au,q*(hx+.04),yc,0,L).rotation.y=Math.PI/2});
[1,-1].forEach(s=>{const x=s*(LW+.3)/2*.92,y=cy+.12+.2;
 for(let i=0;i<5;i++){const m=mk(new T.ConeGeometry(.03,.2,6),au,x+(i-2)*.035,y+.08,0,L);m.rotation.z=-(i-2)*.34}
 mk(new T.SphereGeometry(.045,12,10),au,x,y+.03,0,L)});
}
/* ===== v225: lahit zenginleştirme: gönyeli silmeler, yumurta-ok ve boncuk dizileri, meander bandı, yivli sütunlar, volütlü başlıklar, çelenkler, girlandlar, palmetler ===== */
{const hx=LW/2,hz=LD/2,y0=BY+SH,yc=y0+.62,au=new T.MeshStandardMaterial({color:'#c2a25c',roughness:.4,metalness:.55,emissive:'#3a2a10',emissiveIntensity:.22}),IN={},D3=new T.Object3D();
const put=(k,g,m,x,y,z,sx,sy,sz,rx,ry,rz,par)=>{const o=IN[k]||(IN[k]={g,m,l:[]});D3.position.set(x,y,z);D3.rotation.set(rx||0,ry||0,rz||0);D3.scale.set(sx,sy,sz);D3.updateMatrix();const q=D3.matrix.clone();if(par)q.premultiply(par);o.l.push(q)};
const SPH=new T.SphereGeometry(1,12,8),BOX=new T.BoxGeometry(1,1,1),CYL=new T.CylinderGeometry(1,1,1,10),VOL=(()=>{const P=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI*4.2,r=1-.8*i/40;P.push(new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,i/40*.25))}return new T.TubeGeometry(new T.CatmullRomCurve3(P),60,.17,6,false)})();
/* gönyeli silme: kesit dikdörtgen hattı dolaşır, köşelerde boşluk kalmaz */
const silme=(pr,w,d,y,m)=>{const c=[[1,1],[-1,1],[-1,-1],[1,-1]],pos=[],ix=[],n=pr.length;for(let i=0;i<=4;i++){const[a,b]=c[i%4];pr.forEach(([o,h])=>pos.push(a*(w/2+o),y+h,b*(d/2+o)))}for(let i=0;i<4;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+n;ix.push(a,a+1,b,b,a+1,b+1)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));g.setIndex(ix);g=g.toNonIndexed();g.computeVertexNormals();const mm=m.userData.ds||(m.userData.ds=m.clone());mm.side=T.DoubleSide;mk(g,mm,0,0,0,L)};
const og=(o0,o1,h0,h1,n)=>[...Array(n+1).keys()].map(i=>{const t=i/n;return[o0+(o1-o0)*(.5-.5*Math.cos(Math.PI*t)),h0+(h1-h0)*t]});
/* kaide ile gövde, gövde ile korniş, basamaklar: yumuşak geçiş silmeleri */
silme([[.235,-.005],[.235,.035],...og(.215,.06,.04,.13,10),[.06,.15],[.02,.16]],LW,LD,y0-.0,plain);
silme([[.0,-.2],[.03,-.19],[.03,-.165],...og(.035,.135,-.16,-.04,10),[.15,-.035],[.15,-.0]],LW,LD,cy,plain);
silme([[.475,.1],[.475,.12],...og(.45,.28,.125,.19,8),[.255,.19]],LW,LD,top,anth);
/* gövde boyunca diziler */
const boy=(y,off,adim,f)=>{[[0,1],[0,-1],[1,0],[-1,0]].forEach(([nx,nz])=>{const len=(nz?LW:LD)+2*off-.1,n=Math.max(2,Math.round(len/adim));for(let i=0;i<n;i++){const u=(i+.5-n/2)*len/n;f(nz?u:nx*(hx+off),y,nz?nz*(hz+off):u,nz?(nz>0?0:Math.PI):nx*Math.PI/2,i)}})};
boy(y0+.085,.155,.105,(x,y,z,r)=>{put('eg',SPH,plain,x,y,z,.034,.042,.026,0,r);});
boy(y0+.02,.238,.06,(x,y,z,r)=>put('bd',SPH,au,x,y,z,.013,.013,.013));
boy(cy-.19,.036,.05,(x,y,z,r)=>put('bd',SPH,au,x,y,z,.011,.011,.011));
boy(cy-.1,.098,.13,(x,y,z,r)=>{put('eg',SPH,plain,x,y,z,.036,.05,.028,0,r)});
/* kara kaide üstünde altın meander (Yunan anahtarı) */
boy(top+.2,.256,.2,(x,y,z,r)=>{D3.position.set(x,y,z);D3.rotation.set(0,r,0);D3.scale.set(1,1,1);D3.updateMatrix();const M=D3.matrix.clone();[[0,.052,.19,.009],[-.085,.01,.009,.085],[-.02,-.03,.13,.009],[.045,-.005,.009,.05],[.012,.02,.066,.009]].forEach(([a,b,w,h])=>put('me',BOX,au,a,b,0,w,h,.008,0,0,0,M))});
/* köşe sütunları: yiv, bilezik, volütlü başlık */
[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>{const x=a*hx,z=b*hz,h=BH-.42;for(let i=0;i<16;i++){const t=i*Math.PI/8;put('fl',CYL,plain,x+Math.cos(t)*.116,y0+.2+h/2,z+Math.sin(t)*.116,.0125,h,.0125)}
 [.17,.2].forEach((q,i)=>mk(new T.TorusGeometry(.135-i*.01,.018,8,24),i?au:plain,x,y0+q,z,L).rotation.x=Math.PI/2);
 for(let k=0;k<4;k++){const t=k*Math.PI/2;[1,-1].forEach(s=>{const cx=x+Math.sin(t)*.165+Math.cos(t)*s*.1,cz=z+Math.cos(t)*.165-Math.sin(t)*s*.1;put('vo',VOL,plain,cx,cy-.15,cz,s*.052,.052,.05,0,t,0);put('bd',SPH,au,cx+Math.sin(t)*.016,cy-.15,cz+Math.cos(t)*.016,.013,.013,.013)})}
 mk(new T.CylinderGeometry(.15,.12,.1,24),plain,x,cy-.255,z,L)});
/* v226: bitkisel motif yok; yalnız mimari kabartma: iç içe halkalar, göbekler, yiv panoları */
const yuz=(nx,nz,f)=>{D3.position.set(nx*(hx+.02),0,nz*(hz+.02));D3.rotation.set(0,nz?(nz>0?0:Math.PI):nx*Math.PI/2,0);D3.scale.set(1,1,1);D3.updateMatrix();f(D3.matrix.clone())},TOR=new T.TorusGeometry(1,.13,10,40),hal=(M,x,y,R,m)=>put(m===au?'ta':'tp',TOR,m||plain,x,y,.012,R,R,.16,0,0,0,M),gob=(M,x,y,R)=>{hal(M,x,y,R);hal(M,x,y,R*.62,au);put('eg',SPH,plain,x,y,.012,R*.42,R*.42,.035,0,0,0,M);put('bd',SPH,au,x,y,.045,R*.13,R*.13,.012,0,0,0,M)};
[1,-1].forEach(q=>yuz(0,q,M=>{hal(M,0,yc,.37);[1,-1].forEach(s=>{gob(M,s*1.7,yc,.115);hal(M,s*1.7,yc,.185);});gob(M,0,yc,.115)}));
[1,-1].forEach(q=>yuz(q,0,M=>{gob(M,0,yc,.125)}));
/* alınlık ve sırt uçları: kademeli kalkan */
[1,-1].forEach(q=>{const O=x=>new T.Matrix4().makeTranslation(q*x,0,0).multiply(new T.Matrix4().makeRotationY(q*Math.PI/2));gob(O(hx+.172),0,cy+.36,.15);gob(O(hx+.222),0,cy+.92,.12);
 /* köşe akroterleri: boynuz biçimli, lahitlere özgü */const sp=new T.Shape();sp.moveTo(0,0);sp.lineTo(.3,0);sp.quadraticCurveTo(.1,.05,.035,.27);sp.quadraticCurveTo(.01,.3,0,.27);sp.closePath();const g0=new T.ExtrudeGeometry(sp,{depth:.2,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:14});g0.translate(0,0,-.1);
 [1,-1].forEach(b=>{const o=mk(g0,plain,q*(hx+.05),cy+.11,b*((LD+.3)/2+.015),L);o.rotation.y=b>0?Math.PI/2:-Math.PI/2})});
/* çatı birleşimleri yumuşadı: yuvarlak kaburgalar, mahya ve saçak silmeleri, alınlık kenarı */
{const rh=cy+.12,hw=(LD+.3)/2,sa=Math.atan2(.64,hw),sl=Math.hypot(hw,.64),ny=Math.cos(sa),nz=Math.sin(sa),XG=(LW+.3)/2;
 for(let x=-hx-.1;x<=hx+.11;x+=.26)[1,-1].forEach(q=>{put('kb',CYL,plain,x,rh+.32+ny*.022,q*(hw/2+nz*.022),.043,sl,.036,q*(Math.PI/2+sa));put('eg',SPH,plain,x,rh+.6,q*.05,.055,.05,.07);put('eg',SPH,plain,x,rh+.035,q*(hw-.02),.052,.045,.06)});
 const cy_=(r,len,x,y,z,sy)=>{const o=mk(new T.CylinderGeometry(r,r,len,20),plain,x,y,z,L);o.rotation.z=Math.PI/2;o.scale.x=sy||1};cy_(.1,LW+.34,0,rh+.605,0,.8);[1,-1].forEach(q=>cy_(.038,LW+.32,0,rh+.008,q*(hw-.004)));
 [1,-1].forEach(a=>{[1,-1].forEach(q=>put('kb',CYL,plain,a*(XG-.005),rh+.32+ny*.012,q*(hw/2+nz*.012),.042,sl+.03,.042,q*(Math.PI/2+sa)));put('eg',SPH,plain,a*(XG-.005),rh+.635,0,.06,.055,.06)})}
Object.values(IN).forEach(o=>{const i=new T.InstancedMesh(o.g,o.m,o.l.length);o.l.forEach((m,k)=>i.setMatrixAt(k,m));i.frustumCulled=false;L.add(i)})}
/* --- görsel yükleme --- */

/* görsel yüklenince beyaz kalan tüm parçalar (kabartmalar, sütunlar, çerçeveler, çatı) görselin taşını alır */
PORT.lahit=()=>getLP();function getLP(){const d0={t:'LAHİT',g:'SERGİ ESERİ',n:'Alınlıklı çatısı, kabartma motifleri ve yazıtlarıyla bir hatıranın taşa işlenmiş hâli. Camın ardında, loş ışıkta sonsuzluğa uzanan hikâyeyi anlatır.',img:'',s:'perde',c:'#c9a24a'};try{if(typeof D==='object'&&D){if(!D.lp)D.lp={};for(const k in d0)if(D.lp[k]===undefined)D.lp[k]=d0[k];return D.lp}}catch(e){}return d0}
/* --- bariyer: pirinç dikme + bordo kadife halat --- */
const brass=new T.MeshStandardMaterial({color:'#c9a24a',roughness:.28,metalness:.95});
const velvet=new T.MeshStandardMaterial({color:'#5c0f1e',roughness:.85,metalness:0});
const off=1.7,bx=(PW-.2)/2+((PW/2+off)*.75-(PW-.2)/2)*1.21,bz=(PD-.3)/2+((PD/2+off)*.75-(PD-.3)/2)*1.21,PHt=1.0;
const corners=[[-bx,-bz],[bx,-bz],[bx,bz],[-bx,bz]];
const posts=[];
for(let c=0;c<4;c++){const a=corners[c],b=corners[(c+1)%4],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(len/2.2))+1;
 for(let i=0;i<n;i++)posts.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n])}
{const g1=new T.CylinderGeometry(.16,.18,.04,24),g2=new T.CylinderGeometry(.035,.045,PHt,16),g3=new T.SphereGeometry(.07,16,12),g4=new T.TorusGeometry(.05,.012,8,16);/* dikmeler geometriyi paylaşır */
posts.forEach(p=>{
 mk(g1,brass,p[0],.02,p[1]);
 mk(g2,brass,p[0],PHt/2,p[1]);
 mk(g3,brass,p[0],PHt+.05,p[1]);
 mk(g4,brass,p[0],PHt*.55,p[1]).rotation.x=Math.PI/2})}
for(let i=0;i<posts.length;i++){const a=posts[i],b=posts[(i+1)%posts.length],y=PHt*.88;
 const A=new T.Vector3(a[0],y,a[1]),B=new T.Vector3(b[0],y,b[1]),M=A.clone().add(B).multiplyScalar(.5);M.y-=.16;
 const q1=A.clone().lerp(M,.5);q1.y-=.05;const q2=M.clone().lerp(B,.5);q2.y-=.05;
 const cu=new T.CatmullRomCurve3([A,q1,M,q2,B]);
 mk(new T.TubeGeometry(cu,24,.03,10,false),velvet,0,0,0)}
W.push({x1:CX-bx*.8-.1,x2:CX+bx*.8+.1,z1:CZ-bz*.8-.1,z2:CZ+bz*.8+.1});

{/* cam vitrin */
const GW=PW-.2,GD=PD-.3,GH=2.15,gy=top+GH/2,hw2=GW/2,hd2=GD/2;
/* cam: koyu tonlu, içi loş */
const gm=new T.MeshBasicMaterial({color:'#a9d3de',transparent:true,opacity:.07,side:T.DoubleSide,depthWrite:false});
mk(new T.BoxGeometry(GW,GH,GD),gm,0,gy+.012,0).renderOrder=5; /* cam kutunun alt yüzü platform üstüyle çakışıp titreşiyordu: 1,2 cm yukarı alındı */

const fm=new T.MeshStandardMaterial({color:'#15110e',roughness:.35,metalness:.7});
[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(c=>mk(new T.BoxGeometry(.05,GH,.05),fm,c[0]*hw2,gy,c[1]*hd2));
[top+.025,top+GH-.025].forEach(y=>{[1,-1].forEach(q=>{mk(new T.BoxGeometry(GW,.05,.05),fm,0,y,q*hd2);mk(new T.BoxGeometry(.05,.05,GD),fm,q*hw2,y,0)})});

/* ---- yeni aplikler: camdan bağımsız, ayaklı pirinç; her başın açısı ve hedefi ayrı ayarlı ---- */
const mine=[ledE];
const lensM=new T.MeshBasicMaterial({color:'#ffe2b0'});
const SP=[
 {x:bx-.984,z:-2.02,h:1.95,a:[.25,1.28,-1.15]},
 {x:bx-.984,z:2.02,h:1.8,a:[.3,1.05,1.0]},
 {x:-(bx-.984),z:-2.02,h:1.85,a:[-.25,1.12,-1.05]},
 {x:-(bx-.984),z:2.02,h:1.98,a:[-.3,1.35,1.2]}];
const heads=[];
SP.forEach(s=>{const d=s.x>0?-1:1,ty2=s.h+.05;
 mk(new T.CylinderGeometry(.16,.19,.035,28),brass,s.x,.018,s.z);
 mk(new T.CylinderGeometry(.07,.09,.05,20),brass,s.x,.06,s.z);
 mk(new T.CylinderGeometry(.016,.022,s.h,12),brass,s.x,s.h/2+.05,s.z);
 mk(new T.SphereGeometry(.035,12,10),brass,s.x,ty2,s.z);
 mk(new T.CylinderGeometry(.012,.012,.3,10),brass,s.x+d*.15,ty2,s.z).rotation.z=Math.PI/2;
 const hx=s.x+d*.3;mk(new T.SphereGeometry(.03,10,8),brass,hx,ty2,s.z);
 const head=new T.Group();head.position.set(hx,ty2-.02,s.z);g.add(head);
 const bg=new T.CylinderGeometry(.075,.05,.2,20);bg.rotateX(Math.PI/2);
 const b=new T.Mesh(bg,fm);b.position.z=.08;head.add(b);
 const rim=new T.Mesh(new T.TorusGeometry(.076,.008,8,20),brass);rim.position.z=.18;head.add(rim);
 const lens=new T.Mesh(new T.CircleGeometry(.066,20),lensM);lens.position.z=.182;head.add(lens);
 const cap=new T.Mesh(new T.SphereGeometry(.05,12,10),brass);cap.position.z=-.02;head.add(cap);
 const sp=new T.SpotLight('#ffc78e',.38,5.5,.46,.85,2);sp.position.set(0,0,.19);head.add(sp);
 const tgt=new T.Object3D();tgt.position.set(s.a[0],s.a[1],s.a[2]);g.add(tgt);sp.target=tgt;
 const e=[sp,.38];e.b=.38;LS.push(e);mine.push(e);heads.push([head,s.a])});
g.updateMatrixWorld(true);
heads.forEach(h=>h[0].lookAt(g.localToWorld(new T.Vector3(h[1][0],h[1][1],h[1][2]))));

/* ---- bilgi levhası: ip bariyerinin dışında ---- */
const sx=bx+1.106;
const pc=document.createElement('canvas');pc.width=512;pc.height=360;const pcx=pc.getContext('2d');
function wrap(x,text,maxW,maxL){const w=String(text).split(/\s+/),ln=[];let cur='';for(let i=0;i<w.length;i++){const t=cur?cur+' '+w[i]:w[i];if(x.measureText(t).width>maxW&&cur){ln.push(cur);cur=w[i]}else cur=t}if(cur)ln.push(cur);if(ln.length>maxL){ln.length=maxL;ln[maxL-1]=ln[maxL-1].replace(/\s*\S*$/,'')+'…'}return ln}
const pt=new T.CanvasTexture(pc);pt.encoding=T.sRGBEncoding;pt.anisotropy=4;
function drawPlaque(){const lp=getLP(),x=pcx;x.fillStyle='#1c1511';x.fillRect(0,0,512,360);x.strokeStyle=lp.c;x.lineWidth=3;x.strokeRect(14,14,484,332);x.lineWidth=1;x.strokeRect(22,22,468,316);
 x.textAlign='center';x.fillStyle='#e9d9b8';x.font='600 42px "Cormorant Garamond",Georgia,serif';x.fillText(String(lp.t||'').toLocaleUpperCase('tr').slice(0,22),256,82);
 x.font='22px Jost,sans-serif';wrap(x,lp.n||'',430,5).forEach((t,i)=>x.fillText(t,256,136+i*34));
 x.fillStyle=lp.c;x.font='600 17px Jost,sans-serif';x.fillText('✦  DOKUN · İNCELE  ✦',256,330);pt.needsUpdate=true}
drawPlaque();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawPlaque);
mk(new T.CylinderGeometry(.2,.22,.04,28),brass,sx,.02,0);mk(new T.CylinderGeometry(.03,.03,1.25,14),brass,sx,.65,0);
const pm=[new T.MeshStandardMaterial({map:pt,roughness:.5}),fm,fm,fm,fm,fm],pl=mk(new T.BoxGeometry(.05,.55,.78),pm,sx,1.32,0);pl.rotation.z=.45;
const hc=document.createElement('canvas');hc.width=296;hc.height=205;{const x=hc.getContext('2d');x.strokeStyle='#ffe6b0';x.lineWidth=5;x.shadowColor='#ffd27a';x.shadowBlur=14;x.strokeRect(10,10,276,185)}
const hintM=new T.MeshBasicMaterial({map:new T.CanvasTexture(hc),transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false});
const hint=new T.Mesh(new T.PlaneGeometry(.74,.51),hintM);hint.rotation.y=Math.PI/2;hint.position.x=.028;hint.renderOrder=7;pl.add(hint);
const hitB=new T.Mesh(new T.BoxGeometry(.3,.75,1.05),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));hitB.userData.k='levha';pl.add(hitB);

/* ---- levha ekranı ---- */
const css=document.createElement('style');css.textContent=`
.lhx{position:fixed;inset:0;z-index:45;display:flex;align-items:center;justify-content:center;padding:3vh 3vw;background:radial-gradient(ellipse at center,rgba(12,9,7,.35),rgba(6,4,3,.74));opacity:0;visibility:hidden;pointer-events:none;transition:opacity .35s ease,visibility 0s linear .35s;--ac:#c9a24a}
.lhx.on{opacity:1;visibility:visible;pointer-events:auto;transition:opacity .5s ease}
.lhx-card{position:relative;display:flex;width:min(980px,100%);max-height:92vh;background:linear-gradient(160deg,#241811f2,#150f0bf7);border:1px solid rgba(233,217,184,.22);box-shadow:0 30px 80px #000a;overflow:hidden;color:#f1e7d3}
.lhx-card:before{content:'';position:absolute;inset:8px;border:1px solid var(--ac);opacity:.35;pointer-events:none;z-index:1}
.lhx-img{flex:1.15;position:relative;overflow:hidden;min-height:0;background:#0b0806}
.lhx-img img{width:100%;height:100%;object-fit:cover;display:block;transform-origin:50% 60%}
.lhx-img:after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(255,236,200,.28) 50%,transparent 60%);transform:translateX(-120%);pointer-events:none}
.lhx-txt{flex:1;padding:clamp(20px,3.2vw,42px);overflow-y:auto;display:flex;flex-direction:column;justify-content:center;gap:12px;touch-action:pan-y}
.lhx-tag{font-size:12px;letter-spacing:.35em;color:var(--ac)}
.lhx-txt h2{margin:0;font-size:clamp(30px,5vw,52px);font-weight:600;letter-spacing:.06em;line-height:1.05}
.lhx-line{height:2px;width:84px;background:var(--ac)}
.lhx-txt p{margin:0;line-height:1.65;font-size:clamp(15px,1.9vw,18px);color:#e9d9bddd;white-space:pre-line}
.lhx-x{position:absolute;top:12px;right:12px;width:44px;height:44px;border-radius:50%;background:#1b130fcc;border:1px solid #e9d9b880;color:#f1e7d3;font-size:28px;line-height:1;z-index:3;cursor:pointer;touch-action:manipulation}
@media (max-width:760px),(orientation:portrait){.lhx-card{flex-direction:column}.lhx-img{flex:0 0 42%}}
.lhx.on .lhx-card{animation:lhxCard .5s cubic-bezier(.45,0,.55,1) both}
.lhx.on .lhx-img img{animation:lhxKB 20s ease-in-out .8s infinite alternate}
.lhx.on .lhx-img:after{animation:lhxShine 1.6s 1s ease-out both}
.lhx.on .lhx-txt>*{animation:lhxUp .45s cubic-bezier(.45,0,.55,1) both}
.lhx.on .lhx-txt>:nth-child(1){animation-delay:.05s}.lhx.on .lhx-txt>:nth-child(2){animation-delay:.08s}
.lhx.on .lhx-txt>:nth-child(3){animation-delay:.11s;animation-name:lhxLine}.lhx.on .lhx-txt>:nth-child(4){animation-delay:.14s}
.lhx.on[data-anim=perde] .lhx-img{animation:lhxClip .6s cubic-bezier(.45,0,.55,1) both}
.lhx.on[data-anim=yumusak] .lhx-img{animation:lhxFade .6s ease-in-out both}
.lhx.on[data-anim=kayan] .lhx-img{animation:lhxSlide .6s cubic-bezier(.45,0,.55,1) both}
.lhx.on[data-anim=kayan] .lhx-txt>:not(:nth-child(3)){animation-name:lhxRight}
@keyframes lhxCard{from{transform:translateY(24px) scale(.96)}to{transform:none}}
@keyframes lhxKB{from{transform:scale(1.02)}to{transform:scale(1.12)}}
@keyframes lhxShine{to{transform:translateX(120%)}}
@keyframes lhxUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes lhxRight{from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:none}}
@keyframes lhxLine{from{width:0}to{width:84px}}
@keyframes lhxClip{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
@keyframes lhxFade{from{opacity:0;transform:scale(1.15)}to{opacity:1;transform:none}}
@keyframes lhxSlide{from{opacity:0;transform:translateX(-8%)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.lhx *{animation:none!important}}
#panel select{width:100%;box-sizing:border-box;background:#241811;border:1px solid #efece633;color:var(--cream);padding:6px;margin:3px 0 8px;font:inherit}`;
document.head.appendChild(css);
const ov=document.createElement('div');ov.className='lhx';ov.setAttribute('aria-hidden','true');
ov.innerHTML='<div class="lhx-card"><button class="lhx-x" type="button" aria-label="Kapat">×</button><div class="lhx-img"><img alt=""></div><div class="lhx-txt"><div class="lhx-tag"></div><h2 class="serif"></h2><div class="lhx-line"></div><p></p></div></div>';
document.body.appendChild(ov);
const imgEl=ov.querySelector('img'),tagEl=ov.querySelector('.lhx-tag'),hEl=ov.querySelector('h2'),pEl=ov.querySelector('p');
let open=false,kL=1,kM=1,last=performance.now(),sv=null;
function fill(){const lp=getLP();ov.style.setProperty('--ac',lp.c);ov.dataset.anim=lp.s;tagEl.textContent='✦ '+lp.g+' ✦';hEl.textContent=lp.t;pEl.textContent=lp.n;
 let src=lp.img;if(!src){try{const im=faceMats[4].map&&faceMats[4].map.image;src=im&&im.toDataURL?im.toDataURL('image/jpeg',.9):''}catch(e){src=''}}
 if(imgEl.getAttribute('src')!==src)imgEl.src=src}
function openLP(){if(open||st.open||st.mode!=='play')return;open=true;st.open=true;fill();ov.setAttribute('aria-hidden','false');ov.classList.add('on')}
function closeLP(){if(!open)return;open=false;st.open=false;ov.classList.remove('on');ov.setAttribute('aria-hidden','true')}
ov.querySelector('.lhx-x').onclick=closeLP;ov.addEventListener('pointerdown',e=>{if(e.target===ov)closeLP()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeLP()});
window.__lhxRefresh=()=>{drawPlaque();if(open)fill()};

/* levhaya dokunma */
const ray2=new T.Raycaster(),nd=new T.Vector2();let pd=null,hv=0;
const hitTest=(x,y)=>{nd.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray2.setFromCamera(nd,C);const h=ray2.intersectObject(hitB,false)[0];return h&&h.distance<8};
R.domElement.addEventListener('pointerdown',e=>{pd={x:e.clientX,y:e.clientY}},{passive:true});
R.domElement.addEventListener('pointerup',e=>{if(!pd)return;const mv=Math.abs(e.clientX-pd.x)+Math.abs(e.clientY-pd.y);pd=null;if(mv>8||open||st.open||st.mode!=='play')return;if(hitTest(e.clientX,e.clientY))openLP()});
R.domElement.addEventListener('pointermove',e=>{if(e.buttons||open||st.mode!=='play')return;const n=performance.now();if(n-hv<80)return;hv=n;R.domElement.style.cursor=hitTest(e.clientX,e.clientY)?'pointer':''},{passive:true});

/* ortam kontrolcüsü: levha açılınca lahit ışıkları söner, ortam %40 kısılır; kapanınca yumuşakça eski haline döner */
const ledCol=new T.Color('#e8c39b'),lensCol=new T.Color('#ffe2b0'),rr=R.render;
R.render=function(s,c){tick();const r=rr.call(this,s,c);if(sv){amb.intensity=sv.a;hemi.intensity=sv.h;sun.intensity=sv.s;for(let i=0;i<LS.length;i++)LS[i][0].intensity=sv.l[i];sv=null}return r};
function tick(){const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 const f=1-Math.exp(-dt*(open?2.4:2)),tl=open?0:1,tm=open?.6:1;
 kL+=(tl-kL)*f;kM+=(tm-kM)*f;if(Math.abs(kL-tl)<.002)kL=tl;if(Math.abs(kM-tm)<.002)kM=tm;
 for(let i=0;i<mine.length;i++)mine[i][1]=mine[i].b*kL;
 const cl=.1+.9*kL;ledM.color.copy(ledCol).multiplyScalar(cl);lensM.color.copy(lensCol).multiplyScalar(cl);
 hintM.opacity=open?0:.1+.3*(.5+.5*Math.sin(now*.0028));
 if(kM<.999){sv={a:amb.intensity,h:hemi.intensity,s:sun.intensity,l:LS.map(e=>e[0].intensity)};amb.intensity*=kM;hemi.intensity*=kM;sun.intensity*=kM;for(let i=0;i<LS.length;i++)LS[i][0].intensity*=kM}}
}

})();

/* ===== U ŞEKLİNDE DUVAR VİTRİNİ: güney (sol) + batı/arka (orta) + kuzey (sağ) duvar; tek çerçeve, 3 ayrı görsel ===== */
if(performance.now()-__nt>40)await __nefes(0.901);(function(){
const FM=.1,PH=3.4*1280/2986*.3+.025,OH=PH+2*FM,CY=2.2,DP=.2,XE=-3.56,XW=-9.0,ZN=.15,ZS=9.85;
const ya=CY-OH/2,yb=CY+OH/2;
const box=f=>S.children.find(o=>o.isMesh&&o.geometry&&o.geometry.type==='BoxGeometry'&&o.geometry.parameters&&f(o,o.geometry.parameters));
const wN=box((o,g)=>Math.abs(g.width-19.25)<.02&&Math.abs(o.position.x+12.375)<.02&&Math.abs(o.position.z)<.02&&Math.abs(o.position.y-5.75)<.02);
const wS=box((o,g)=>Math.abs(g.height-6.9)<.02&&Math.abs(o.position.z-10)<.02&&Math.abs(o.position.x+5.16)<.02);
const wW=box((o,g)=>Math.abs(g.depth-10)<.02&&Math.abs(g.height-6.9)<.02&&Math.abs(o.position.x+9.15)<.02&&Math.abs(o.position.z-5)<.02);
if(!wN||!wS||!wW)return;
/* --- duvarları oyuk etrafında parçala (aynı sıva malzemesi, kendi UV düzeni) --- */
function cutter(o){const g=o.geometry.parameters,X0=o.position.x-g.width/2,Y0=o.position.y-g.height/2,Z0=o.position.z-g.depth/2;o.visible=false;
 return function(x1,x2,y1,y2,z1,z2){const w=x2-x1,h=y2-y1,d=z2-z1;if(w<=1e-4||h<=1e-4||d<=1e-4)return;
  const ge=new T.BoxGeometry(w,h,d),px=(x1+x2)/2,py=(y1+y2)/2,pz=(z1+z2)/2,p=ge.attributes.position,n=ge.attributes.normal,uv=ge.attributes.uv;
  for(let i=0;i<p.count;i++){const X=p.getX(i)+px,Y=p.getY(i)+py,Z=p.getZ(i)+pz,nx=Math.abs(n.getX(i)),nz=Math.abs(n.getZ(i));
   if(nx>.5)uv.setXY(i,(Z-Z0)/g.depth,(Y-Y0)/g.height);else if(nz>.5)uv.setXY(i,(X-X0)/g.width,(Y-Y0)/g.height);else uv.setXY(i,(X-X0)/g.width,(Z-Z0)/g.depth)}
  const m=new T.Mesh(ge,paper());m.position.set(px,py,pz);S.add(m)}}
let pc=cutter(wN);pc(-22,-9.2,0,11.5,-.15,.15);pc(XE,-2.9,0,11.5,-.15,.15);pc(-2.9,-2.74,3.95,11.5,-.15,.15);/* v225: duvar ucu kemer ayağının içinde gizli biter (aynı düzlemde titreşiyordu) */;pc(-9.2,XE,0,ya,-.15,.15);pc(-9.2,XE,yb,11.5,-.15,.15);pc(-9.2,XE,ya,yb,-.15,-.05);
pc=cutter(wW);pc(-9.3,-9.0,0,ya,0,10);pc(-9.3,-9.0,yb,6.9,0,10);pc(-9.3,-9.2,ya,yb,0,10);
pc=cutter(wS);pc(XE,-1.32,0,6.9,9.85,10.15);pc(-9.0,XE,0,ya,9.85,10.15);pc(-9.0,XE,yb,6.9,9.85,10.15);pc(-9.0,XE,ya,yb,10.05,10.15);

function gradTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);csFix(t);return t}
const glowT=gradTex(8,128,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'rgba(255,238,205,.13)');r.addColorStop(.3,'rgba(255,238,205,.05)');r.addColorStop(.75,'rgba(255,238,205,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const vigT=gradTex(8,128,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'rgba(0,0,0,.16)');r.addColorStop(.3,'rgba(0,0,0,0)');r.addColorStop(.7,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,.16)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const walT=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=64;const g=c.getContext('2d');const b=g.createLinearGradient(0,0,0,64);b.addColorStop(0,'#6a4529');b.addColorStop(.5,'#5a381f');b.addColorStop(1,'#4d3019');g.fillStyle=b;g.fillRect(0,0,1024,64);
 for(let i=0;i<70;i++){const y=Math.random()*64,h=.6+Math.random()*1.6;g.fillStyle=Math.random()<.55?'rgba(30,16,6,'+(.08+Math.random()*.14)+')':'rgba(150,100,60,'+(.05+Math.random()*.1)+')';g.fillRect(0,y,1024,h)}
 for(let i=0;i<40;i++){const x=Math.random()*1024,y=Math.random()*64;g.strokeStyle='rgba(25,12,4,.12)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+60,y-2,x+130,y+3,x+220,y);g.stroke()}
 const t=new T.CanvasTexture(c);csFix(t);t.anisotropy=8;return t})();
const walTV=walT.clone();walTV.center.set(.5,.5);walTV.rotation=Math.PI/2;walTV.needsUpdate=true;
const mWal=new T.MeshStandardMaterial({map:walT,color:'#ffffff',roughness:.5,metalness:0,envMapIntensity:.2}),mWalV=new T.MeshStandardMaterial({map:walTV,color:'#ffffff',roughness:.5,metalness:0,envMapIntensity:.2}),mB=new T.MeshStandardMaterial({color:'#a8956b',roughness:.4,metalness:.5});
function envTex(){const W=512,H=256,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#e8dfcf');gr.addColorStop(.36,'#d9cdb8');gr.addColorStop(.50,'#bfb199');gr.addColorStop(.555,'#6a2a2c');gr.addColorStop(.58,'#3a2414');gr.addColorStop(.75,'#5b3920');gr.addColorStop(1,'#2a1a10');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(let i=0;i<14;i++){const x=W*.22+i*(W*.56/13);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x-4,H*.36,8,H*.2)}
 g.strokeStyle='rgba(120,90,40,.35)';g.lineWidth=2;for(let i=0;i<9;i++){g.beginPath();g.moveTo(W*.1+i*W*.1,0);g.lineTo(W*.1+i*W*.1,H*.3);g.stroke()}
 [[.5,.16,70],[.38,.2,52],[.62,.2,52],[.28,.12,44],[.72,.12,44],[.5,.3,40]].forEach(a=>{const x=a[0]*W,y=a[1]*H,w=a[2],r=g.createRadialGradient(x,y,2,x,y,w);r.addColorStop(0,'rgba(255,250,235,1)');r.addColorStop(.35,'rgba(255,240,210,.75)');r.addColorStop(1,'rgba(255,230,190,0)');g.fillStyle=r;g.fillRect(x-w,y-w,2*w,2*w)});
 g.fillStyle='rgba(255,224,170,.9)';g.fillRect(W*.5-6,H*.37,12,H*.19);
 [[.44,.7,60],[.56,.78,70],[.5,.9,90]].forEach(a=>{const x=a[0]*W,y=a[1]*H,w=a[2],r=g.createRadialGradient(x,y,2,x,y,w);r.addColorStop(0,'rgba(255,214,160,.55)');r.addColorStop(1,'rgba(255,214,160,0)');g.fillStyle=r;g.fillRect(x-w,y-w,2*w,2*w)});
 return new T.CanvasTexture(c)}
const envT=envTex();
const strips=[
 {k:'nich2',nm:'SOL',lbl:'DUVAR VİTRİNİ · SOL',px:XE,pz:ZS,th:Math.PI,len:XE+9.2,f0:0,f1:XE-XW,l0:0,l1:XE+9.2,c0:1,c1:0,bars:[.5]},
 {k:'nich3',nm:'ORTA',lbl:'DUVAR VİTRİNİ · ORTA (arka duvar)',px:XW,pz:10.05,th:Math.PI/2,len:10.1,f0:.2,f1:9.9,l0:.2,l1:9.9,c0:0,c1:0,bars:[.25,.75]},
 {k:'nich',nm:'SAĞ',lbl:'DUVAR VİTRİNİ · SAĞ',px:-9.2,pz:ZN,th:0,len:XE+9.2,f0:.2,f1:XE+9.2,l0:0,l1:XE+9.2,c0:0,c1:1,bars:[.5]}];
strips.forEach(s=>{
 const g=new T.Group();g.position.set(s.px,0,s.pz);g.rotation.y=s.th;S.add(g);
 const L=s.len,mid=L/2,fl=s.f1-s.f0,fm=(s.f0+s.f1)/2,ASP=fl/OH;
 const pl=(w,h,m,x,z)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,CY,z);g.add(o);return o};
 const pic=pl(L,OH,new T.MeshStandardMaterial({color:'#fff',roughness:.8,metalness:0,emissive:'#ffffff',emissiveIntensity:.5}),mid,-DP+.007);s.pic=pic;
 s.glow=pl(L,OH,new T.MeshBasicMaterial({map:glowT,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),mid,-DP+.009);
 s.vig=pl(L,OH,new T.MeshBasicMaterial({map:vigT,transparent:true,depthWrite:false}),mid,-DP+.011);
 /* derinlik: oyuk iç yüzeyleri görselin renklerini taşır */
 const liners=[];
 function liner(P,UV,C){const ge=new T.BufferGeometry(),pos=new Float32Array(12),uv=new Float32Array(8),col=new Float32Array(12);
  for(let i=0;i<4;i++){pos.set(P[i],i*3);uv.set(UV[i],i*2);col.set([C[i],C[i],C[i]],i*3)}
  ge.setAttribute('position',new T.BufferAttribute(pos,3));ge.setAttribute('uv',new T.BufferAttribute(uv,2));ge.setAttribute('color',new T.BufferAttribute(col,3));ge.setIndex([0,1,2,0,2,3]);
  const m=new T.MeshBasicMaterial({color:'#fff',vertexColors:true,side:T.DoubleSide});g.add(new T.Mesh(ge,m));liners.push(m)}
 {const zb=-DP+.001,zf=0,e=.002,k=.004,a=s.l0,b=s.l1;
  liner([[a,yb-e,zb],[b,yb-e,zb],[b,yb-e,zf],[a,yb-e,zf]],[[a/L,1-k],[b/L,1-k],[b/L,1-k],[a/L,1-k]],[.22,.22,.5,.5]);
  liner([[a,ya+e,zb],[b,ya+e,zb],[b,ya+e,zf],[a,ya+e,zf]],[[a/L,k],[b/L,k],[b/L,k],[a/L,k]],[.4,.4,.8,.8]);
  if(s.c0)liner([[e,ya,zb],[e,yb,zb],[e,yb,zf],[e,ya,zf]],[[k,0],[k,1],[k,1],[k,0]],[.34,.34,.72,.72]);
  if(s.c1)liner([[L-e,ya,zb],[L-e,yb,zb],[L-e,yb,zf],[L-e,ya,zf]],[[1-k,0],[1-k,1],[1-k,1],[1-k,0]],[.34,.34,.72,.72])}
 /* çerçeve: köşelerde kesintisiz, serbest uçlarda kapak */
 function bars(m,m2,d,bw,dep,zc){const ih=OH+d,a0=s.f0-(s.c0?d/2+bw:0),a1=s.f1+(s.c1?d/2+bw:0);
  [1,-1].forEach(q=>{const o=new T.Mesh(new T.BoxGeometry(a1-a0,bw,dep),m);o.position.set((a0+a1)/2,CY+q*(ih/2+bw/2),zc);g.add(o)});
  if(s.c0){const o=new T.Mesh(new T.BoxGeometry(bw,ih,dep),m2);o.position.set(s.f0-d/2-bw/2,CY,zc);g.add(o)}
  if(s.c1){const o=new T.Mesh(new T.BoxGeometry(bw,ih,dep),m2);o.position.set(s.f1+d/2+bw/2,CY,zc);g.add(o)}}
 bars(mWal,mWalV,0,.04,.035,.0175);
 /* tablo aydınlatıcıları + ışık */
 s.bars.forEach(fr=>{const c=s.f0+fl*fr,BL=Math.min(4.07,fl*.7),by=yb+.34,bz=.25;
  const add=(ge,m,x,y,z)=>{const o=new T.Mesh(ge,m);o.position.set(x,y,z);g.add(o);return o};
  add(new T.BoxGeometry(BL*.96,.035,.016),mB,c,by,.008);
  [-1,1].forEach(q=>{add(new T.BoxGeometry(.022,.022,bz),mB,c+q*BL*.4,by,bz/2);add(new T.BoxGeometry(.05,.05,.02),mB,c+q*BL*.4,by,.01)});
  const h=add(new T.CylinderGeometry(.034,.034,BL,20),mB,c,by,bz);h.rotation.z=Math.PI/2;
  [-1,1].forEach(q=>{const cc=add(new T.CylinderGeometry(.04,.04,.03,20),mB,c+q*BL/2,by,bz);cc.rotation.z=Math.PI/2});
  add(new T.BoxGeometry(BL-.06,.006,.03),new T.MeshBasicMaterial({color:'#fff3dc'}),c,by-.033,bz-.004);
  const lt=new T.PointLight('#ffe7c4',.12,4.2,2);lt.position.set(c,yb+.3,.75);g.add(lt);LS.push([lt,.12])});
 /* cam kapak (yüzey normali dünya uzayında verilir) */
 const gm=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{tEnv:{value:envT},uI:{value:.2},uN:{value:new T.Vector3(Math.sin(s.th),0,Math.cos(s.th))}},
  vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform sampler2D tEnv;uniform float uI;uniform vec3 uN;varying vec3 vW;void main(){vec3 V=normalize(vW-cameraPosition);vec3 N=uN;if(dot(N,V)>0.)N=-N;float c=clamp(dot(-V,N),0.,1.);float F=.07+.93*pow(1.-c,4.);vec3 R=reflect(V,N);vec2 uv=vec2(atan(R.x,R.z)/6.2831853+.5,asin(clamp(R.y,-1.,1.))/3.1415927+.5);vec3 e=texture2D(tEnv,uv).rgb;vec3 col=mix(vec3(.16,.14,.12),e,.35)*(F*.6+.02)*uI;gl_FragColor=vec4(col,1.);}'});
 s.gm=gm;
 const glass=new T.Mesh(new T.PlaneGeometry(fl,OH+.02),gm);glass.position.set(fm,CY,.014);glass.renderOrder=3;g.add(glass);s.glass=glass;
 /* görsel */
 s.has=false;
 /* v225: görsel yerine düzenlenebilir metin alanları (kahverengi zemin korunur) */
 s.nAl=s.k==='nich3'?3:2;
 s.veri=function(){const V0={nich2:[['Hikâyemiz','Her güzel şey gibi, bu da küçük bir tesadüfle başladı.'],['Yol','Birlikte yürünen her yol, sonunda eve çıkar.']],nich3:[['Hatıra','Bir an, onu hatırlayan biri olduğu sürece yaşar.'],['Zaman','Taş da, kâğıt da, kalp de aynı şeyi saklar: geçen zamanı.'],['İz','Geriye kalan eşyalar değil, eşyaların anlattıklarıdır.']],nich:[['Teşekkür','Bu duvarı okuyan herkese, bir hatıranın parçası olduğu için.'],['Devamı','Bu hikâyenin son cümlesi henüz yazılmadı.']]};
  try{if(!D.nt)D.nt={};if(!D.nt[s.k])D.nt[s.k]=V0[s.k].map(a=>({t:a[0],m:a[1]}));return D.nt[s.k]}catch(e){return V0[s.k].map(a=>({t:a[0],m:a[1]}))}};
 s.placeholder=function(){const pm=Math.min(480,4096/fl),w=Math.round(fl*pm),h=Math.round(w/ASP),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),A=s.veri(),n=s.nAl,bw=w/n;
  const b=x.createLinearGradient(0,0,0,h);b.addColorStop(0,'#2a1f16');b.addColorStop(.5,'#34281d');b.addColorStop(1,'#261c14');x.fillStyle=b;x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle='rgba(233,217,184,'+(.012+Math.random()*.025)+')';x.fillRect(Math.random()*w,Math.random()*h,20+Math.random()*80,1)}
  x.strokeStyle='#b8954f';x.lineWidth=2.5;x.strokeRect(13,13,w-26,h-26);x.globalAlpha=.45;x.lineWidth=1;x.strokeRect(21,21,w-42,h-42);x.globalAlpha=1;x.textAlign='center';x.textBaseline='middle';
  const el=(X,Y,r)=>{x.fillStyle='#c9a45c';x.beginPath();x.moveTo(X,Y-r);x.lineTo(X+r*.7,Y);x.lineTo(X,Y+r);x.lineTo(X-r*.7,Y);x.fill()};
  for(let k=0;k<n;k++){const a=A[k]||{t:'',m:''},cx=bw*(k+.5),W1=bw*.84;if(k){x.fillStyle='rgba(201,164,92,.55)';x.fillRect(bw*k-1,h*.2,2,h*.24);x.fillRect(bw*k-1,h*.56,2,h*.24);el(bw*k,h*.5,h*.035)}
   const t=String(a.t||'').trim(),m=String(a.m||'').trim();let fs=h*.2;do{x.font='600 '+Math.round(fs)+'px "Cormorant Garamond",Georgia,serif';fs*=.94}while(x.measureText(t).width>W1&&fs>12);const ty=m?h*.27:h*.5;x.fillStyle='#e7c883';x.fillText(t,cx,ty);
   if(t&&m){const lw=Math.min(W1*.3,h*.9);x.fillStyle='rgba(201,164,92,.7)';x.fillRect(cx-lw/2,h*.425,lw*.42,1.6);x.fillRect(cx+lw*.08,h*.425,lw*.42,1.6);el(cx,h*.428,h*.022)}
   if(m){let f=h*.125,L;do{x.font='italic 500 '+Math.round(f)+'px "Cormorant Garamond",Georgia,serif';L=[];m.split('\n').forEach(p=>{let l='';p.split(/\s+/).forEach(q=>{const z=l?l+' '+q:q;if(x.measureText(z).width>W1&&l){L.push(l);l=q}else l=z});L.push(l)});f*=.93}while(L.length*f*1.2>h*(t?.42:.7)&&f>9);const lh=f*1.25,y0=(t?h*.69:h*.5)-(L.length-1)*lh/2;x.fillStyle='#efe3cb';L.forEach((l,i)=>x.fillText(l,cx,y0+i*lh))}}
  return c};
 s.setTex=function(c,has){const t=new T.CanvasTexture(c);csFix(t);t.repeat.set(L/fl,1);t.offset.set(-s.f0/fl,0);t.anisotropy=Math.min(16,R.capabilities.getMaxAnisotropy());t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;const m=pic.material;if(m.map)m.map.dispose();m.map=t;m.emissiveMap=t;m.needsUpdate=true;liners.forEach(l=>{l.map=t;l.needsUpdate=true});s.has=has;
  /* gerçek görsel yüklüyse üst katmanlar (parlama, sis, cam) görseli bulandırmasın */
  s.glow.visible=!has;s.vig.material.opacity=has?.35:1;s.gm.uniforms.uI.value=has?.08:.2};
 s.applyD=function(){try{s.setTex(s.placeholder(),true)}catch(e){}};
 s.applyD();
});
window.__metinCiz=()=>strips.forEach(s=>s.applyD());
/* cama dokununca metin düzenleme penceresi açılır */
const rc=new T.Raycaster(),v2=new T.Vector2();let pd2=null;
R.domElement.addEventListener('pointerdown',e=>{pd2={x:e.clientX,y:e.clientY}},{passive:true});
R.domElement.addEventListener('pointerup',e=>{if(!pd2)return;const mv=Math.abs(e.clientX-pd2.x)+Math.abs(e.clientY-pd2.y);pd2=null;
 if(mv>8||st.open||st.mode!=='play'||document.querySelector('.lhx.on'))return;
 const r=R.domElement.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);rc.setFromCamera(v2,C);
 if(!rc.intersectObjects(strips.map(s=>s.glass),false).some(h=>h.distance<7))return;/* v239: cama değmeyen dokunuşta milyonlarca üçgen taranmasın */
 const hits=rc.intersectObjects(S.children,true).filter(o=>o.object.visible&&o.object.material&&(!o.object.material.isShaderMaterial||strips.some(s=>s.glass===o.object))&&!(o.object.material.isMeshBasicMaterial&&o.object.material.transparent));
 const h=hits[0];if(!h)return;const s=strips.find(q=>q.glass===h.object);if(s&&h.distance<7)opts.onPick&&opts.onPick('uWall',s.k)});
})();

/* ===== AVİZELER: salonda 2, koridorda 1; zincirli, kollu, mumluk, taşlı ve inci dizili; loş ve yumuşak ışık ===== */
if(performance.now()-__nt>40)await __nefes(0.903);(function(){
const DS=T.DoubleSide;
const brass=new T.MeshStandardMaterial({color:'#a98336',roughness:.4,metalness:.7,side:DS});
const gem=(c,e)=>new T.MeshStandardMaterial({color:c,roughness:.1,metalness:.2,transparent:true,opacity:.9,emissive:e,emissiveIntensity:.2,flatShading:true,side:DS});
const gA=gem('#d49a48','#9a5a18'),gB=gem('#e3bd7e','#8a6226'),gC=gem('#b8712a','#7a3f10');
const pearl=new T.MeshStandardMaterial({color:'#eadcbf',roughness:.3,metalness:.1,emissive:'#5a4630',emissiveIntensity:.15});
const wax=new T.MeshStandardMaterial({color:'#e6dabd',roughness:.7}),flame=new T.MeshBasicMaterial({color:'#ffd49a'});
const V=a=>a.map(q=>new T.Vector2(q[0],q[1])).reverse();
const lathe=(pts,seg)=>new T.LatheGeometry(V(pts),seg);
const pendG=lathe([[0,0],[.03,-.02],[.055,-.07],[.06,-.12],[.045,-.2],[.02,-.27],[0,-.3]],6);
const bigG=lathe([[0,0],[.05,0],[.14,-.1],[.2,-.22],[.16,-.4],[.08,-.58],[0,-.72]],8);
const colG=lathe([[.03,0],[.05,-.04],[.035,-.08],[.03,-.2],[.07,-.28],[.085,-.34],[.07,-.4],[.035,-.46],[.03,-.55],[.06,-.62],[.075,-.68],[.05,-.74],[.02,-.8]],14);
const capG=lathe([[.03,0],[.07,-.03],[.09,-.07],[.05,-.11],[.03,-.13]],14);
const armC=new T.CatmullRomCurve3([[.05,0,0],[.2,-.1,0],[.4,-.06,0],[.55,.08,0],[.6,.2,0]].map(q=>new T.Vector3(q[0],q[1],q[2])));
const armG=new T.TubeGeometry(armC,20,.012,5,false);
const linkG=new T.TorusGeometry(.03,.007,4,8),ballG=new T.SphereGeometry(.02,6,4),beadG=new T.SphereGeometry(.016,6,4),cupG=new T.CylinderGeometry(.04,.024,.04,12),candG=new T.CylinderGeometry(.014,.014,.1,8),flG=new T.SphereGeometry(.02,6,4);
const haloT=new T.CanvasTexture(cv(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);[[0,.5],[.2,.3],[.45,.11],[.7,.03],[1,0]].forEach(q=>r.addColorStop(q[0],'rgba(255,205,140,'+q[1]+')'));g.fillStyle=r;g.fillRect(0,0,128,128)}));
const scrG=new T.TorusGeometry(.055,.007,4,10,Math.PI*1.4),leafG=new T.ConeGeometry(.02,.07,6);
const dm=new T.Object3D();
function chand(x,z,TOP,keep){
 const G=new T.Group();G.position.set(x,0,z);S.add(G);
 const add=(ge,m,px,py,pz)=>{const o=new T.Mesh(ge,m);o.position.set(px,py,pz);G.add(o);return o};
 const inst=(ge,m,it)=>{if(!it.length)return;const im=new T.InstancedMesh(ge,m,it.length);it.forEach((q,i)=>{dm.position.set(q[0],q[1],q[2]);dm.rotation.set(q[4]||0,q[3]||0,0);dm.scale.set(q[5]||1,q[6]||q[5]||1,q[5]||1);dm.updateMatrix();im.setMatrixAt(i,dm.matrix)});im.frustumCulled=false;G.add(im)};
 const YB=5.0,n=Math.round((TOP-.1-YB)/.075);
 /* tavan rozeti */
 add(new T.CylinderGeometry(.12,.12,.03,32),brass,0,TOP-.015,0);add(new T.TorusGeometry(.105,.01,5,24),brass,0,TOP-.04,0).rotation.x=Math.PI/2;add(new T.CylinderGeometry(.04,.09,.07,24),brass,0,TOP-.075,0);
 /* v163: tavan göbeği: zincir tavandan çıkıyormuş gibi durmasın; kartonpiyer rozet + kubbeli başlık */
 {const ros=new T.MeshStandardMaterial({color:'#e6dcc4',roughness:.6,side:DS});
  add(new T.CylinderGeometry(.14,.14,.03,40),ros,0,TOP-.015,0);/* v166: rozet kirişin altına oturur, kiriş genişliğinden (0,30) dar */
  add(new T.CylinderGeometry(.11,.125,.03,40),ros,0,TOP-.045,0);
  add(new T.TorusGeometry(.135,.008,6,44),brass,0,TOP-.032,0).rotation.x=Math.PI/2;
  add(new T.TorusGeometry(.095,.007,6,36),brass,0,TOP-.062,0).rotation.x=Math.PI/2;
  const pet=[],bds=[];for(let k=0;k<16;k++){const a=k*Math.PI/8;pet.push([Math.cos(a)*.1,TOP-.07,-Math.sin(a)*.1,0,0,.022,.01]);bds.push([Math.cos(a+Math.PI/16)*.13,TOP-.036,-Math.sin(a+Math.PI/16)*.13,0,0,.4])}
  inst(new T.SphereGeometry(1,10,6),ros,pet);inst(beadG,brass,bds);
  const dome=add(new T.SphereGeometry(.085,28,10,0,Math.PI*2,0,Math.PI/2),brass,0,TOP-.06,0);dome.rotation.x=Math.PI;dome.scale.y=.8;
  add(new T.TorusGeometry(.07,.008,6,30),brass,0,TOP-.085,0).rotation.x=Math.PI/2;
  add(new T.TorusGeometry(.035,.01,6,12),brass,0,TOP-.265,0).rotation.x=Math.PI/2}
 /* zincir: halkalar + aralara boncuk */
 const links=[],balls=[];for(let i=0;i<n;i++){const y=TOP-.11-i*.075;links.push([0,y,0,i%2?Math.PI/2:0]);if(i%6==5)balls.push([0,y-.037,0])}
 inst(linkG,brass,links);inst(ballG,brass,balls);
 /* başlık + gövde sütunu */
 const colTop=YB-.1;add(capG,brass,0,YB,0);add(colG,brass,0,colTop,0);
 const yU=colTop-.3,yL=colTop-.62;
 /* üst 8 kol, alt 6 kol: tek çizimde */
 const aU=[],aL=[],cup=[],can=[],fl=[];
 for(let k=0;k<8;k++){const th=k*Math.PI/4,tx=Math.cos(th)*.6,tz=-Math.sin(th)*.6;aU.push([0,yU,0,th]);cup.push([tx,yU+.22,tz]);can.push([tx,yU+.29,tz]);fl.push([tx,yU+.37,tz,0,0,1,1.5])}
 for(let k=0;k<6;k++){const th=k*Math.PI/3+Math.PI/6,tx=Math.cos(th)*.36,tz=-Math.sin(th)*.36;aL.push([0,yL,0,th,0,.6]);cup.push([tx,yL+.13,tz,0,0,.8]);can.push([tx,yL+.18,tz,0,0,.8]);fl.push([tx,yL+.25,tz,0,0,.8,1.2])}
 inst(armG,brass,aU);inst(armG,brass,aL);inst(cupG,brass,cup);inst(candG,wax,can);inst(flG,flame,fl);
 /* halkalar + sarkan taşlar */
 add(new T.TorusGeometry(.5,.012,5,44),brass,0,yU-.1,0).rotation.x=Math.PI/2;add(new T.TorusGeometry(.3,.011,5,36),brass,0,yL-.08,0).rotation.x=Math.PI/2;
 const pA=[],pB=[],bd=[];
 for(let k=0;k<24;k++){const a=k*Math.PI/12,q=[Math.cos(a)*.5,yU-.1,-Math.sin(a)*.5,0,0,k%2?.72:1];(k%2?pB:pA).push(q);bd.push([q[0],q[1]-.005,q[2]])}
 for(let k=0;k<12;k++){const a=k*Math.PI/6+.26,q=[Math.cos(a)*.3,yL-.08,-Math.sin(a)*.3,0,0,.6];(k%2?pA:pB).push(q);bd.push([q[0],q[1]-.005,q[2]])}
 inst(pendG,gA,pA);inst(pendG,gB,pB);inst(beadG,pearl,bd);
 /* inci festonları: dış halkadan iç halkaya, hafif sarkık */
 const fe=[];for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;for(let j=1;j<8;j++){const t=j/8,r=.5-.2*t;fe.push([Math.cos(a)*r,yU-.1-.2*t-Math.sin(Math.PI*t)*.07,-Math.sin(a)*r])}}
 inst(beadG,pearl,fe);
 const thr=new T.MeshStandardMaterial({color:'#8a7448',roughness:.6,metalness:.4});
 for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8,pts=[];for(let j=0;j<=8;j++){const t=j/8,r=.5-.2*t;pts.push(new T.Vector3(Math.cos(a)*r,yU-.1-.2*t-Math.sin(Math.PI*t)*.07,-Math.sin(a)*r))}add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,.0035,4,false),thr,0,0,0)}
 /* orta büyük taş + uç süsü */
 const gy=colTop-.8-.02;add(new T.TorusGeometry(.065,.014,6,14),brass,0,gy+.005,0).rotation.x=Math.PI/2;add(bigG,gA,0,gy,0);
 const sm=[];for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;sm.push([Math.cos(a)*.13,colTop-.7,-Math.sin(a)*.13,0,0,.8])}inst(pendG,gC,sm);
 add(new T.ConeGeometry(.035,.12,10),brass,0,gy-.78,0).rotation.x=Math.PI;

 /* ek ayrıntılar: halka perçinleri, kol volütleri, mumluk damlaları, yaprak süsleri, ikinci feston, taç ve püskül */
 const st=[];for(let k=0;k<24;k++){const a=k*Math.PI/12;st.push([Math.cos(a)*.5,yU-.1,-Math.sin(a)*.5,0,0,.7])}for(let k=0;k<12;k++){const a=k*Math.PI/6;st.push([Math.cos(a)*.3,yL-.08,-Math.sin(a)*.3,0,0,.7])}inst(ballG,brass,st);
 const scr=[];for(let k=0;k<8;k++){const th=k*Math.PI/4;scr.push([Math.cos(th)*.3,yU-.13,-Math.sin(th)*.3,th,0,1])}for(let k=0;k<6;k++){const th=k*Math.PI/3+Math.PI/6;scr.push([Math.cos(th)*.18,yL-.08,-Math.sin(th)*.18,th,0,.6])}inst(scrG,brass,scr);
 const dr=[];cup.forEach(q=>dr.push([q[0],q[1]-.02,q[2],0,0,.22]));inst(pendG,gB,dr);
 const lf=[];for(let k=0;k<8;k++){const a=k*Math.PI/4;lf.push([Math.cos(a)*.095,colTop-.36,-Math.sin(a)*.095,0,Math.PI,1]);lf.push([Math.cos(a+Math.PI/8)*.085,colTop-.7,-Math.sin(a+Math.PI/8)*.085,0,Math.PI,.9])}inst(leafG,brass,lf);
 add(new T.TorusGeometry(.088,.01,5,18),brass,0,colTop-.31,0).rotation.x=Math.PI/2;add(new T.TorusGeometry(.078,.01,5,18),brass,0,colTop-.68,0).rotation.x=Math.PI/2;
 const f2=[];for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;for(let j=1;j<6;j++){const t=j/6,r=.3-.24*t;f2.push([Math.cos(a)*r,yL-.08-.22*t-Math.sin(Math.PI*t)*.05,-Math.sin(a)*r])}}inst(beadG,pearl,f2);
 for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6,pts=[];for(let j=0;j<=6;j++){const t=j/6,r=.3-.24*t;pts.push(new T.Vector3(Math.cos(a)*r,yL-.08-.22*t-Math.sin(Math.PI*t)*.05,-Math.sin(a)*r))}add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),12,.0035,4,false),thr,0,0,0)}
 add(new T.TorusGeometry(.14,.01,5,24),brass,0,colTop-.2,0).rotation.x=Math.PI/2;const cr=[];for(let k=0;k<8;k++){const a=k*Math.PI/4;cr.push([Math.cos(a)*.14,colTop-.2,-Math.sin(a)*.14,0,0,.4])}inst(pendG,gA,cr);
 const gr=[];for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;gr.push([Math.cos(a)*.21,gy-.1,-Math.sin(a)*.21,0,0,.5])}inst(pendG,gB,gr);
 const tb=[];for(let j=0;j<5;j++)tb.push([0,gy-.88-j*.032,0]);inst(beadG,pearl,tb);add(new T.CylinderGeometry(.0035,.0035,.22,6),thr,0,gy-.95,0);inst(pendG,gC,[[0,gy-1.06,0,0,0,.5]]);
 /* ek mumlar: mevcut kolların arasına aynı ölçüde 8 üst + 6 alt kol */
 {const a3=[],c3=[],n3=[],f3=[];
 for(let k=0;k<8;k++){const th=k*Math.PI/4+Math.PI/8,tx=Math.cos(th)*.6,tz=-Math.sin(th)*.6;a3.push([0,yU,0,th]);c3.push([tx,yU+.22,tz]);n3.push([tx,yU+.29,tz]);f3.push([tx,yU+.37,tz,0,0,1,1.5])}
 for(let k=0;k<6;k++){const th=k*Math.PI/3,tx=Math.cos(th)*.36,tz=-Math.sin(th)*.36;a3.push([0,yL,0,th,0,.6]);c3.push([tx,yL+.13,tz,0,0,.8]);n3.push([tx,yL+.18,tz,0,0,.8]);f3.push([tx,yL+.25,tz,0,0,.8,1.2])}
 inst(armG,brass,a3);inst(cupG,brass,c3);inst(candG,wax,n3);inst(flG,flame,f3);inst(pendG,gB,c3.map(q=>[q[0],q[1]-.02,q[2],0,0,.22]));}
 /* yumuşak ışık: geniş, düşük yoğunluklu; sert leke yerine kademeli düşüş */
 const ly=yU-.25;
 [[3.6,.5],[1.3,.45]].forEach(h=>{const sp=new T.Sprite(new T.SpriteMaterial({map:haloT,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:h[1],fog:false}));sp.scale.set(h[0],h[0],1);sp.position.set(x,ly,z);S.add(sp)})
 G.updateMatrixWorld(true);
 {const bx=new T.Box3(),tm=new T.Matrix4(),im4=new T.Matrix4(),v=new T.Vector3(),w=new T.Vector3();
  G.traverse(o=>{if(!o.isMesh)return;o.geometry.computeBoundingSphere();const bs=o.geometry.boundingSphere;
   if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,im4);tm.multiplyMatrices(o.matrixWorld,im4);v.copy(bs.center).applyMatrix4(tm);const r=bs.radius*tm.getMaxScaleOnAxis();bx.expandByPoint(w.copy(v).addScalar(r));bx.expandByPoint(w.copy(v).addScalar(-r))}}
   else{v.copy(bs.center).applyMatrix4(o.matrixWorld);const r=bs.radius*o.matrixWorld.getMaxScaleOnAxis();bx.expandByPoint(w.copy(v).addScalar(r));bx.expandByPoint(w.copy(v).addScalar(-r))}});
  const sp=bx.getBoundingSphere(new T.Sphere());sp.radius=sp.radius*1.05+1;(window.__chands||(window.__chands=[])).push({g:G,s:sp})}
}
/* v162: koridor ve plak bölümü avizeleri geri getirildi (salon avizeleri kapalı kalır) */
[[0,18,7.98],[0,5,6.6]].forEach(a=>chand(a[0],a[1],a[2],true));/* v166: avizeler eski yerinde (koridor/plak odası ortası), zincir kirişin ALT yüzünden (koridor 7,98; plak odası 6,60) başlar; rozet kirişin içine girmez */
})();

/* ===== OTURMA KÖŞESİ: 2 kapitoneli deri berjer + ince ayaklı yuvarlak sehpa + yere dökülen sarmaşık + yuvarlak halı ===== */
if(performance.now()-__nt>40)await __nefes(0.906);(function(){
const RX=5.55,RZ=2.5,RR=1.8;             /* halı (püsküller duvara girmesin diye merkez kaydı) */
const TX=5.55,CHX=1.3,CHS=1.16;let TZ=1.4;       /* sehpa iki koltuğun tam ortasında */
const WALLZ=.15+.0825,GAP=.04,CZ0=1.0;   /* lambri/süpürgelik dahil duvar yüzü + 4 cm */
const FOCUS=[5.55,1.9];                  /* berjerler birbirine dönük */
const rnd=(s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(20260);
const mkc=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c};
const tex=(c,srgb)=>{const t=new T.CanvasTexture(c);if(srgb)csFix(t);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};

/* ---------- malzemeler ---------- */
function leatherCanvas(bump){return mkc(512,512,(g,w,h)=>{
 g.fillStyle='#14100e';g.fillRect(0,0,w,h);
 for(let i=0;i<14;i++){const x=rnd()*w,y=rnd()*h,r=120+rnd()*220,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rnd()<.5?'rgba(70,48,36,.07)':'rgba(0,0,0,.10)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
 for(let i=0;i<14;i++){const x=rnd()*w,y=rnd()*h,L=60+rnd()*120,a=rnd()*6.283;g.strokeStyle='rgba(0,0,0,.07)';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*L*.5+rnd()*14,y+Math.sin(a)*L*.5+rnd()*14,x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke()}})}
const mL=new T.MeshPhysicalMaterial({map:tex(leatherCanvas(false),true),color:'#ffffff',roughness:.46,metalness:0,clearcoat:.22,clearcoatRoughness:.5,envMapIntensity:.1});
const mLs=mL.clone();mLs.side=2;
const mLd=new T.MeshPhysicalMaterial({color:'#1a1411',roughness:.4,clearcoat:.3,clearcoatRoughness:.4});
const mSt=new T.MeshStandardMaterial({color:'#090605',roughness:.7});
const mW=new T.MeshPhysicalMaterial({color:'#4a2814',roughness:.42,clearcoat:.3});
const mBr=new T.MeshStandardMaterial({color:'#d2ab5e',roughness:.24,metalness:.8,emissive:'#2a1d08',emissiveIntensity:.22});

/* ---------- yardımcılar ---------- */
function weld(g){const p=g.attributes.position,n=g.attributes.normal,m=new Map();
 for(let i=0;i<p.count;i++){const k=Math.round(p.getX(i)*1e4)+'_'+Math.round(p.getY(i)*1e4)+'_'+Math.round(p.getZ(i)*1e4);let a=m.get(k);if(!a){a=[];m.set(k,a)}a.push(i)}
 m.forEach(a=>{if(a.length<2)return;let x=0,y=0,z=0;a.forEach(i=>{x+=n.getX(i);y+=n.getY(i);z+=n.getZ(i)});const l=Math.hypot(x,y,z)||1;a.forEach(i=>n.setXYZ(i,x/l,y/l,z/l))})}
function roundBox(w,h,d,r,sx,sy,sz,fn){
 const g=new T.BoxGeometry(w,h,d,sx,sy,sz),p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;
 const hx=w/2-r,hy=h/2-r,hz=d/2-r,v0=new T.Vector3(),v=new T.Vector3(),q=new T.Vector3();
 for(let i=0;i<p.count;i++){v0.set(p.getX(i),p.getY(i),p.getZ(i));
  q.set(Math.max(-hx,Math.min(hx,v0.x)),Math.max(-hy,Math.min(hy,v0.y)),Math.max(-hz,Math.min(hz,v0.z)));
  const dx=v0.x-q.x,dy=v0.y-q.y,dz=v0.z-q.z,l=Math.hypot(dx,dy,dz);
  v.copy(v0);if(l>1e-6){v.set(q.x+dx/l*r,q.y+dy/l*r,q.z+dz/l*r);n.setXYZ(i,dx/l,dy/l,dz/l)}
  if(fn)fn(v0,v);p.setXYZ(i,v.x,v.y,v.z)}
 const f=[[sz,sy,d,h],[sz,sy,d,h],[sx,sz,w,d],[sx,sz,w,d],[sx,sy,w,h],[sx,sy,w,h]];let o=0;
 f.forEach(a=>{const c=(a[0]+1)*(a[1]+1);for(let i=o;i<o+c;i++)uv.setXY(i,uv.getX(i)*a[2]/.32,uv.getY(i)*a[3]/.32);o+=c});
 if(fn){g.computeVertexNormals();weld(g)}
 return g}
function rrPts(w,d,r,n){const pts=[];
 for(let i=0;i<n;i++){const t=i/n*Math.PI*2,c=Math.cos(t),s=Math.sin(t);
  /* yuvarlatılmış dikdörtgen: köşe yayları + düz kenarlar (süperelips yaklaşımı) */
  const e=6,x=Math.sign(c)*Math.pow(Math.abs(c),2/e)*w/2,z=Math.sign(s)*Math.pow(Math.abs(s),2/e)*d/2;pts.push([x,z])}
 return pts}

/* ---------- berjer: kavisli sarmal sırtlıklı, kanal dikişli deri koltuk ---------- */
const CY0=.30,SH_P=2.1,Yv=new T.Vector3(0,1,0),V=(x,y,z)=>new T.Vector3(x,y,z);
const hOf=p=>.55+.28*Math.pow(Math.cos(Math.min(1.5707,Math.abs(p)*.75)),2);
const shPos=(p,d,y)=>{const t=(y-CY0)/.52,r=.31+.065*t+d,c=.05-.08*t;return V(r*Math.sin(p),y,c-r*Math.cos(p))};
function shellGeo(){const N=84,TH=.1,pos=[],uv=[],idx=[];let M=0;
 const prof=H=>{const a=[],R=TH/2,yt=H-R;for(let i=0;i<=12;i++)a.push([0,CY0+(yt-CY0)*i/12]);for(let i=1;i<=14;i++){const th=i/15*Math.PI;a.push([R-R*Math.cos(th),yt+R*Math.sin(th)])}for(let i=0;i<=12;i++)a.push([TH,yt-(yt-CY0)*i/12]);a.push([TH/2,CY0]);return a};
 for(let i=0;i<N;i++){const p=-SH_P+2*SH_P*i/(N-1),pr=prof(hOf(p));M=pr.length;let acc=0;
  pr.forEach((q,j)=>{if(j)acc+=Math.hypot(q[0]-pr[j-1][0],q[1]-pr[j-1][1]);const v=shPos(p,q[0],q[1]);pos.push(v.x,v.y,v.z);uv.push(p*.4/.32,acc/.32)})}
 for(let i=0;i<N-1;i++)for(let j=0;j<M;j++){const a=i*M+j,b=i*M+(j+1)%M,c=(i+1)*M+j,d=(i+1)*M+(j+1)%M;idx.push(a,c,b,b,c,d)}
 [0,N-1].forEach(i=>{const s0=pos.length/3,cx=[0,0,0];for(let j=0;j<M;j++){const k=(i*M+j)*3;pos.push(pos[k],pos[k+1],pos[k+2]);uv.push(pos[k]*3,pos[k+1]*3);cx[0]+=pos[k];cx[1]+=pos[k+1];cx[2]+=pos[k+2]}
  pos.push(cx[0]/M,cx[1]/M,cx[2]/M);uv.push(0,0);for(let j=0;j<M;j++)idx.push(s0+M,s0+j,s0+(j+1)%M)});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
const welt=(w,d)=>new T.TubeGeometry(new T.CatmullRomCurve3(rrPts(w,d,.07,96).map(a=>V(a[0],0,a[1])),true),192,.0065,6,true);
const SG={apron:roundBox(.84,.13,.78,.05,40,8,40),
 seat:roundBox(.60,.15,.58,.07,44,10,44,(v0,v)=>{if(v0.y>0){const a=1-Math.min(1,Math.abs(v.x)/.30)**2,b=1-Math.min(1,Math.abs(v.z)/.29)**2;v.y+=.03*a*b}}),
 shell:shellGeo(),wt:welt(.62,.60),leg:new T.CylinderGeometry(.025,.0135,1,16),cap:new T.CylinderGeometry(.0175,.015,.03,16),nail:new T.SphereGeometry(.0075,6,4)};
function chair(){const g=new T.Group(),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
 add(SG.apron,mL,0,.235,0);add(SG.seat,mL,0,.385,.06);add(SG.wt,mLd,0,.458,.06);add(SG.wt,mLd,0,.316,.06);add(SG.shell,mLs,0,0,0);
 /* kanal dikişleri */
 for(let k=-5;k<=5;k++){const p=k*.36,H=hOf(p),pts=[];for(let i=0;i<=10;i++)pts.push(shPos(p,-.001,CY0+.1+(H-.2-CY0)*i/10));g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),16,.0032,5,false),mSt))}
 /* pirinç çivi sırası */
 const np=[];for(let p=-SH_P+.05;p<=SH_P-.04;p+=.045)np.push(shPos(p,.1035,CY0+.035));
 const nm=new T.InstancedMesh(SG.nail,mBr,np.length),d=new T.Object3D();np.forEach((p,i)=>{d.position.copy(p);d.updateMatrix();nm.setMatrixAt(i,d.matrix)});nm.frustumCulled=false;g.add(nm);
 /* konik, açılı ahşap ayaklar + pirinç başlıklar */
 [-1,1].forEach(sx=>[-1,1].forEach(sz=>{const top=V(sx*.30,.175,sz*.28),bot=V(sx*.355,0,sz*.335),dir=top.clone().sub(bot),len=dir.length(),n=dir.clone().normalize(),q=new T.Quaternion().setFromUnitVectors(Yv,n);
  const l=new T.Mesh(SG.leg,mW);l.scale.y=len;l.position.copy(bot).addScaledVector(dir,.5);l.quaternion.copy(q);g.add(l);
  const c=new T.Mesh(SG.cap,mBr);c.position.copy(bot).addScaledVector(n,.015);c.quaternion.copy(q);g.add(c)}));
 return g}

/* ---------- ceviz tablalı, mermer raflı yuvarlak sehpa ---------- */
const woodC=()=>mkc(1024,1024,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#6b4226');gr.addColorStop(1,'#4d2c17');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){const y=rnd()*h,a=.04+rnd()*.12;g.strokeStyle=rnd()<.5?`rgba(20,8,0,${a})`:`rgba(200,140,80,${a*.7})`;g.lineWidth=.6+rnd()*2;g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=32)g.lineTo(x,y+Math.sin(x*.01+i)*9+Math.sin(x*.045+i*2)*2);g.stroke()}
 for(let k=0;k<22;k++){g.strokeStyle=`rgba(25,10,0,${.05+.012*(k%4)})`;g.lineWidth=1.4+(k%3);g.beginPath();g.ellipse(w*.5,h*.62,40+k*20,18+k*9,0,0,6.283);g.stroke()}
 for(let i=0;i<5000;i++){g.fillStyle='rgba(15,5,0,.10)';g.fillRect(rnd()*w,rnd()*h,1+rnd()*5,1)}});
const marbleC=()=>mkc(1024,1024,(g,w,h)=>{g.fillStyle='#e6dccb';g.fillRect(0,0,w,h);
 for(let i=0;i<46;i++){g.strokeStyle=`rgba(${90+rnd()*40|0},${90+rnd()*40|0},${100+rnd()*40|0},${.06+rnd()*.2})`;g.lineWidth=.6+rnd()*3;g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);for(let k=0;k<9;k++){x+=(rnd()-.4)*120;y+=(rnd()-.5)*120;g.lineTo(x,y)}g.stroke()}
 for(let i=0;i<14;i++){const x=rnd()*w,y=rnd()*h,r=80+rnd()*200,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(190,180,165,.14)');gr.addColorStop(1,'rgba(190,180,165,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}});
function table(){const g=new T.Group();
 const mT=new T.MeshPhysicalMaterial({map:tex(woodC(),true),roughness:.3,clearcoat:.55,clearcoatRoughness:.28});
 const mE=new T.MeshPhysicalMaterial({color:'#4a2814',roughness:.4,clearcoat:.3,side:2});
 const mM=new T.MeshPhysicalMaterial({map:tex(marbleC(),true),roughness:.16,clearcoat:.7,clearcoatRoughness:.1});
 const V2=a=>a.map(p=>new T.Vector2(p[0],p[1]));
 const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
 /* tabla: yuvarlatılmış kenar + ceviz damarlı yüz + pirinç kakma */
 add(new T.LatheGeometry(V2([[.255,.024],[.285,.024],[.298,.02],[.303,.012],[.298,.004],[.285,0],[.2,0]]),128),mE,0,.552,0);
 add(new T.CircleGeometry(.256,128),mT,0,.5763,0).rotation.x=-Math.PI/2;
 add(new T.RingGeometry(.228,.234,128),mBr,0,.5768,0).rotation.x=-Math.PI/2;
 add(new T.CylinderGeometry(.235,.215,.05,72),mE,0,.527,0);
 add(new T.TorusGeometry(.226,.0035,8,96),mBr,0,.505,0).rotation.x=Math.PI/2;
 /* mermer raf */
 add(new T.LatheGeometry(V2([[0,0],[.24,0],[.25,.005],[.25,.017],[.24,.022],[0,.022]]),96),mM,0,.2,0);
 /* tornalı konik ayaklar */
 const legG=len=>{const pts=[[0,0]];for(let i=0;i<=28;i++){const t=i/28;pts.push([.0105+.0105*t+.0055*Math.exp(-Math.pow((t-.8)/.035,2))+.003*Math.exp(-Math.pow((t-.35)/.03,2)),t*len])}pts.push([0,len]);return new T.LatheGeometry(V2(pts),20)};
 const Y=new T.Vector3(0,1,0);
 for(let k=0;k<3;k++){const a=k*Math.PI*2/3+.5,top=new T.Vector3(Math.cos(a)*.17,.52,Math.sin(a)*.17),bot=new T.Vector3(Math.cos(a)*.275,.0,Math.sin(a)*.275),dir=top.clone().sub(bot),len=dir.length(),n=dir.clone().normalize(),q=new T.Quaternion().setFromUnitVectors(Y,n);
  const leg=new T.Mesh(legG(len),mE);leg.position.copy(bot);leg.quaternion.copy(q);g.add(leg);
  const fer=new T.Mesh(new T.CylinderGeometry(.0125,.0105,.034,16),mBr);fer.position.copy(bot).addScaledVector(n,.017);fer.quaternion.copy(q);g.add(fer);
  const t=(.2-.0)/(.52),p=bot.clone().lerp(top,t+.011),col=new T.Mesh(new T.TorusGeometry(.0205,.0036,8,20),mBr);col.position.copy(p);col.quaternion.copy(q);col.rotateX(Math.PI/2);g.add(col)}
 return g}

/* ---------- yerleşim ---------- */
const root=new T.Group();S.add(root);
const place=(o,x,z,ry)=>{o.position.set(x,0,z);o.rotation.y=ry||0;root.add(o);return o};
const minZ=o=>{o.updateMatrixWorld(true);let m=1e9;const v=new T.Vector3();o.traverse(c=>{if(c.isMesh&&!c.isInstancedMesh){const p=c.geometry.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(c.matrixWorld);if(v.z<m)m=v.z}}});return m};
const CP=[];
[TX-CHX,TX+CHX].forEach(x=>{const c=chair();c.scale.setScalar(CHS);let z=CZ0,ry;for(let k=0;k<4;k++){ry=Math.atan2(FOCUS[0]-x,FOCUS[1]-z);place(c,x,z,ry);z+=WALLZ+GAP-minZ(c)}ry=Math.atan2(FOCUS[0]-x,FOCUS[1]-z);place(c,x,z,ry);(window.__seatInfo=window.__seatInfo||[]).push({x,z,ry});CP.push([x,z]);W.push({x1:x-.64,x2:x+.64,z1:z-.58,z2:z+.58})});
TZ=(CP[0][1]+CP[1][1])/2+.08;
place(table(),TX,TZ,0);W.push({x1:TX-.3,x2:TX+.3,z1:TZ-.3,z2:TZ+.3});
{const st=mkc(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,6,64,64,62);r.addColorStop(0,'rgba(12,4,0,.62)');r.addColorStop(.55,'rgba(12,4,0,.28)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
 const sm=new T.MeshBasicMaterial({map:tex(st,false),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 [[CP[0][0],CP[0][1]+.05,1.75],[CP[1][0],CP[1][1]+.05,1.75],[TX,TZ,.85]].forEach(a=>{const m=new T.Mesh(new T.PlaneGeometry(a[2],a[2]),sm);m.rotation.x=-Math.PI/2;m.position.set(a[0],.022,a[1]);root.add(m)})}

/* ---------- ince cam vazoda güller ---------- */
{const TOP=.576,MY=TOP+.342,V3=(x,y,z)=>new T.Vector3(x,y,z),Y3=V3(0,1,0);
 const qFrom=d=>new T.Quaternion().setFromUnitVectors(Y3,d.clone().normalize()),qE=(rx,ry)=>new T.Quaternion().setFromEuler(new T.Euler(rx,ry,0,'YXZ'));
 const vase=new T.Mesh(new T.LatheGeometry([[0,0],[.028,0],[.034,.01],[.037,.06],[.034,.14],[.024,.22],[.019,.275],[.019,.31],[.026,.336],[.029,.342],[.025,.341],[.017,.31],[.017,.275],[.022,.22],[.031,.14],[.034,.06],[.031,.014],[0,.014]].map(a=>new T.Vector2(a[0],a[1])),72),new T.MeshPhysicalMaterial({color:'#dcefee',roughness:.04,clearcoat:1,clearcoatRoughness:.03,transparent:true,opacity:.3,side:2,depthWrite:false}));vase.position.set(TX,TOP,TZ);vase.renderOrder=2;root.add(vase);
 const wat=new T.Mesh(new T.CylinderGeometry(.0235,.03,.19,40),new T.MeshStandardMaterial({color:'#bfe3ea',roughness:.05,transparent:true,opacity:.4,depthWrite:false}));wat.position.set(TX,TOP+.109,TZ);wat.renderOrder=1;root.add(wat);
 const pc=mkc(128,128,(g,w,h)=>{const gr=g.createLinearGradient(0,h,0,0);gr.addColorStop(0,'#b9aea6');gr.addColorStop(.4,'#ffffff');gr.addColorStop(1,'#f6ece8');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<16;i++){g.strokeStyle='rgba(90,30,40,.14)';g.lineWidth=1;g.beginPath();g.moveTo(w/2,h);g.quadraticCurveTo(w/2+(i/15-.5)*w*.5,h*.5,(i/15)*w,0);g.stroke()}});
 const lc=mkc(128,256,(g,w,h)=>{const gr=g.createLinearGradient(0,h,0,0);gr.addColorStop(0,'#24542b');gr.addColorStop(1,'#4f8c40');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='rgba(190,225,160,.65)';g.lineWidth=3;g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2,0);g.stroke();g.lineWidth=1.3;for(let i=1;i<9;i++){const y=h-i*h/9;[-1,1].forEach(s=>{g.beginPath();g.moveTo(w/2,y);g.lineTo(w/2+s*w*.42,y-h*.1);g.stroke()})}});
 const pg=new T.PlaneGeometry(1,1,4,6);pg.translate(0,.5,0);{const p=pg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),wp=Math.sin(Math.PI*Math.pow(Math.max(0,Math.min(1,y)),.62))*.9+.14,xx=x*wp*1.2;p.setX(i,xx);p.setZ(i,-2.2*xx*xx+.35*y*y*y)}pg.computeVertexNormals()}
 const lg=new T.PlaneGeometry(1,1,2,8);lg.translate(0,.5,0);{const p=lg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),wp=Math.sin(Math.PI*Math.pow(Math.max(0,Math.min(1,y)),.8))*.95+.04,xx=x*wp*.85;p.setX(i,xx);p.setZ(i,Math.abs(xx)*.5-y*y*.14)}lg.computeVertexNormals()}
 const heads=[[0,.19,0,.03],[.05,.145,.012,.029],[-.05,.15,-.012,.029],[.012,.115,.05,.027],[-.018,.11,-.048,.028],[.075,.075,-.02,.026],[-.078,.08,.028,.026]];
 const layers=[[3,.06,.34],[3,.2,.46],[4,.38,.58],[5,.6,.7],[6,.82,.82],[7,1.05,.92],[8,1.3,1.0]];
 const petals=[],greens=[],stemM=new T.MeshStandardMaterial({color:'#3a6428',roughness:.65});
 heads.forEach((h,i)=>{const cx=TX+h[0],cy=MY+h[1],cz=TZ+h[2],dir=V3(h[0]*1.6,h[1]+.05,h[2]*1.6).normalize(),qU=qFrom(dir),S=h[3];
  const base=new T.Color().setHSL([.995,.0,.985,.01,.99,.0,.975][i],.78+rnd()*.15,.3+rnd()*.07);
  layers.forEach((L,li)=>{for(let k=0;k<L[0];k++){const q=qU.clone().multiply(qE(L[1]+rnd()*.08,k/L[0]*6.283+li*.8+rnd()*.2)),sc=S*L[2]*(.92+rnd()*.16);
   petals.push([new T.Matrix4().compose(V3(cx,cy,cz),q,V3(sc*1.2,sc*1.45,sc)),base.clone().multiplyScalar(.75+li*.06+rnd()*.05)])}});
  for(let k=0;k<5;k++)greens.push([new T.Matrix4().compose(V3(cx-dir.x*.004,cy-dir.y*.004,cz-dir.z*.004),qU.clone().multiply(qE(2.5,k/5*6.283+rnd()*.3)),V3(.011,.028,.011)),new T.Color().setHSL(.3,.45,.3)]);
  const cv=new T.CatmullRomCurve3([V3(TX+h[0]*.12,TOP+.04,TZ+h[2]*.12),V3(TX+h[0]*.05,MY-.01,TZ+h[2]*.05),V3(TX+h[0]*.6,MY+h[1]*.5,TZ+h[2]*.6),V3(cx-dir.x*.012,cy-dir.y*.012,cz-dir.z*.012)]);
  root.add(new T.Mesh(new T.TubeGeometry(cv,32,.0022,6,false),stemM));
  [.74,.86].forEach((u,j)=>{const p=cv.getPointAt(u),t=cv.getTangentAt(u),sd=new T.Vector3().crossVectors(t,Y3);if(sd.lengthSq()<1e-4)sd.set(1,0,0);sd.normalize().multiplyScalar(j?1:-1);
   const ld=t.clone().multiplyScalar(.4).addScaledVector(sd,.85).addScaledVector(Y3,.1),sc=.034+rnd()*.012;
   greens.push([new T.Matrix4().compose(p,qFrom(ld).multiply(qE(0,rnd()*6.283)),V3(sc*.9,sc*1.3,sc)),new T.Color().setHSL(.3+rnd()*.04,.4,.26+rnd()*.1)])})});
 const pm=new T.InstancedMesh(pg,new T.MeshStandardMaterial({map:tex(pc,true),side:2,roughness:.5}),petals.length);
 petals.forEach((p,i)=>{pm.setMatrixAt(i,p[0]);pm.setColorAt(i,p[1])});pm.frustumCulled=false;root.add(pm);
 const lm=new T.InstancedMesh(lg,new T.MeshStandardMaterial({map:tex(lc,true),side:2,roughness:.5}),greens.length);
 greens.forEach((p,i)=>{lm.setMatrixAt(i,p[0]);lm.setColorAt(i,p[1])});lm.frustumCulled=false;root.add(lm);{const fs=new T.Sphere(new T.Vector3(TX,(TOP+MY)/2+.15,TZ),.8),r=window.__chands||(window.__chands=[]);r.push({g:pm,s:fs});r.push({g:lm,s:fs})}}

/* ---------- yuvarlak halı (görsel yüklenebilir) ---------- */
function rugBase(){return mkc(1024,1024,(g,w,h)=>{g.translate(512,512);
 const ring=(r0,r1,c)=>{g.beginPath();g.arc(0,0,r1,0,6.2832);g.arc(0,0,r0,0,6.2832,true);g.fillStyle=c;g.fill('evenodd')};
 g.fillStyle='#4a1219';g.beginPath();g.arc(0,0,512,0,6.2832);g.fill();
 ring(486,512,'#d9cbaa');ring(470,486,'#2a1f1a');ring(452,470,'#b08a3e');ring(372,452,'#1f2a3a');ring(362,372,'#b08a3e');
 for(let i=0;i<24;i++){g.save();g.rotate(i*Math.PI/12);g.translate(0,-412);g.fillStyle='#d9cbaa';g.beginPath();g.moveTo(0,-26);g.lineTo(15,0);g.lineTo(0,26);g.lineTo(-15,0);g.closePath();g.fill();g.fillStyle='#6b2028';g.beginPath();g.arc(0,0,6,0,6.2832);g.fill();g.restore()}
 ring(0,362,'#6b2028');
 g.strokeStyle='#b08a3e';g.lineWidth=5;g.beginPath();for(let a=0;a<=360;a++){const t=a*Math.PI/180,r=330+Math.sin(t*16)*16;a?g.lineTo(Math.cos(t)*r,Math.sin(t)*r):g.moveTo(Math.cos(t)*r,Math.sin(t)*r)}g.stroke();
 for(let i=0;i<16;i++){g.save();g.rotate(i*Math.PI/8);g.translate(0,-262);g.fillStyle='#d9cbaa';g.beginPath();g.ellipse(0,0,24,46,0,0,6.2832);g.fill();g.fillStyle='#1f2a3a';g.beginPath();g.ellipse(0,0,15,32,0,0,6.2832);g.fill();g.fillStyle='#b08a3e';g.beginPath();g.ellipse(0,0,6,16,0,0,6.2832);g.fill();g.restore()}
 for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4+Math.PI/8);g.translate(0,-168);g.fillStyle='#b08a3e';g.beginPath();g.moveTo(0,-40);g.lineTo(22,0);g.lineTo(0,40);g.lineTo(-22,0);g.closePath();g.fill();g.fillStyle='#4a1219';g.beginPath();g.moveTo(0,-26);g.lineTo(13,0);g.lineTo(0,26);g.lineTo(-13,0);g.closePath();g.fill();g.restore()}
 ring(0,112,'#1f2a3a');ring(0,98,'#b08a3e');ring(0,90,'#6b2028');
 g.fillStyle='#d9cbaa';g.beginPath();for(let i=0;i<32;i++){const r=i%2?38:82,a=i*Math.PI/16;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();
 g.fillStyle='#b08a3e';g.beginPath();g.arc(0,0,26,0,6.2832);g.fill();g.fillStyle='#4a1219';g.beginPath();g.arc(0,0,12,0,6.2832);g.fill();
 g.translate(-512,-512);for(let i=0;i<30000;i++){g.fillStyle=rnd()<.5?'rgba(255,230,190,.05)':'rgba(10,0,0,.055)';g.fillRect(rnd()*1024,rnd()*1024,1.5,1.5)}})}
const rugDefault=()=>mkc(1024,1024,(g,w,h)=>{g.drawImage(rugBase(),0,0);
 for(let i=0;i<46;i++){const x=rnd()*w,y=rnd()*h,r=75+rnd()*175,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rnd()<.5?'rgba(255,220,170,.05)':'rgba(30,5,10,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
 for(let i=0;i<5000;i++){const x=rnd()*w,y=rnd()*h,a=rnd()*6.283,L=3+rnd()*7;g.strokeStyle=rnd()<.5?'rgba(255,235,200,.05)':'rgba(15,0,0,.06)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke()}});
const weaveT=tex(mkc(1024,1024,(g,w,h)=>{g.fillStyle='#707070';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3){const dx=x-512,dy=y-512;if(dx*dx+dy*dy>515*515)continue;const v=128+(rnd()*60|0)+(((x+y)/3)%2?12:-12);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,2,2)}}),false);
const rugTop=new T.MeshStandardMaterial({roughness:.96,metalness:0,bumpMap:weaveT,bumpScale:.6,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const rugSide=new T.MeshStandardMaterial({color:'#4a2a1c',roughness:1}),rugBot=new T.MeshBasicMaterial({color:'#000'});
const rug=new T.Mesh(new T.CylinderGeometry(RR,RR,.02,160,1),[rugSide,rugTop,rugBot]);rug.position.set(RX,.01,RZ);root.add(rug);
{const V=(x,y,z)=>new T.Vector3(x,y,z),NG=172,sg=new T.TubeGeometry(new T.QuadraticBezierCurve3(V(0,.012,0),V(.07,.004,.012),V(.125,.0035,-.008)),5,.0022,4,false);
 const fm=new T.InstancedMesh(sg,new T.MeshStandardMaterial({color:'#ffffff',roughness:.92}),NG*4),d=new T.Object3D(),col=new T.Color();let n=0;
 for(let i=0;i<NG;i++){const a0=i/NG*6.2832;for(let k=0;k<4;k++){const a=a0+(k-1.5)*.0035+(rnd()-.5)*.004;
  d.position.set(RX+Math.cos(a)*(RR-.012),0,RZ+Math.sin(a)*(RR-.012));d.rotation.set(0,-a+(rnd()-.5)*.28,0);d.scale.set(.8+rnd()*.35,1,1+(rnd()-.5)*.6);d.updateMatrix();fm.setMatrixAt(n,d.matrix);fm.setColorAt(n,col.setHSL(.1,.28+rnd()*.14,.64+rnd()*.14));n++}}
 fm.frustumCulled=false;root.add(fm);(window.__chands||(window.__chands=[])).push({g:fm,s:new T.Sphere(new T.Vector3(RX,.05,RZ),RR+.4)});
 const bd=new T.Mesh(new T.TorusGeometry(RR-.004,.0075,8,200),new T.MeshStandardMaterial({color:'#bfae88',roughness:.92}));bd.rotation.x=-Math.PI/2;bd.position.set(RX,.012,RZ);root.add(bd)}
function setRug(c){const t=new T.CanvasTexture(c);csFix(t);t.anisotropy=8;if(rugTop.map)rugTop.map.dispose();rugTop.map=t;rugTop.needsUpdate=true}
function applyRug(){try{setRug(rugDefault())}catch(e){setRug(rugDefault())}}
applyRug();

/* ---------- koltukların arkasında tablo (lambri çıtasından yukarıda, daha kısa) ---------- */
{const PW=1.9,PH=.85,MW=.055,FW=.1,FX=5.55,ZW=.15,H2=PH+2*(MW+FW),FY=1.40+H2/2;
 
 const CW=1536,CH=688;const FG=new T.Group();root.add(FG);window.__frameG=FG;
 const paintDefault=()=>mkc(CW,CH,(g,w,h)=>{
  let s=g.createLinearGradient(0,0,0,h*.62);s.addColorStop(0,'#2a475c');s.addColorStop(.55,'#d98f6a');s.addColorStop(1,'#f3cf93');g.fillStyle=s;g.fillRect(0,0,w,h);
  const sx=w*.66,sy=h*.46,sun=g.createRadialGradient(sx,sy,8,sx,sy,200);sun.addColorStop(0,'rgba(255,242,205,1)');sun.addColorStop(.25,'rgba(255,212,150,.8)');sun.addColorStop(1,'rgba(255,200,140,0)');g.fillStyle=sun;g.fillRect(0,0,w,h);
  for(let i=0;i<14;i++){g.fillStyle=`rgba(255,${200+rnd()*40|0},${170+rnd()*40|0},.10)`;g.beginPath();g.ellipse(rnd()*w,h*(.1+rnd()*.3),120+rnd()*220,8+rnd()*14,0,0,6.283);g.fill()}
  [['#6c5a78',.52,40],['#4d4a6b',.58,32],['#2f3a4f',.64,24]].forEach((L,k)=>{g.fillStyle=L[0];g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=16)g.lineTo(x,h*L[1]+Math.sin(x*.005+k*2)*L[2]+Math.sin(x*.02+k)*L[2]*.3);g.lineTo(w,h);g.closePath();g.fill()});
  const f=g.createLinearGradient(0,h*.72,0,h);f.addColorStop(0,'#8a6a2f');f.addColorStop(1,'#3b2a12');g.fillStyle=f;g.fillRect(0,h*.72,w,h);
  for(let i=0;i<4200;i++){const x=rnd()*w,y=rnd()*h,c=y>h*.72?(rnd()<.5?'rgba(230,180,90,.22)':'rgba(40,25,8,.22)'):(rnd()<.5?'rgba(255,225,180,.07)':'rgba(30,30,60,.07)'),L=18+rnd()*50;g.strokeStyle=c;g.lineWidth=5+rnd()*6;g.beginPath();g.moveTo(x,y);g.lineTo(x+L,y-L*.12);g.stroke()}
  const vg=g.createRadialGradient(w/2,h/2,h*.4,w/2,h/2,w*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,8,0,.35)');g.fillStyle=vg;g.fillRect(0,0,w,h)});
 const pMat=new T.MeshPhysicalMaterial({roughness:.55,clearcoat:.12,clearcoatRoughness:.6})/* v226: ince dokuma kabartması uzaktan karıncalanıyordu, kaldırıldı */;
 const setPic=c=>{const t=new T.CanvasTexture(c);csFix(t);t.anisotropy=16;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;if(pMat.map)pMat.map.dispose();pMat.map=t;pMat.needsUpdate=true};
 const picEl=im=>setPic(mkc(CW,CH,(g,w,h)=>{const k=Math.max(w/im.width,h/im.height);g.imageSmoothingQuality='high';g.drawImage(im,(w-im.width*k)/2,(h-im.height*k)/2,im.width*k,im.height*k)}));
 const bx=(w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);FG.add(o);return o};
 
 const mat=new T.MeshStandardMaterial({color:'#e9e0cc',roughness:.9});
 const mp=new T.Mesh(new T.PlaneGeometry(PW+2*MW,PH+2*MW),mat);mp.position.set(FX,FY,ZW+.012);FG.add(mp);
 const cp=new T.Mesh(new T.PlaneGeometry(PW,PH),pMat);cp.position.set(FX,FY,ZW+.016);FG.add(cp);
 CERCEVE(FG,PW+2*MW,PH+2*MW,.46,FX,FY,ZW);
 const top=FY+H2/2;
 const pl=new T.PointLight('#ffe0b0',.32,4.5,2);pl.position.set(FX,top+.1,ZW+.5);S.add(pl);LS.push([pl,.32]);
 window.__applyPic=()=>setPic(D.rpicBekle&&!D.rpicEl?bosTuval(CW,CH):paintDefault());PORT.lounge=el=>el?picEl(el):setPic(paintDefault());
 window.__applyPic();
}

{const rs=mkc(256,256,(g,w,h)=>{const r=g.createRadialGradient(128,128,96,128,128,126);r.addColorStop(0,'rgba(10,3,0,.5)');r.addColorStop(.6,'rgba(10,3,0,.2)');r.addColorStop(1,'rgba(10,3,0,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
 const rm=new T.Mesh(new T.PlaneGeometry(2*RR+.7,2*RR+.7),new T.MeshBasicMaterial({map:tex(rs,false),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));rm.rotation.x=-Math.PI/2;rm.position.set(RX,.006,RZ);root.add(rm)}
const lt=new T.PointLight('#ffe3bd',.28,5.5,2);lt.position.set(RX,2.7,RZ-.4);S.add(lt);LS.push([lt,.28]);
})();

/* ===== OTURMA & PROJEKSİYON SEANSI v3 ===== */
if(performance.now()-__nt>40)await __nefes(0.908);(function(){try{
const SEATS=window.__seatInfo||[],FG=window.__frameG;if(!FG||SEATS.length<2)return;
const PI=Math.PI,V3=T.Vector3,FX=5.55,ZW=.15,H2=.85+2*(.055+.1),W2=1.9+2*(.055+.1),FY=1.40+H2/2;
const SX=4.95,SZ=9.79,SW=4.9,SH=SW*9/16,STOP=5.0,LIFT=1.45,TE=29;
const cl=x=>Math.max(0,Math.min(1,x)),sm=t=>t*t*t*(t*(t*6-15)+10),ph=(a,b,t)=>sm(cl((t-a)/(b-a)));
const G=new T.Group();S.add(G);window.__hareketli=[FG,G];/* v240: tablo ve projektör düzeneği: duran parçalarla birleştirilmez */
const brass=new T.MeshStandardMaterial({color:'#b8923a',roughness:.35,metalness:.8}),dark=new T.MeshStandardMaterial({color:'#1b1411',roughness:.55,metalness:.35}),wood=new T.MeshStandardMaterial({color:'#3a2314',roughness:.6,metalness:.05}),shelfM=new T.MeshStandardMaterial({color:'#4a2c18',roughness:.5,metalness:.05}),
 gun=new T.MeshStandardMaterial({color:'#2b2622',roughness:.5,metalness:.45}),chrome=new T.MeshStandardMaterial({color:'#a39c8e',roughness:.25,metalness:.9}),film=new T.MeshStandardMaterial({color:'#0d0b0a',roughness:.4,metalness:.1});
const add=(geo,m,x,y,z,par)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);(par||G).add(o);return o};
const B=(w,h,d)=>new T.BoxGeometry(w,h,d),Cy=(r,l,n)=>new T.CylinderGeometry(r,r,l,n||16),Sp=r=>new T.SphereGeometry(r,16,12);
/* spot ışığı: eski duvara dayalı kolları sök, çerçevenin üstünden çıkıntıyla bağla (çerçeveyle birlikte yükselir) */
{const pl=S.children.find(o=>o.isPointLight&&Math.abs(o.position.x-FX)<.01&&Math.abs(o.position.z-.65)<.03&&o.position.y>2.4&&o.position.y<3);if(pl)FG.attach(pl)}
{const top=FY+H2/2,lampM=new T.MeshStandardMaterial({color:'#fff2cf',emissive:'#ffd48a',emissiveIntensity:.9,roughness:.4}),zl=ZW+.2,yl=top+.12;
 [-1,1].forEach(s=>{const x=FX+s*.36;add(B(.05,.012,.06),brass,x,top+.006,ZW+.04,FG);add(Cy(.008,.108,12),brass,x,top+.066,ZW+.04,FG);add(Sp(.013),brass,x,yl,ZW+.04,FG);add(B(.014,.014,.17),brass,x,yl,(ZW+.04+zl)/2,FG);add(Sp(.012),brass,x,yl,zl,FG)});
 add(B(.9,.03,.05),brass,FX,yl,zl,FG);add(B(.9,.008,.058),brass,FX,yl-.017,zl+.004,FG);add(B(.82,.006,.034),lampM,FX,yl-.022,zl+.004,FG);[-1,1].forEach(s=>add(Sp(.017),brass,FX+s*.45,yl,zl,FG))}
/* v243: parçaları malzemesine göre tek örgüde toplayan küçük yardımcı (çok detay, az çizim) */
const TOP=()=>{const L=new Map(),D=new T.Object3D();return{ek(g,m,x,y,z,rx,ry,rz){D.position.set(x,y,z);D.rotation.set(rx||0,ry||0,rz||0);D.scale.set(1,1,1);D.updateMatrix();const q=g.index?g.toNonIndexed():g.clone();q.applyMatrix4(D.matrix);(L.get(m)||L.set(m,[]).get(m)).push(q)},
 bitir(par){L.forEach((a,m)=>{let n=0;a.forEach(q=>n+=q.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3);let k=0;a.forEach(q=>{P.set(q.attributes.position.array,k);N.set(q.attributes.normal.array,k);k+=q.attributes.position.count*3});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));par.add(new T.Mesh(g,m))})}}};
/* v243: tablo duvardan 2 cm önde, yalnız dış raylara bağlı kayar; oyuğun pirinç dudağına değmez */
const ZK=.02;FG.position.z=ZK;
const RX=W2/2+.05,RZ=.205;
/* v244: eski sade ray: ince pirinç çubuk, iki uçta top, üç ayak, her yanda tek tutucu; yalnız daha yuvarlak ve temiz işçilik */
{const K=TOP(),F=TOP();[-1,1].forEach(s=>{const x=FX+s*RX;
 K.ek(Cy(.012,3.1,28),brass,x,2.85,RZ);[1.3,4.4].forEach(y=>K.ek(new T.SphereGeometry(.021,28,20),brass,x,y,RZ));
 [1.6,2.6,3.6].forEach(y=>{K.ek(Cy(.019,.008,28),brass,x,y,.154,PI/2);K.ek(Cy(.0055,.05,16),brass,x,y,.18,PI/2)});
 /* tutucu: çubuğu saran, arkası açık bilezik (ayaklara değmeden geçer) + çerçeveye kısa kol */
 const h=new T.Shape();h.absarc(0,0,.02,PI/2+.5,PI*2.5-.5,false);h.absarc(0,0,.0135,PI*2.5-.5,PI/2+.5,true);h.closePath();
 const g=new T.ExtrudeGeometry(h,{depth:.15,bevelEnabled:true,bevelSize:.0015,bevelThickness:.003,bevelSegments:2,curveSegments:28});g.translate(0,0,-.075);g.rotateX(-PI/2);F.ek(g,brass,x,FY,RZ-ZK);
 F.ek(B(.036,.05,.013),brass,FX+s*(RX-.036),FY,RZ-ZK)});K.bitir(G);
 /* tablonun arkası ile duvar arasındaki boşluğu kapatan ince kasa (dudağın dışından dolaşır) */
 [-1,1].forEach(s=>{F.ek(B(.014,1.17,.011),wood,FX+s*1.101,FY,.1645-ZK);F.ek(B(2.2,.014,.011),wood,FX,FY+s*.59,.1645-ZK)});F.bitir(FG)}
/* duvarın içini oy: niş duvarla aynı malzeme ve renkte */
const ox1=FX-W2/2+.03,ox2=FX+W2/2-.03,oy1=1.43,oy2=2.53,NB=-.12,NW=ox2-ox1,NH=oy2-oy1;
const wm=S.children.find(o=>o.isMesh&&o.geometry&&o.geometry.type==='BoxGeometry'&&Math.abs(o.geometry.parameters.width-19.25)<.01&&Math.abs(o.geometry.parameters.depth-.3)<.01&&Math.abs(o.position.z)<.01&&Math.abs(o.position.x-12.375)<.05);
if(wm){try{
 const og=wm.geometry,ou=og.attributes.uv,op=og.attributes.position;
 const fm=f0=>{const xs=[],ys=[];for(let k=f0;k<f0+4;k++){xs.push([op.getX(k),ou.getX(k)]);ys.push([op.getY(k),ou.getY(k)])}xs.sort((a,b)=>a[0]-b[0]);ys.sort((a,b)=>a[0]-b[0]);return{x0:xs[0][0],x1:xs[3][0],u0:xs[0][1],u1:xs[3][1],y0:ys[0][0],y1:ys[3][0],v0:ys[0][1],v1:ys[3][1]}};
 const F1=fm(16),F2=fm(20),su=(F1.u1-F1.u0)/(F1.x1-F1.x0),sv=(F1.v1-F1.v0)/(F1.y1-F1.y0);
 const piece=(x1,x2,y1,y2,z1,z2)=>{const g=B(x2-x1,y2-y1,z2-z1),p=g.attributes.position,u=g.attributes.uv,cx=(x1+x2)/2,cy=(y1+y2)/2,cz=(z1+z2)/2;
  for(let k=0;k<24;k++){const f=k>>2,wx=p.getX(k)+cx-wm.position.x,wy=p.getY(k)+cy-wm.position.y,wz=p.getZ(k)+cz-wm.position.z;let a,b;
   if(f===4||f===5){const F=f===4?F1:F2;a=F.u0+(wx-F.x0)/(F.x1-F.x0)*(F.u1-F.u0);b=F.v0+(wy-F.y0)/(F.y1-F.y0)*(F.v1-F.v0)}
   else if(f<2){a=F1.u0+wz*su;b=F1.v0+(wy-F1.y0)*sv}else{a=F1.u0+(wx-F1.x0)*su;b=F1.v0+wz*sv}
   u.setXY(k,a,b)}
  g.translate(cx,cy,cz);const m=new T.Mesh(g,wm.material);S.add(m);return m};
 const X0=2.9,X1=22,Y1=11.5;piece(2.74,X0,3.95,Y1,-.15,.15);
 piece(X0,ox1,0,Y1,-.15,.15);piece(ox2,X1,0,Y1,-.15,.15);piece(ox1,ox2,0,oy1,-.15,.15);piece(ox1,ox2,oy2,Y1,-.15,.15);piece(ox1,ox2,oy1,oy2,-.15,NB);
 wm.visible=false;
}catch(e){console.warn('niş açılamadı',e)}}
/* pirinç dudak, LED şerit ve yumuşak arka parıltı */
add(B(NW+.03,.016,.012),brass,FX,oy1,.149);add(B(NW+.03,.016,.012),brass,FX,oy2,.149);[-1,1].forEach(s=>add(B(.016,NH,.012),brass,FX+s*NW/2,(oy1+oy2)/2,.149));/* v243: dudak duvarla neredeyse aynı hizada */
const ledM=new T.MeshStandardMaterial({color:'#fff1d0',emissive:'#ffd9a0',emissiveIntensity:0,roughness:.4});add(B(NW-.2,.008,.018),ledM,FX,oy2-.012,.06);
const gc=document.createElement('canvas');gc.width=gc.height=128;{const g=gc.getContext('2d'),r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(255,214,150,.9)');r.addColorStop(.55,'rgba(255,190,120,.3)');r.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=r;g.fillRect(0,0,128,128)}
const glow=add(new T.PlaneGeometry(NW*.95,NH*1.25),new T.MeshBasicMaterial({map:new T.CanvasTexture(gc),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),FX,(oy1+oy2)/2+.1,NB+.012);
/* v243: basamak: daha geniş ve kalın raf + üst kademe, kemerli konsollar */
const SH0=1.66;
{const K=TOP(),y=1.6;K.ek(B(1.72,.05,.245),shelfM,FX,y,.012);K.ek(B(1.74,.012,.25),wood,FX,y+.025,.012);K.ek(B(1.74,.01,.008),brass,FX,y+.012,.1385);K.ek(B(1.74,.006,.008),brass,FX,y-.02,.1385);
 K.ek(B(.96,.03,.2),shelfM,FX,y+.046,-.002);K.ek(B(.97,.008,.205),wood,FX,y+.058,-.002);K.ek(B(.97,.006,.006),brass,FX,y+.052,.1);
 [-.68,-.23,.23,.68].forEach(d=>{K.ek(B(.05,.145,.05),wood,FX+d,1.5025,-.08);K.ek(B(.05,.03,.19),wood,FX+d,1.56,-.005);
  const q=new T.Shape();q.moveTo(0,0);q.lineTo(.13,0);q.quadraticCurveTo(.02,-.02,0,-.11);q.closePath();const g=new T.ExtrudeGeometry(q,{depth:.034,bevelEnabled:false,curveSegments:10});g.translate(0,0,-.017);g.rotateY(-PI/2);K.ek(g,wood,FX+d,1.545,-.055);
  K.ek(Sp(.012),brass,FX+d,1.56,.093)});K.bitir(G)}
/* v243: projektör baştan: yaklaşık iki kat büyük, yan yana iki büyük makaralı sinema projektörü. Derinliği oyuğun içinde kalır (arka -0,10, ön 0,14) */
const PJ=new T.Group();G.add(PJ);PJ.rotation.order='YXZ';const reels=[];const ledP=new T.MeshBasicMaterial({color:'#5a1410'});
{const K=TOP(),Y=SH0,k=(g,m,x,y,z,rx,ry,rz)=>K.ek(g,m,FX+x,Y+y,z,rx,ry,rz);
 [-1,1].forEach(s=>[-.075,.055].forEach(z=>{k(Cy(.018,.014,20),dark,s*.26,.007,z);k(Cy(.013,.022,20),brass,s*.26,.022,z)}));
 k(B(.62,.028,.185),gun,0,.046,-.008);k(B(.63,.006,.19),brass,0,.058,-.008);k(B(.63,.004,.19),brass,0,.034,-.008);
 /* gövde */k(B(.4,.2,.15),gun,0,.16,-.022);[.07,.25].forEach(y=>k(B(.406,.007,.156),brass,0,y,-.022));[-1,1].forEach(s=>[-.096,.052].forEach(z=>k(B(.008,.18,.008),brass,s*.199,.16,z)));
 k(B(.09,.12,.006),dark,-.145,.16,.055);k(B(.074,.022,.004),brass,-.145,.2,.059);for(let i=0;i<5;i++)k(B(.07,.005,.004),brass,-.145,.172-i*.013,.059);
 k(B(.09,.12,.006),dark,.145,.16,.055);[[.125,.19],[.165,.19]].forEach(([x,y])=>{k(Cy(.013,.012,24),chrome,x,y,.063,PI/2);k(Cy(.015,.004,24),brass,x,y,.0585,PI/2);k(B(.003,.018,.003),dark,x,y,.07)});
 [.12,.145].forEach(x=>{k(Cy(.005,.006,14),brass,x,.145,.06,PI/2);k(Cy(.0022,.016,10),chrome,x,.149,.067,PI/2-.5)});
 for(let i=0;i<8;i++)k(B(.2,.005,.01),dark,0,.262,-.08+i*.0165);
 /* lamba evi: soğutma halkalı silindir + baca */k(Cy(.066,.2,36),gun,-.275,.16,-.022);for(let i=0;i<7;i++)k(Cy(.071,.007,36),i%3?dark:brass,-.275,.082+i*.026,-.022);k(Cy(.05,.03,30),dark,-.275,.275,-.022);k(Cy(.058,.008,30),brass,-.275,.292,-.022);k(Cy(.03,.018,24),dark,-.275,.304,-.022);
 /* motor ve çevirme kolu */k(Cy(.052,.09,32),gun,.25,.135,-.022,0,0,PI/2);for(let i=0;i<4;i++)k(Cy(.055,.006,32),dark,.222+i*.018,.135,-.022,0,0,PI/2);k(Cy(.044,.012,30),brass,.3,.135,-.022,0,0,PI/2);k(Cy(.007,.03,12),chrome,.318,.135,-.022,0,0,PI/2);k(B(.007,.07,.012),chrome,.331,.16,-.022);k(Cy(.009,.03,14),wood,.348,.19,-.022,0,0,PI/2);
 /* makara kolları, film yolu ve silindircikler */const L=Math.hypot(.08,.2),a=Math.atan2(.08,.2);[-1,1].forEach(s=>{k(B(.026,L,.012),gun,s*.12,.35,-.05,0,0,-s*a);k(B(.008,L,.015),brass,s*.12,.35,-.05,0,0,-s*a);k(Cy(.014,.05,20),brass,s*.16,.45,-.034,PI/2);
  k(Cy(.013,.03,20),chrome,s*.055,.278,-.012,PI/2);k(Cy(.016,.004,20),brass,s*.055,.278,.004,PI/2);const f=Math.hypot(.014,.1);k(B(.0025,f,.02),film,s*.062,.332,-.012,0,0,-s*.14)});
 k(B(.11,.0025,.02),film,0,.291,-.012);k(B(.1,.03,.05),dark,0,.272,-.03);
 /* güç kablosu: rafın arkasından aşağı iner */k(new T.TubeGeometry(new T.CatmullRomCurve3([new V3(.28,.05,-.085),new V3(.36,.012,-.094),new V3(.5,-.028,-.096),new V3(.8,-.028,-.096)]),28,.0045,8),dark,0,0,0);K.bitir(G);
 add(Sp(.0065),ledP,FX+.17,Y+.145,.06)}
/* iki makara: yansıtma sırasında yavaşça döner */
{const R0=.125,sh=new T.Shape();sh.absarc(0,0,R0,0,PI*2,false);for(let i=0;i<5;i++){const a=i*2*PI/5+.3,h=new T.Path();h.absarc(Math.cos(a)*.074,Math.sin(a)*.074,.027,0,PI*2,true);sh.holes.push(h)}
 const fl=new T.ExtrudeGeometry(sh,{depth:.0025,bevelEnabled:false,curveSegments:28});fl.translate(0,0,-.00125);fl.rotateX(PI/2);
 [[-.16,-1,.1],[.16,1,.07]].forEach(([x,d,dol])=>{const o=new T.Group();o.position.set(FX+x,SH0+.45,-.012);o.rotation.x=PI/2;G.add(o);const sp=new T.Group();o.add(sp);const K=TOP();
  [-.015,.015].forEach(y=>{K.ek(fl,chrome,0,y,0);K.ek(new T.TorusGeometry(R0,.0028,8,56),chrome,0,y,0,PI/2)});K.ek(Cy(dol,.024,48),film,0,0,0);K.ek(Cy(.024,.042,28),brass,0,0,0);K.ek(Cy(.009,.05,16),chrome,0,0,0);
  for(let i=0;i<5;i++){const a=i*2*PI/5+.3+PI/5;[-.0185,.0185].forEach(y=>K.ek(Sp(.0035),brass,Math.cos(a)*.04,y,Math.sin(a)*.04))}K.bitir(sp);sp.userData.d=d;reels.push(sp)})}
/* mercek grubu: tek başına perdeye yönelir */
const lensM=new T.MeshBasicMaterial({color:'#222'});
{const K=TOP(),z=(R,h,m,p)=>K.ek(Cy(R,h,40),m,0,0,p,PI/2);z(.064,.018,gun,.006);z(.052,.03,chrome,.028);z(.058,.018,brass,.05);for(let i=0;i<24;i++){const a=i*PI/12;K.ek(B(.004,.004,.015),dark,Math.cos(a)*.058,Math.sin(a)*.058,.05,0,0,a)}z(.046,.014,chrome,.065);K.ek(new T.TorusGeometry(.044,.004,10,40),brass,0,0,.073);K.ek(new T.TorusGeometry(.034,.003,8,36),dark,0,0,.0735);K.bitir(PJ);const c=new T.Mesh(new T.CircleGeometry(.035,32),lensM);c.position.z=.0735;PJ.add(c)}
PJ.position.set(FX,SH0+.165,.054);
{const t=new V3(SX,STOP-SH/2,SZ),dx=t.x-PJ.position.x,dz=t.z-PJ.position.z,dy=t.y-PJ.position.y;PJ.rotation.y=Math.atan2(dx,dz);PJ.rotation.x=-Math.atan2(dy,Math.hypot(dx,dz))}
G.updateMatrixWorld(true);const A=PJ.localToWorld(new V3(0,0,.076)).toArray();
/* yumuşak ışık huzmesi: iç içe geçmiş katmanlar */
const ow=SW-.16,oh=SH-.1,y0=STOP-.04,zz=SZ-.02,cen=[SX,y0-oh/2,zz];
const Cn=[[-1,1],[1,1],[1,-1],[-1,-1]].map(c=>[SX+c[0]*ow/2,cen[1]+c[1]*oh/2,zz]);
const beams=[1,.985,.97,.95,.92].map(k=>{const cs=Cn.map(c=>[cen[0]+(c[0]-cen[0])*k,cen[1]+(c[1]-cen[1])*k,zz]);
 const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute([...A,...cs.flat()],3));bg.setAttribute('color',new T.Float32BufferAttribute([.9,.85,.7,...[0,0,0,0].flatMap(()=>[.22,.2,.16])],3));bg.setIndex([0,1,2,0,2,3,0,3,4,0,4,1]);
 const m=new T.Mesh(bg,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,toneMapped:false}));m.visible=false;m.frustumCulled=false;G.add(m);return m});
/* perde kutusu ve perde: duvarın boş kalan kısmında ortalı */
add(B(SW+.36,.15,.16),wood,SX,STOP+.075,SZ-.02);add(B(SW+.40,.014,.17),brass,SX,STOP+.004,SZ-.02);[-1,1].forEach(s=>{const c=add(Cy(.085,.17,24),brass,SX+s*(SW/2+.18),STOP+.075,SZ-.02);c.rotation.x=PI/2});
const SG=new T.Group();SG.position.set(SX,STOP,SZ);G.add(SG);
const sg=new T.PlaneGeometry(SW,SH);sg.translate(0,-SH/2,0);
const screenM=new T.MeshStandardMaterial({color:'#efeae0',roughness:.92,emissive:'#7d776c',emissiveIntensity:.4}),screen=new T.Mesh(sg,screenM);screen.rotation.y=PI;screen.visible=false;SG.add(screen);
const slat=add(B(SW+.04,.05,.045),brass,0,-.02,0,SG);slat.visible=false;
/* perdeyi saran yumuşak ışık halesi (projeksiyon ışığıyla aynı sıcak ton) */
const hc=document.createElement('canvas');hc.width=hc.height=128;{const g=hc.getContext('2d'),r=g.createRadialGradient(64,64,10,64,64,64);r.addColorStop(0,'rgba(255,226,176,.55)');r.addColorStop(.6,'rgba(255,214,150,.18)');r.addColorStop(1,'rgba(255,200,130,0)');g.fillStyle=r;g.fillRect(0,0,128,128)}
const halo=new T.Mesh(new T.PlaneGeometry(SW*1.35,SH*1.55),new T.MeshBasicMaterial({map:new T.CanvasTexture(hc),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));halo.rotation.y=PI;halo.position.set(0,-SH/2,-.012);halo.visible=false;SG.add(halo);
/* görsel: perdeyle inmez; ışık vurdukça saydamlıktan ve bulanıklıktan netleşir */
const og2=new T.PlaneGeometry(ow,oh);og2.translate(0,-oh/2,0);
const mkOv=z=>{const m=new T.MeshBasicMaterial({transparent:true,opacity:0,toneMapped:false,depthWrite:false}),o=new T.Mesh(og2,m);o.rotation.y=PI;o.position.set(0,-.04,z);o.visible=false;SG.add(o);return o};
const ov=mkOv(-.004),ovB=mkOv(-.0045),ovM=ov.material,ovBM=ovB.material;
function wrap(g,t,w){const out=[];let l='';String(t||'').split(/\s+/).forEach(s=>{const n=l?l+' '+s:s;if(g.measureText(n).width>w&&l){out.push(l);l=s}else l=n});if(l)out.push(l);return out}
function paint(){const c=document.createElement('canvas');c.width=1600;c.height=900;const g=c.getContext('2d');
 const bk=g.createLinearGradient(0,0,0,900);bk.addColorStop(0,'#1b0d11');bk.addColorStop(1,'#2d1418');g.fillStyle=bk;g.fillRect(0,0,1600,900);
 const rg=g.createRadialGradient(800,450,60,800,450,900);rg.addColorStop(0,'rgba(233,217,184,.14)');rg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=rg;g.fillRect(0,0,1600,900);
 g.strokeStyle='#e9d9b8';g.globalAlpha=.55;g.lineWidth=3;g.strokeRect(36,36,1528,828);g.lineWidth=1;g.strokeRect(54,54,1492,792);g.globalAlpha=1;
 g.textAlign='center';g.fillStyle='#e9d9b8';const F=(s,i)=>(i?'italic ':'')+'500 '+s+'px "Cormorant Garamond",Georgia,serif';
 g.font=F(36);g.fillText('◆   ◆   ◆',800,140);
 let fs=104;g.font=F(fs,1);const ttl=String((D&&D.wt)||'Hoş Geldiniz');while(g.measureText(ttl).width>1300&&fs>50){fs-=4;g.font=F(fs,1)}g.fillText(ttl,800,290);
 g.globalAlpha=.7;g.fillRect(560,335,480,2);g.globalAlpha=1;
 g.font=F(46);g.fillStyle='#f4ead4';const ls=wrap(g,(D&&D.wx)||'',1160).slice(0,6);ls.forEach((l,i)=>g.fillText(l,800,430+i*68));
 g.fillStyle='#d9b25a';g.font=F(30);try{g.letterSpacing='10px'}catch(e){}g.fillText(String((D&&D.title)||'').toLocaleUpperCase('tr'),800,800);
 const mk=cv=>{const t=new T.CanvasTexture(cv);try{csFix(t)}catch(e){t.encoding=T.sRGBEncoding}t.anisotropy=8;try{if(R.initTexture)R.initTexture(t)}catch(e){}return t};
 /* bulanık sürüm: küçültüp büyütme (her tarayıcıda çalışır) */
 const s1=document.createElement('canvas');s1.width=80;s1.height=45;const g1=s1.getContext('2d');g1.imageSmoothingQuality='high';g1.drawImage(c,0,0,80,45);
 const bl=document.createElement('canvas');bl.width=800;bl.height=450;const gb=bl.getContext('2d');gb.imageSmoothingQuality='high';gb.drawImage(s1,0,0,800,450);
 if(ovM.map)ovM.map.dispose();if(ovBM.map)ovBM.map.dispose();ovM.map=mk(c);ovBM.map=mk(bl);ovM.needsUpdate=ovBM.needsUpdate=true}
/* arayüz: tüm butonlar tek tip, saydam ve zarif */
const css=document.createElement('style');css.textContent='#sitq,#sitx{position:fixed;z-index:9998;font-family:Jost,system-ui,sans-serif;color:#efece6;opacity:0;pointer-events:none;transition:opacity 1s ease,transform 1s ease}#sitq.on,#sitx.on{opacity:1;pointer-events:auto}#sitq{left:50%;bottom:calc(190px + env(safe-area-inset-bottom,0px));transform:translate(-50%,14px);display:flex;flex-direction:column;align-items:center;gap:7px;padding:8px 11px 9px;border:1px solid rgba(233,217,184,.18);border-radius:2px;background:rgba(20,13,9,.14);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);white-space:nowrap}#sitq.on{transform:translate(-50%,0)}#sitq span{font:400 10.5px Jost,system-ui,sans-serif;letter-spacing:.2em;color:#efe3c6;padding-left:.2em;opacity:.9}#sitq .r{gap:6px}#sitq .sb{font-size:10px!important;letter-spacing:.2em!important;padding:4px 12px 4px 14px!important;border-color:rgba(233,217,184,.28)!important}#sitq .r{display:flex}#sitx{left:50%;bottom:calc(118px + env(safe-area-inset-bottom,0px));transform:translate(-50%,14px)}#sitx.on{transform:translate(-50%,0)}.sb{touch-action:manipulation;-webkit-tap-highlight-color:transparent}';document.head.appendChild(css);
const Q=document.createElement('div');Q.id='sitq';Q.className='bilgi';Q.innerHTML='<span>OTURMAK İSTER MİSİNİZ?</span><div class="r"><button class="sb" id="sity" type="button">EVET</button><button class="sb" id="sitn" type="button">HAYIR</button></div>';
const X=document.createElement('div');X.id='sitx';X.innerHTML='<button class="sb" id="sitend" type="button">GÖSTERİYİ BİTİRELİM</button>';document.body.append(Q,X);
const M=window.__sit={on:false,state:'idle',tm:0,no:false,cand:null};
const angOf=d=>[Math.atan2(d.x,-d.z),Math.asin(Math.max(-1,Math.min(1,d.y)))],mixA=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],yak=(r,y)=>r+(((y-r+PI)%(2*PI))+2*PI)%(2*PI)-PI;
const bind=(el,fn)=>{const h=e=>{e.preventDefault();e.stopPropagation();fn()};el.addEventListener('pointerup',h);el.addEventListener('click',h);['pointerdown','touchstart','mousedown'].forEach(n=>el.addEventListener(n,e=>e.stopPropagation(),{passive:true}))};
bind($('#sity'),()=>{if(M.state!=='idle'||!M.cand)return;start(M.cand)});bind($('#sitn'),()=>{M.no=true;M.qa=false;Q.classList.remove('on')});
const endShow=()=>{if(M.state==='in'||M.state==='hold'){M.state='out';X.classList.remove('on')}};bind($('#sitend'),endShow);
const pkey=()=>String((D&&D.wt)||'')+'|'+String((D&&D.wx)||'')+'|'+String((D&&D.title)||'');
/* ön ısıtma: ışık huzmesi, perde, halo ve yansıyan görselin shader/dokuları oturmadan ÖNCE hazırlanır */
function warm(){if(M.warmed)return;if(!M.w1){M.w1=1;try{paint();M.pk=pkey()}catch(e){}return}M.warmed=1;/* gölgelendiricileri yükleme ekranındaki parça parça derleme hazırlar (gizli parçalar da dahil); burada ayrıca bütün sahne derlenmez */}
function start(s){M.seat=s;M.E0=C.position.clone();M.a0=angOf(C.getWorldDirection(new V3()));M.yaw0=st.yaw;M.pitch0=st.pitch;M.fov0=C.fov;
 const f=new V3(Math.sin(s.ry),0,Math.cos(s.ry));M.fd=f;M.Es=new V3(s.x+f.x*.05,1.12,s.z+f.z*.05);/* v252: dönüş yönleri baştan bir kez seçilir, sahne boyunca değişmez */M.ya=yak(M.a0[0],angOf(_T.set(FX,FY,ZW).sub(M.Es).normalize())[0]);M.asc=angOf(new V3(SX,STOP-SH/2,SZ).sub(M.Es).normalize());
 M.asc[0]=yak(M.ya,M.asc[0]);
 const dd=Math.hypot(SZ-M.Es.z,SX-M.Es.x),hf=2*Math.atan(SW*1.3/2/dd),vf=2*Math.atan(Math.tan(hf/2)/(innerWidth/innerHeight))*180/PI;M.fw=M.fov0+16;M.fit=Math.min(88,Math.max(M.fw,vf));
 warm();warm();if(M.pk!==pkey()){paint();M.pk=pkey()}st.open=true;M.hs=0;$('#hud').style.display='none';$('#joy').style.display='none';M.qa=false;Q.classList.remove('on');M.tm=0;M.state='in';M.on=true}
function finish(){muzikDevam();M.cd=performance.now()+10000;M.on=false;M.state='idle';M.no=true;st.open=false;st.yaw=M.yaw0;st.pitch=M.pitch0;C.up.set(0,1,0);C.fov=M.fov0;C.updateProjectionMatrix();$('#hud').style.display='flex';$('#joy').style.display='block';
 FG.position.y=0;beams.forEach(b=>b.visible=false);screen.visible=false;slat.visible=false;halo.visible=false;ov.visible=ovB.visible=false;ledM.emissiveIntensity=0;glow.material.opacity=0;lensM.color.setRGB(.1,.1,.1);ledP.color.set('#5a1410');M.rn=0}
const _E=new V3(),_T=new V3(),_D=new V3();
function apply(tm,now){
 const lp=ph(7.0,12.5,tm);FG.position.y=LIFT*lp;
 const nl=ph(10.6,13.6,tm);ledM.emissiveIntensity=2.2*nl;glow.material.opacity=.55*nl;
 const lk=ph(13.0,15.0,tm);lensM.color.setRGB(.1+1.1*lk,.1+1.05*lk,.1+.9*lk);ledP.color.setRGB(.35+.65*lk,.08+.6*lk,.06+.3*lk);
 const sk=ph(15.5,19.5,tm);screen.visible=slat.visible=sk>.001;screen.scale.y=Math.max(.0001,sk);slat.position.y=-SH*sk-.025;
 const bk=ph(18.8,23.0,tm),fl=1+.03*Math.sin(now*.0016);beams.forEach(b=>{b.visible=bk>.001;b.material.opacity=.05*bk*fl});
 screenM.emissiveIntensity=.4+.45*bk;halo.visible=bk>.001;halo.material.opacity=.5*bk*fl;
 /* görsel ışık vurdukça belirir: önce bulanık/saydam, sonra netleşir */
 const iin=ph(20.0,25.0,tm),sh=ph(22.0,27.5,tm),fk=1+.012*Math.sin(now*.002);
 ovB.visible=iin>.003&&sh<.999;ovBM.opacity=iin*(1-sh)*.9*fk;ov.visible=sh>.003;ovM.opacity=sh*fk;
 const dn=M.rn?Math.min(now-M.rn,50):0;M.rn=now;M.ra=(M.ra||0)+dn*.0014*bk;reels.forEach(r=>{r.rotation.y=M.ra*r.userData.d});
 if(M.state!=='out')X.classList.toggle('on',M.state==='hold'&&(M.hs||0)>5);
 /* oturma hissi: yaklaş, öne eğil, çök, yaylan, geriye yaslan */
 const cik=M.state==='out',w=cik?_akis(tm/3.6):ph(0,2.4,tm),sd=cik?ph(.5,4.6,tm):ph(1.12,3.52,tm),f=M.fd,yl=cik?0:1;
 const E=_E.set(M.E0.x+(M.Es.x-M.E0.x)*w,M.E0.y+(M.Es.y-M.E0.y)*sd,M.E0.z+(M.Es.z-M.E0.z)*w);
 const fw=.06*Math.sin(PI*sd);E.x+=f.x*fw;E.z+=f.z*fw;
 if(yl){E.y-=.045*Math.sin(PI*cl((tm-2.32)/1.52));E.y+=.01*Math.sin(PI*w*5)*Math.sin(PI*w)*(1-sd)}E.y+=Math.sin(now*.0009)*.003*sd;
 const Tf=_T.set(FX,FY+.5*LIFT*lp,ZW).sub(E).normalize();const at=angOf(Tf);at[0]=yak(M.ya,at[0]);/* v252: bulunduğu bakıştan tabloya doğrudan, tek yönlü dönüş (önce bir yana sonra öbür yana savrulma yok) */let a=mixA(M.a0,at,_akis((tm-.1)/6.3));const dn2=_akis((tm-13)/4.3);/* v250: dönüş biraz daha uzun ve tepe hızı düşük */a=mixA(a,M.asc,dn2);if(yl)a[1]-=.05*Math.sin(PI*sd);
 const d=_D.set(Math.sin(a[0])*Math.cos(a[1]),Math.sin(a[1]),-Math.cos(a[0])*Math.cos(a[1])),r=.009*Math.sin(PI*sd);C.position.copy(E);C.up.set(Math.sin(r),Math.cos(r),0);C.lookAt(E.x+d.x*5,E.y+d.y*5,E.z+d.z*5);
 const fv=M.fov0+(M.fw-M.fov0)*ph(1.92,5.28,tm)+(M.fit-M.fw)*dn2;if(Math.abs(C.fov-fv)>.01){C.fov=fv;C.updateProjectionMatrix()}}
const _fr=new T.Frustum(),_pm=new T.Matrix4();function cullChands(){const a=window.__chands;if(!a)return;C.updateMatrixWorld();_pm.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse);_fr.setFromProjectionMatrix(_pm);for(let i=0;i<a.length;i++)a[i].g.visible=_fr.intersectsSphere(a[i].s)}
/* v239: gösterinin her bölümü kendi süresiyle akar; bölüm geçişinde hız yumuşakça değişir */
const HZ=[[6.7,3.84/OTURMA_SURE],[12.6,5.5/TABLO_KAYMA_SURE],[17.6,4.3/DONUS_SURE],[19.7,4/PERDE_ACILMA_SURE],[99,7.5/PROJEKSIYON_SURE]],
/* v252: kalkış kendi hızlarıyla akar; hız değişimleri kameranın durduğu anlara denk gelir */
HC=[[6.7,1],[12.6,1.08],[17.6,4.3/DONUS_SURE],[19.7,1.07],[99,1.15]];
const hizi=(tm,H=HZ)=>{let h=H[0][1];for(let i=0;i<H.length-1;i++)h+=(H[i+1][1]-H[i][1])*sm(cl((tm-H[i][0]+.3)/.6));return h};
window.__oturHazirla=()=>{warm();warm()};
window.__sitTick=function(dt0,now){try{cullChands()}catch(e){}/* v249: oturma sahnesi ekranın gerçek kare aralığıyla ilerler; ortalama süre, kare hızı değişince dönüşü hızlandırıp yavaşlatıyordu */const dt=M.on?Math.min(KARE.ak||dt0,.1):dt0;
 if(M.state==='idle'){const p=P.position;let best=null,bd=1e9;for(let i=0;i<SEATS.length;i++){const s=SEATS[i],q=Math.hypot(s.x-p.x,s.z-p.z);if(q<bd){bd=q;best=s}}
  if(bd>3.4)M.no=false;if(st.mode==='intro'||st.mode==='dolly'||bd<6)warm();const ok=st.mode==='play'&&!st.open&&!turntableState.cameraOverride&&!turntableState.cameraReturning&&p.z>.3&&Math.hypot(p.x-FX,p.z-2.5)<2.3&&!M.no;M.cand=best;if(M.qa!==ok&&(M.qa=ok,1))Q.classList.toggle('on',ok);return}
 if(M.state==='in'){M.tm=Math.min(TE,M.tm+dt*hizi(M.tm));if(M.tm>=TE)M.state='hold'}
 else if(M.state==='out'){const tm=M.tm;M.tm=Math.max(0,tm-dt*hizi(tm,HC));if(M.tm<=0){apply(0,now);finish();return}}
 if(M.state==='hold')M.hs=(M.hs||0)+dt;
 /* v250: projektör yanarken müziğe ara; kalkarken projektör sönünce devam */if(M.state==='out'){if(M.tm<12.6)muzikDevam()}else if(M.tm>12.5)muzikAraVer();
 apply(M.tm,now);
 /* perde üstündeki video: media/projection.js */if(opts.projection){const ac=M.state==='hold'&&M.tm>=27.5;if(ac||M.vid){M.vid=ac;opts.projection.tick(ac,ac?perdeKose():null)}}};
 const _pk=[0,1,2,3].map(()=>new V3());function perdeKose(){C.updateMatrixWorld();return _pk.map((v,i)=>{const s=i===0||i===3?1:-1,u=i<2?0:1;v.set(SX+s*ow/2,y0-u*oh,zz).project(C);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})}
}catch(e){console.warn('oturma seansı kurulamadı',e)}})();

/* ===== IŞIK BÜTÇESİ v2: kameraya yakın ışıklar açık kalır; geçişler yumuşak (fade), histerezisli, aktif ışık sayısı SABİT (shader yeniden derlenmez) ===== */
if(performance.now()-__nt>40)await __nefes(0.911);(function(){
const KP=16,KS=3,EX=2,cam=new T.Vector3(),v=new T.Vector3();let pts=[],sps=[],fr=0,lx=1e9,lz=1e9,ly=1e9,n0=-1,lt=performance.now();
const G={pts:{ord:[],frc:[],K:KP},sps:{ord:[],frc:[],K:KS}},saved=[];
const isSys=l=>l.userData.isVinylSystemLight||l===turntableState.lampLight||l===turntableState.lampPoolLight||l===turntableState.activeSlotSpot;
function collect(){pts=[];sps=[];S.traverse(o=>{if(o.isPointLight)pts.push(o);else if(o.isSpotLight&&o!==spot)sps.push(o)});n0=pts.length+sps.length;
 [pts,sps].forEach(a=>a.forEach(l=>{if(l.userData._cf===undefined){l.userData._cf=l.visible?1:0;l.userData._ct=l.userData._cf}}))}
const sirala=(a,b)=>a.userData._s-b.userData._s;
function plan(arr,g,hemen){const frc=g.frc,rest=g.ord;frc.length=rest.length=0;for(const l of arr)(isSys(l)?frc:rest).push(l);
 for(const l of rest){l.getWorldPosition(v);let s=v.distanceTo(cam)-.5*(l.distance||30);if(l.userData._ct===1)s-=3;
  /* v228: ana salon ışıkları müzenin ana bölümünde HEP yanar; salondayken öbür bölümlerin ışık seçimi de sabittir: yürüdükçe hiçbir şey sonradan yanmaz */
  const ana=Math.abs(cam.x)<62&&cam.z<27,sal=Math.abs(cam.x)<52&&cam.z<.6;if(l.userData.sabit===1)s=ana?-1e3:s+60;else if(sal)s=l.userData.sabit===2?-900:(v.z>.5&&v.z<10.5&&Math.abs(v.x)<12?-500-l.intensity*(l.distance||30):100+s);l.userData._s=s}rest.sort(sirala);
 const all=g.all||(g.all=[]);all.length=0;for(const l of frc){l.userData._ct=1;all.push(l)}/* v248: ışıklar topluca değil ikişer ikişer, öncekilerin geçişi bitince değişir: kapı eşiğinde parlama/sönme sıçraması olmaz */
 if(hemen){for(let i=0;i<rest.length;i++)rest[i].userData._ct=i<g.K?1:0}else{let mesgul=false,yan=0;for(const l of rest){const u=l.userData;if(u._ct===1)yan++;if(Math.abs(u._ct-u._cf)>.001)mesgul=true}
  if(!mesgul){let a=0,b=rest.length-1;for(let n=0;n<EX;n++){while(a<g.K&&a<rest.length&&rest[a].userData._ct===1)a++;if(a>=g.K||a>=rest.length)break;if(yan>=g.K){while(b>=g.K&&rest[b].userData._ct!==1)b--;if(b<g.K)break;rest[b].userData._ct=0;yan--}rest[a].userData._ct=1;yan++}}}
 for(const l of rest)all.push(l)}
function cull(force){cam.copy(C.position);const dx=cam.x-lx,dz=cam.z-lz,dy=cam.y-ly;
 if(!force&&(++fr%45)&&dx*dx+dz*dz+dy*dy<.25)return;fr=0;lx=cam.x;lz=cam.z;ly=cam.y;
 if(n0<0)collect();plan(pts,G.pts,force);plan(sps,G.sps,force)}
function apply(g,step){const all=g.all||(g.all=g.frc.concat(g.ord)),target=g.K+g.frc.length+EX;let vis=0,fading=0;
 for(const l of all){const u=l.userData;u._cf+=Math.sign(u._ct-u._cf)*Math.min(Math.abs(u._ct-u._cf),step);
  if(u._cf>.001){if(u._ct===0){if(++fading>EX)u._cf=0}}}
 for(const l of all){const u=l.userData;const on=u._cf>.001;l.visible=on;if(on)vis++}
 for(const l of g.ord){if(vis>=target)break;if(!l.visible){l.visible=true;vis++}}
 for(const l of all){const u=l.userData;if(l.visible&&u._cf<.999){saved.push(l,l.intensity);l.intensity*=u._cf}}}
const rr2=R.render;R.render=function(s,c){const now=performance.now(),dt=Math.min(.1,(now-lt)/1000);lt=now;cull(false);saved.length=0;apply(G.pts,dt*1.5);apply(G.sps,dt*2.2);
 const r=rr2.call(this,s,c);for(let i=0;i<saved.length;i+=2)saved[i].intensity=saved[i+1];return r};
collect();cull(true);
[pts,sps].forEach(a=>a.forEach(l=>{l.userData._cf=l.userData._ct}));
/* yükleme: ışıkların açık/kapalı durumu çizimdekiyle aynı hale getirilir; gölgelendiriciler doğru ışık sayısıyla bir kez derlenir */
window.__isikAyarla=()=>{cull(true);saved.length=0;apply(G.pts,1e9);apply(G.sps,1e9);for(let i=0;i<saved.length;i+=2)saved[i].intensity=saved[i+1];saved.length=0};
window.__recollect=function(){n0=-1;collect();cull(true);[pts,sps].forEach(a=>a.forEach(l=>{l.userData._cf=l.userData._ct}))};/* v184: sonradan eklenen koridor ışıkları da bütçeye girer */
})();

/* ===== GİRİŞ KAPISI: alt panel kabartması iki yüzde, kasa bandı ve tabela çıkıntılarının ahşabı (ahşap duvar kaplaması yok) ===== */
if(performance.now()-__nt>40)await __nefes(0.914);(function(){try{
const DOOR='#4a2c1b';
function grain(c,w,h,seed,wrap,k){let sd=seed;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const DK=a=>'rgba(20,8,2,'+a+')',LT=a=>'rgba(128,82,52,'+a+')';
 c.fillStyle=DOOR;c.fillRect(0,0,w,h);
 /* yıllık halka bantları: yumuşak, koyu-açık dengeli */
 for(let i=0;i<Math.round(70*k);i++){const bw=6+rnd()*40,bx=rnd()*w,a=.05+rnd()*.07,col=i%2?DK(a):LT(a);
  [0,-w,w].forEach(o=>{if(!wrap&&o)return;const gr=c.createLinearGradient(bx+o-bw,0,bx+o+bw,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,col);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(bx+o-bw,0,bw*2,h)})}
 /* damar çizgileri */
 for(let i=0;i<Math.round(1900*k);i++){const gx=rnd()*w,a=.06+rnd()*.16,ph=rnd()*6.2832,f=1+Math.floor(rnd()*3),am=.6+rnd()*2.8,lw=.4+rnd()*1.5,col=i%2?DK(a):LT(a),y0=wrap?0:rnd()*h*.9,ln=wrap?h:Math.min(h-y0,260+rnd()*h*.7);
  [0,-w,w].forEach(o=>{if(!wrap&&o)return;c.strokeStyle=col;c.lineWidth=lw;c.beginPath();for(let y=0;y<=ln;y+=20){const yy=y0+y,x=gx+o+Math.sin(ph+yy/h*6.2832*f)*am;y?c.lineTo(x,yy):c.moveTo(x,yy)}c.stroke()})}
 /* gözenekler */
 for(let i=0;i<Math.round(2600*k);i++){const px=rnd()*w,py=rnd()*h,l=2+rnd()*7;c.fillStyle=i%3?DK(.22):LT(.14);c.fillRect(px,py,.9+rnd()*.6,l)}}
const vtx=(()=>{const cw=document.createElement('canvas');cw.width=cw.height=512;grain(cw.getContext('2d'),512,512,23,true,.5);const t=new T.CanvasTexture(cw);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t})();
const opt={color:'#ffffff',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,roughness:.66,metalness:.05,envMapIntensity:.1};
const mat=new T.MeshStandardMaterial(Object.assign({map:vtx},opt));
/* pervaz ile duvar arasındaki 2 cm'lik krem yüzü pervaz rengiyle kapat (düz, çıkıntısız) */
{const m=new T.MeshStandardMaterial({color:DOOR,roughness:.66,metalness:.05,side:T.DoubleSide}),N=96;
 const pts=r=>{const a=[[-r,0]];for(let i=0;i<=N;i++){const t=Math.PI-Math.PI*i/N;a.push([r*Math.cos(t),2.05+r*Math.sin(t)])}a.push([r,0]);return a};
 const band=(A,za,B,zb)=>{const P=[],I=[];A.forEach((p,i)=>{P.push(p[0],p[1],za,B[i][0],B[i][1],zb);if(i){const k=2*i-2;I.push(k,k+1,k+2,k+1,k+3,k+2)}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();S.add(new T.Mesh(g,m))};
 band(pts(1.318),9.848,pts(1.318),9.874);band(pts(1.318),9.848,pts(1.338),9.848)}
/* kapı yanlarındaki alt panelleri dolduran, kapı renginde kabartma oyma */
{const m=new T.MeshStandardMaterial({color:DOOR,roughness:.56,metalness:.05}),SU=new T.SphereGeometry(1,20,14),GC={},gc=(k,f)=>GC[k]||(GC[k]=f());
 [[9.971,Math.PI],[10.029,0]].forEach(([FZ,FR])=>[-1,1].forEach(q=>{const g=new T.Group();g.position.set(q*1.01,.39,FZ);g.rotation.y=FR;S.add(g);
  const put=(geo,x,y,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
  const ring=(r,t,x,y)=>put(gc('r'+r+','+t,()=>new T.TorusGeometry(r,t,12,64)),x,y,.004),dome=(r,x,y)=>put(SU,x,y).scale.set(r,r,.7*r);
  const leaf=(x,y,a,l,w)=>{const o=put(SU,x+Math.cos(a)*l,y+Math.sin(a)*l,.001);o.scale.set(l,w,.016);o.rotation.z=a};
  /* köşeleri içe kıvrık çift çerçeve */
  const frame=(w,h,r,t)=>put(gc('f'+w+','+h+','+r+','+t,()=>{const P=[];[[w,h,Math.PI*1.5,Math.PI],[-w,h,Math.PI*2,Math.PI*1.5],[-w,-h,Math.PI*.5,0],[w,-h,Math.PI,Math.PI*.5]].forEach(c=>{for(let i=0;i<=12;i++){const a=c[2]+(c[3]-c[2])*i/12;P.push(new T.Vector3(c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),0))}});
   const path=new T.CurvePath();P.forEach((v,i)=>path.add(new T.LineCurve3(v,P[(i+1)%P.length])));return new T.TubeGeometry(path,480,t,10,true)}),0,0,.005);
  frame(.178,.298,.052,.012);frame(.153,.273,.048,.005);
  [-1,1].forEach(u=>[-1,1].forEach(v=>{ring(.02,.006,u*.178,v*.298);dome(.01,u*.178,v*.298)}));
  /* orta göbek: iç içe halkalar, yapraklar ve boncuklar */
  ring(.118,.011,0,0);ring(.096,.004,0,0);dome(.024,0,0);ring(.034,.005,0,0);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;leaf(Math.cos(a)*.036,Math.sin(a)*.036,a,.027,.013);dome(.007,Math.cos(a+Math.PI/8)*.078,Math.sin(a+Math.PI/8)*.078)}
  /* üstte ve altta yaprak demetleri */
  [-1,1].forEach(v=>{const y=v*.145,up=v*Math.PI/2;[-1.05,-.52,0,.52,1.05].forEach(d=>leaf(0,y,up+d,d?.033:.044,.011));dome(.017,0,y);ring(.024,.005,0,v*.245);dome(.011,0,v*.245);
   [-1,1].forEach(u=>dome(.009,u*.1,v*.2))})}))}
const matP=mat.clone();matP.polygonOffset=false;matP.side=T.FrontSide;
function woodify(m){m.updateWorldMatrix(true,false);const gg=m.geometry,Pp=gg.attributes.position,Nn=gg.attributes.normal;if(!Pp||!Nn)return;
 const uvA=new T.Float32BufferAttribute(new Float32Array(Pp.count*2),2),v=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3().getNormalMatrix(m.matrixWorld);
 for(let i=0;i<Pp.count;i++){v.fromBufferAttribute(Pp,i).applyMatrix4(m.matrixWorld);n.fromBufferAttribute(Nn,i).applyMatrix3(nm).normalize();
  const ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z);
  if(ay>.6)uvA.setXY(i,v.x/2,v.z/2);else{const sm=ax+az||1;uvA.setXY(i,(v.x*az+v.z*ax)/sm/2,v.y/2)}}
 gg.setAttribute('uv',uvA);m.material=matP}
{const portal=S.children.find(o=>o.userData&&o.userData.portal);
 if(portal){portal.updateMatrixWorld(true);const bb=new T.Box3();
  portal.traverse(o=>{if(!o.isMesh||!o.material||o.material.map)return;const c=o.material.color;if(!c||c.r*.3+c.g*.6+c.b*.1<.5)return;bb.setFromObject(o);if(bb.max.z>11.65)woodify(o)})}
 }
}catch(e){console.error('giriş kapısı:',e)}})();

/* ===== GİRİŞ DUVARI EKLERİ: koridor arkasındaki kırmızı tablonun kopyası + kenar çıtası renginde (#23150d) motifli yuvarlaklar ===== */
if(performance.now()-__nt>40)await __nefes(0.916);(function(){try{
const ZF=11.603;let nb=null,fr=null;
S.traverse(o=>{const g=o.geometry;if(!o.isMesh||!g||!g.parameters)return;
 if(g.type==='PlaneGeometry'&&Math.abs(o.position.z-25.93)<.03&&Math.abs(g.parameters.width-3.3)<.02)nb=o;
 else if(g.type==='BoxGeometry'&&Math.abs(o.position.z-25.97)<.03&&Math.abs(g.parameters.width-3.5)<.02)fr=o});
/* kırmızı tablo: aynı malzeme (yazı değişince birlikte güncellenir), aynı çerçeve oranı */
if(nb){const k=.788,cy=6.65,cz=ZF+.03;
 const f=new T.Mesh(new T.BoxGeometry(3.5*k,1.1*k,.06),fr?fr.material:new T.MeshStandardMaterial({color:'#452b17',roughness:.8}));f.position.set(0,cy,cz);S.add(f);
 const b=new T.Mesh(new T.PlaneGeometry(3.3*k,.97*k),nb.material);b.position.set(0,cy,cz+.04);S.add(b)}

}catch(e){console.error('duvar ekleri:',e)}})();

/* ===== ESERİ GENİŞ AÇIDAN GÖRME + BÜYÜK TABLO KARŞISINA OTURMA ===== */
if(performance.now()-__nt>40)await __nefes(0.919);(function(){const V3=T.Vector3,cl=x=>Math.max(0,Math.min(1,x)),sm=t=>t*t*t*(t*(t*6-15)+10),ph=(a,b,t)=>sm(cl((t-a)/(b-a)));
const box=(css)=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);z-index:9998;display:none;gap:10px;flex-direction:column;align-items:center;color:#efe3c6;font:13px Jost,sans-serif;letter-spacing:.17em;white-space:nowrap;'+css;document.body.append(d);return d};
const btn=(par,txt,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.className='sb';b.onclick=fn;b.onpointerdown=e=>e.stopPropagation();par.append(b);return b};
const BOT='bottom:calc(60px + env(safe-area-inset-bottom,0px));',vb=box(BOT),q=box('bottom:calc(190px + env(safe-area-inset-bottom,0px));'),up=box(BOT);
let md=null,t=0,dir=1,E0,Q0,F0,E1,Q1,F1,art=0,no=false,sdt=1/60;
const look=(e,at)=>{const m=new T.Matrix4().lookAt(e,at,new V3(0,1,0));return new T.Quaternion().setFromRotationMatrix(m)};
const fit=(w,d)=>Math.max(55,Math.min(92,2*Math.atan(w/2/d/(innerWidth/innerHeight))*180/Math.PI));
function begin(mode,e1,at,fov){md=mode;window.__viewing=1;t=0;dir=1;E0=C.position.clone();Q0=C.quaternion.clone();F0=C.fov;E1=e1;Q1=look(e1,at);F1=fov;st.open=true;$('#hud').style.display='none';$('#joy').style.display='none';q.style.display='none'}
window.__view=i=>{if(md)return;art=i;const a=arts[i],d=Math.abs(a.wx)>HX+.5?3.2:5.2;begin('view',new V3(a.wx+a.nx*d,2,a.wz+a.nz*d),new V3(a.wx,a.y,a.wz),fit(a.w+1,d))};
btn(vb,'DETAY',()=>openI(art));btn(vb,'GERİ DÖN',()=>{dir=-1;vb.style.display='none'});
q.id='soru2';q.classList.add('bilgi');const ask=document.createElement('span');ask.textContent='OTURMAK İSTER MİSİNİZ?';q.append(ask);const sr=document.createElement('div');sr.className='r';q.append(sr);
btn(sr,'EVET',()=>{if(!md)begin('sit',new V3(0,1.16,-38.94*H_SZ),new V3(0,3.5,-H_LEN*H_SZ),fit(8.3,8.7*H_SZ))});btn(sr,'HAYIR',()=>{no=true});
btn(up,'KALKALIM',()=>{dir=-1;up.style.display='none'});
const _Ex=new V3(),insp=$('#insp');
window.__extra=dt=>{const p=P.position,d=Math.hypot(p.x/1.5,p.z+38.94*H_SZ);if(d>2.6)no=false;
 if(!md){const g=(st.mode==='play'&&!st.open&&!no&&d<1.9&&p.z>-41.94*H_SZ)?'flex':'none';if(q.style.display!==g)q.style.display=g;return}
 st.open=!0;sdt+=(dt-sdt)*.08;const sit=md==='sit',T1=sit?5:1.8;t=Math.max(0,Math.min(T1,t+sdt*dir*(sit?3.1/OTURMA_SURE:1)));
 if(sit){const w=ph(0,3,t),sd=ph(1.4,4.4,t),E=_Ex.copy(E0).lerp(E1,w);E.y=E0.y+(E1.y-E0.y)*sd;
  /* öne eğil, çök, hafifçe yaylan, geriye yaslan */
  E.z-=.07*Math.sin(Math.PI*sd);E.y-=.05*Math.sin(Math.PI*cl((t-2.9)/1.9));E.y+=.012*Math.sin(Math.PI*w*5)*Math.sin(Math.PI*w)*(1-sd);
  C.position.copy(E);C.quaternion.copy(Q0).slerp(Q1,ph(.3,4.6,t));C.rotateX(-.09*Math.sin(Math.PI*sd));C.rotateZ(.01*Math.sin(Math.PI*sd));C.fov=F0+(F1-F0)*ph(2.2,5,t);R.toneMappingExposure*=1-.1*sd;
  if(dir>0)up.style.display=t>=T1?'flex':'none'}
 else{const k=sm(t/T1);C.position.copy(E0).lerp(E1,k);C.quaternion.copy(Q0).slerp(Q1,k);C.fov=F0+(F1-F0)*k;if(dir>0)vb.style.display=(t>=T1&&!insp.classList.contains('on'))?'flex':'none'}
 C.updateProjectionMatrix();
 if(dir<0&&t<=0){C.fov=F0;C.updateProjectionMatrix();if(sit)no=true;md=null;window.__viewing=0;st.open=false;$('#hud').style.display='flex';$('#joy').style.display='block'}}})();

if(performance.now()-__nt>40)await __nefes(0.921);window.__startLoop();

/* v67: ana salon tavanı %15 yükseldi (23 → 26,45 m), kat döşemesi tam ortada (13,225 m): iki kat eşit */
if(performance.now()-__nt>40)await __nefes(0.924);(function(){try{
const UPF=1.725,K1=(5.5+UPF)/5.5,K2=(7+UPF)/7;
const f=y=>y<=4?y:y<=9.5?4+(y-4)*K1:y<=12.5?y+UPF:y<=19.5?12.5+UPF+(y-12.5)*K2:y+2*UPF;
const df=y=>y<=4?1:y<=9.5?K1:y<=12.5?1:y<=19.5?K2:1;
const inHall=(x,z,y)=>Math.abs(x)<HX+8&&z<(y<10.5?-.1:8)&&!(y<10.5&&Math.abs(x)>HX+.5&&Math.abs(z-H_ZD)<2.3);
const skip=o=>{for(let p=o;p;p=p.parent)if(p.userData&&p.userData.noMap)return true;return false};
const list=[];S.traverse(o=>{if(skip(o))return;if(o.isMesh||o.isInstancedMesh)list.push(o)});
const bb=new T.Box3(),v=new T.Vector3(),m4=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),sc=new T.Vector3(),e=new T.Euler();
list.forEach(o=>{o.updateWorldMatrix(true,false);
 if(o.isInstancedMesh){const n=o.count;for(let i=0;i<n;i++){o.getMatrixAt(i,m4);m4.premultiply(o.matrixWorld);m4.decompose(p,q,sc);if(!inHall(p.x,p.z,p.y))continue;e.setFromQuaternion(q);const ok=Math.abs(e.x)<.01&&Math.abs(e.z)<.01;if(ok)sc.y*=df(p.y);p.y=f(p.y);m4.compose(p,q,sc);o.setMatrixAt(i,m4)}
  o.instanceMatrix.needsUpdate=true;o.frustumCulled=false;return}
 bb.setFromObject(o);if(bb.max.y<=4.2)return;bb.getCenter(v);if(!inHall(v.x,v.z,bb.min.y))return;
 const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);const P=g.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,f(P.getY(i)));g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();
 o.geometry=g;S.add(o);o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.set(1,1,1);o.updateMatrix();o.updateMatrixWorld(true)});
S.traverse(o=>{if(o.isLight&&o.position&&!skip(o)){o.updateWorldMatrix(true,false);if(o.parent===S&&inHall(o.position.x,o.position.z,o.position.y))o.position.y=f(o.position.y)}});
}catch(e){console.error('yükseklik:',e)}})();
/* ===== v70: alt kat revak duvarın İÇİNE doğru; ön yüz üst galeriyle aynı hizada. Koordinatlar yükseklik dönüşümü sonrasıdır ===== */
if(performance.now()-__nt>40)await __nefes(0.927);(function(){
const G=new T.Group();G.userData.noMap=1;S.add(G);
const AD=7,N=9,B=(H_LEN)/N,CX=HX-.15,YS=7.9,R0=B/2-.4,TOP=11.85;
/* yan duvar hattındaki her şeyi (duvar, lambri, eser, kapı, yan oda) revak derinliği kadar dışarı taşı */
const far=(a,b)=>Math.min(Math.abs(a),Math.abs(b))>HX-1.6&&a*b>0,inZ=z=>z<-2.6&&z>H_ZB+2.6,bb=new T.Box3(),c=new T.Vector3(),m=new T.Matrix4(),v=new T.Vector3();
S.children.slice().forEach(o=>{if(o===G||o.userData.bd)return;
 if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);v.setFromMatrixPosition(m);if(Math.abs(v.x)>HX-1.6&&inZ(v.z)&&v.y<11){m.elements[12]+=Math.sign(v.x)*AD;o.setMatrixAt(i,m)}}o.instanceMatrix.needsUpdate=true;return}
 if(o.isLight){if(Math.abs(o.position.x)>HX-1.6&&inZ(o.position.z)&&o.position.y<11)o.position.x+=Math.sign(o.position.x)*AD;return}
 bb.setFromObject(o);if(bb.isEmpty())return;bb.getCenter(c);
 if(far(bb.min.x,bb.max.x)&&inZ(c.z)&&bb.min.y<11&&bb.max.y<13.5){o.position.x+=Math.sign(c.x)*AD;o.updateMatrix();o.updateMatrixWorld(true)}});
const sh=b=>{if(far(b.x1,b.x2)&&inZ((b.z1+b.z2)/2)){const d=Math.sign(b.x1)*AD;b.x1+=d;b.x2+=d}};
W.forEach(sh);
doors.forEach(d=>{if(Math.abs(d.x)>HX-1.6&&inZ(d.z)){d.x+=Math.sign(d.x)*AD;sh(d.r);sh(d.far);if(!W.includes(d.col))sh(d.col)}});
arts.forEach(a=>{if(Math.abs(a.wx)>HX-1.6&&inZ(a.wz)){const d=Math.sign(a.wx)*AD;a.x+=d;a.wx+=d}});
/* v82: karşı (uzun) duvar hattındaki her şey de revak derinliği kadar dışarı (z yönünde) */
try{const FZ=H_ZB,inF=z=>z<FZ+1.7&&z>FZ-1.2;
S.children.slice().forEach(o=>{if(o===G||o.userData.bd)return;
 if(o.isInstancedMesh){let ch=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);v.setFromMatrixPosition(m);if(Math.abs(v.x)<HX-1.6&&inF(v.z)&&v.y<11){m.elements[14]-=AD;o.setMatrixAt(i,m);ch=1}}if(ch)o.instanceMatrix.needsUpdate=true;return}
 if(o.isLight){if(Math.abs(o.position.x)<HX-1.6&&inF(o.position.z)&&o.position.y<11)o.position.z-=AD;return}
 bb.setFromObject(o);if(bb.isEmpty())return;bb.getCenter(c);
 if(Math.abs(c.x)<HX-.3&&inF(bb.min.z)&&bb.max.z<FZ+1.7&&(bb.max.z-bb.min.z)<2.2&&bb.min.y<11&&bb.max.y<13.5){o.position.z-=AD;o.updateMatrix();o.updateMatrixWorld(true)}});
W.forEach(b=>{if(Math.abs((b.x1+b.x2)/2)<HX-.3&&b.z2<FZ+1.2&&b.z1>FZ-1.2){b.z1-=AD;b.z2-=AD}});
arts.forEach(a=>{if(Math.abs(a.wx)<HX-1.6&&a.wz<FZ+1.7&&a.wz>FZ-1.2){if(typeof a.z==='number')a.z-=AD;a.wz-=AD}});
}catch(err){console.error('v82 karşı duvar taşıma:',err)}
/* v161: tablo halkaları (ve altlarındaki disk) tabloların tam hizasında, duvara 2,4 m (halatın hemen dışı) */
try{picks.forEach(o=>{const u=o.userData;if(!u||u.k!=='art'||o.parent!==S)return;/* v225: tablonun kendisi taşınmaz */const a=arts[u.i];if(!a||Math.hypot(a.x-a.wx,a.z-a.wz)<3)return;o.position.x=a.wx+a.nx*2.55;o.position.z=a.wz+a.nz*2.55;o.position.y=o.geometry.type==='RingGeometry'?.04:.036})/* v226: bütün halkalar tablonun tam ekseninde, koruyucunun 1,2 m önünde */}catch(err){console.error('v161 halkalar:',err)}
const cv2=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;try{csFix(t)}catch(e){}return t};
const std=o=>new T.MeshStandardMaterial(o);
const stone=M('#d3c9b6',.75,.02),light=M('#e6ddca',.65,.02);
const marble=std({roughness:.34,map:window.__pembe});
/* taş karo zemin: şaşırtmalı sıralar, bej/gri tonlar */
const tile=cv2(512,512,g=>{g.fillStyle='#75695a';g.fillRect(0,0,512,512);const t=['#b9ad99','#a99d8b','#c6bba6','#968d80','#b3a28a'];for(let r=0;r<4;r++){const o=r%2*64;for(let i=-1;i<4;i++){const x=i*128+o,c=t[(r*3+i+5)%5];g.fillStyle=c;g.fillRect(x+2,r*128+2,124,124);for(let k=0;k<260;k++){g.fillStyle=Math.random()<.5?'rgba(255,250,235,.12)':'rgba(60,50,40,.12)';g.fillRect(x+2+Math.random()*120,r*128+2+Math.random()*120,1+Math.random()*5,1+Math.random()*3)}}}});
const add=(geo,m,x,y,z,ry)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;G.add(o);return o};
const bx=(w,h,d,m,x,y,z)=>add(new T.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(a,b,h,m,x,y,z)=>add(new T.CylinderGeometry(a,b,h,24),m,x,y,z);
const ex=(sh,d)=>{const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:32});g.translate(0,0,-d/2);return g};

const IM={},gS_=new T.SphereGeometry(1,8,6),gT=new T.TorusGeometry(1,.11,6,26),gB=new T.BoxGeometry(1,1,1),gD=new T.CylinderGeometry(1,1,1,28);
const white=M('#e6decd',.65,.02),gold=M('#cdbf9f',.55,.1),gMar=std({map:window.__mkM(),roughness:.25,metalness:.06});
const put=(g,m,x,y,z,sx,sy,sz,rx,ry,rz)=>{const k=g.uuid+m.uuid;(IM[k]||(IM[k]={g,m,l:[]})).l.push(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0,'YXZ')),new T.Vector3(sx,sy,sz)))};
/* gri sütun kabartması: kaide + başlık; R gövde yarıçapı */
const relief=(x,z,y0,y1,R,body)=>{const k=R/.36,H=Math.PI/2,ring=(y,r,m)=>put(gT,m,x,y,z,r*k,r*k,r*k,H),d=.95*k,a=y0+.5*k;
 put(gB,white,x,y0+.12*k,z,.94*k,.24*k,.94*k);ring(y0+.31*k,.41,white);ring(y0+.47*k,.37,gold);put(gD,white,x,y0+.37*k,z,.34*k,.3*k,.34*k);put(gD,body,x,a+d/2,z,.37*k,d,.37*k);ring(a,.38,white);ring(a+d,.38,white);
 put(gD,white,x,y1-.5*k,z,.34*k,.8*k,.34*k);ring(y1-.92*k,.36,gold);ring(y1-.4*k,.37,white);ring(y1-.18*k,.4,gold);put(gB,white,x,y1-.08*k,z,.98*k,.16*k,.98*k);
 /* v161: kolon kabartma motifleri (kıvrımlar, yapraklar, boncuk sırası) kaldırıldı */};

const pink=(x,z,y0,y1)=>{cyl(.384,.456,y1-y0-1.4,marble,x,(y0+y1)/2,z);relief(x,z,y0,y1,.432,marble);/* v125: iki kemerin ayağını toplayan üzengi taşı */
 bx(1.14,1.02,1.14,light,x,y1+.51,z);bx(1.18,.07,1.18,gold,x,y1+.3,z);bx(1.24,.1,1.24,stone,x,y1+1.07,z);bx(1.34,.09,1.34,light,x,y1+1.165,z)};
/* oval köşeli tek hat: kat arası dekoru dört cephede aynı */
{const R=2.1,zf=-.15,zb=H_ZB-.01,P=[];[[CX-R,zf-R,0],[-CX+R,zf-R,1],[-CX+R,zb+R,2],[CX-R,zb+R,3]].forEach(([cx,cz,n])=>{for(let i=0;i<=18;i++){const a=(n+i/18)*Math.PI/2;P.push([cx+R*Math.cos(a),cz+R*Math.sin(a),-Math.cos(a),-Math.sin(a)])}});P.push(P[0]);
 const sweep=(pr,m)=>{const pos=[],ix=[],n=pr.length;P.forEach(p=>pr.forEach(([d,y])=>pos.push(p[0]+p[2]*d,y,p[1]+p[3]*d)));for(let i=0;i<P.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+n;ix.push(a,b,a+1,a+1,b,b+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));const uv=[];let U=0;P.forEach((p,i)=>{if(i)U+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]);pr.forEach(([d,y])=>uv.push(U/2.4,y/1.4))});g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);const f=g.toNonIndexed();f.computeVertexNormals();const mm=m.clone();mm.side=T.DoubleSide;add(f,mm,0,0,0)};
 sweep([[0,11.85],[.58,11.85],[.58,12],[.68,12.06],[.68,12.2],[.62,12.22]],light);sweep([[.62,12.22],[.62,12.85]],stone);sweep([[.62,12.85],[.74,12.9],[.74,13.02],[.86,13.1],[.86,13.22],[0,13.22]],light);
 const swU=(pr,m)=>sweep(pr.map(p=>[p[0],p[1]+DUP]),m);/* v88: üst korniş hattı (gri bantlı) kemerlerin ve basamaklı sıranın ÜSTÜNE alındı */swU([[0,22.4],[.58,22.4],[.58,22.62],[.52,22.68]],light);swU([[.52,22.68],[.52,23.85]],gMar);swU([[.52,23.85],[.64,23.95],[.64,24.2],[.76,24.3],[.76,24.7],[.86,24.85],[.86,25.2],[0,25.2]],light);
 let left=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(L<.001)continue;let t=left;for(;t<L;t+=.5){const u=t/L,x=a[0]+dx*u+a[2]*.65,z=a[1]+dz*u+a[3]*.65,ry=Math.atan2(a[2],a[3]);
   put(gB,white,x,11.96,z,.13,.14,.14,0,ry);put(gS_,gold,x,12.54,z,.13,.2,.08,0,ry);put(gT,white,x,12.54,z,.17,.24,.12,0,ry);const x2=a[0]+dx*u+a[2]*.8,z2=a[1]+dz*u+a[3]*.8;if(!(window.__pz||[]).some(([px,pz,tx,tz])=>Math.abs((x2-px)*tx+(z2-pz)*tz)<1.55&&Math.abs((z2-pz)*tx-(x2-px)*tz)<2.2)){put(gB,white,x2,24.5+DUP,z2,.14,.18,.16,0,ry);put(gS_,gold,x2-a[2]*.24,23.27+DUP,z2-a[3]*.24,.16,.16,.09,0,ry)}}left=t-L}}
/* ===== v119: alt kat revak yeniden düzenlendi: büyük kemerler; kapı (yan duvarlar) ve hoş geldin (karşı duvar) kemerleri daha geniş; sütunlar üst kat paye eksenlerine oturur, kapı ve pano önünde sütun yok; sol/sağ birebir simetrik; kemerlere kornişli kemer bandı, taş doku, kabartma, kilit taşı, kemer taşı derzleri, başlık silmesi ===== */
/* v120: kemer ile ara kat (korniş altı, TOP) arasına kemer bölgesinin %30'u kadar boşluk; tüm kemerlerin tacı aynı hizada. MY: madalyon yüksekliği (hepsi aynı), LY: fener yüksekliği, RF/DL: köşe yayı yarıçapı / duvara payı */
const GAP=.3*(TOP-YS),MY=10.6,X1=Math.abs(H_XB[3]),X2=Math.abs(H_XB[4]),Z1=H_LEN/4,SPX=(X2-X1)/2,EE=Z1+SPX+.4,XBn=X2+SPX+.4,aN=(SPX-.8)/2,fN=TOP-GAP-.74-YS,fW=fN;
const ashT=cv2(256,256,g=>{g.fillStyle='#c9bda5';g.fillRect(0,0,256,256);for(let r=0;r<4;r++){const o=(r%2)*64;for(let i=-1;i<3;i++){const x=i*128+o;g.fillStyle=['#cfc4ac','#c3b79e','#d4c9b2','#bcb097'][(r*3+i+7)%4];g.fillRect(x+2,r*64+2,124,60);for(let k=0;k<90;k++){g.fillStyle=Math.random()<.5?'rgba(255,248,230,.14)':'rgba(70,58,44,.14)';g.fillRect(x+3+Math.random()*118,r*64+3+Math.random()*55,1+Math.random()*4,1+Math.random()*2)}}}g.fillStyle='rgba(60,50,38,.55)';for(let r=0;r<4;r++)g.fillRect(0,r*64,256,2)});
ashT.repeat.set(.5,.5);
const mAsh=std({map:ashT,roughness:.85,metalness:.02}),jMat=M('#6f6350',.9,.02);
/* kemer eğrisi: dar kemer yarım elips, geniş kemer (a>7) daire parçası; d = dışa kaydırma */
const crvP=(a,f,d,n)=>{const P=[];for(let i=0;i<=n;i++){const th=Math.PI*(1-i/n);P.push([(a+d)*Math.cos(th),YS+(f+d)*Math.sin(th)])}return P};
const SIVA=std({color:'#bbab8c',roughness:.9});/* v232: kemer dolgusu kâğıtsız */
const panelS=(a,f)=>{const P=crvP(a,f,0,56),t=new T.Shape();t.moveTo(-a-.4,YS);P.forEach(p=>t.lineTo(p[0],p[1]));t.lineTo(a+.4,YS);t.lineTo(a+.4,TOP);t.lineTo(-a-.4,TOP);return t};
/* v120: kemer bantları en fazla sütun eksenine (a+.4) kadar uzanır; komşu kemerle üst üste binmez, sütunun dışına taşmaz */
const clipX=(P,hs)=>{const o=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[i+1];if(Math.abs(p[0])<=hs)o.push(p);if(q&&((Math.abs(p[0])<=hs)!==(Math.abs(q[0])<=hs))){const ou=Math.abs(p[0])>hs?p:q,X=Math.sign(ou[0])*hs,t=(X-p[0])/(q[0]-p[0]);o.push([X,p[1]+t*(q[1]-p[1])])}}return o};
const bandS=(a,f,d0,d1)=>{const hs=a+.4,O=clipX(crvP(a,f,d1,56),hs),I=clipX(crvP(a,f,d0,56),hs).reverse(),up=p=>p[1]>YS+1e-4,pts=[...O];if(up(O[O.length-1])&&!up(I[0]))pts.push([O[O.length-1][0],YS]);pts.push(...I);if(up(O[0])&&!up(I[I.length-1]))pts.push([O[0][0],YS]);const s=new T.Shape();s.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(p=>s.lineTo(p[0],p[1]));s.closePath();return s};
const dentG=(a,f)=>{const P=clipX(crvP(a,f,.4,260),a+.28),sh=[];let acc=0;for(let i=1;i<P.length-1;i++){acc+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(acc>=.36){acc=0;const cx=P[i][0],cy=P[i][1],tx=P[i+1][0]-P[i-1][0],ty=P[i+1][1]-P[i-1][1],L=Math.hypot(tx,ty),ux=tx/L,uy=ty/L,vx=-uy,vy=ux,q9=.09,pt=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i1,j])=>[cx+(i1*ux+j*vx)*q9,cy+(i1*uy+j*vy)*q9]),s=new T.Shape();s.moveTo(pt[0][0],pt[0][1]);pt.slice(1).forEach(v=>s.lineTo(v[0],v[1]));s.closePath();sh.push(s)}}return ex(sh,.98)};
/* sd=true: yan duvar (kemer düzlemi x=q*CX, koşu ekseni z); sd=false: karşı duvar (düzlem z=H_ZB, koşu ekseni x) */
const chand=(x,z)=>{const C=window.__chand;if(!C)return;const o=C.g.clone();o.position.set(x,13-(C.top+.035),z);G.add(o)};
const buildArch=(sd,q,c,a,f)=>{const px=sd?q*CX:c,pz=sd?c:H_ZB,ry=sd?Math.PI/2:0,nx=sd?-q:0,nz=sd?0:1,A=(g,m)=>add(g,m,px,0,pz,ry);
 A(ex(panelS(a,f),.6),SIVA);A(ex(bandS(a,f,0,.3),.76),mAsh);A(ex(bandS(a,f,.3,.5),.9),light);A(ex(bandS(a,f,.5,.62),1.0),stone);A(ex(bandS(a,f,.62,.74),1.08),light);A(dentG(a,f),light);
 /* kemer taşı derzleri */
 const N=160,P=crvP(a,f,.15,N);let len=0;for(let i=1;i<=N;i++)len+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const dt=.85/len,kw=.4/len;
 [-1,1].forEach(s=>{for(let t=kw;t<.49;t+=dt){const i=Math.round((.5+s*t)*N),p=P[i],p1=P[Math.max(0,i-1)],p2=P[Math.min(N,i+1)],tx=p2[0]-p1[0],ty=p2[1]-p1[1],L=Math.hypot(tx,ty),ang=Math.atan2(ty/L,tx/L);if(Math.abs(p[0])>a+.34)continue;
  const wx=sd?px+nx*.385:px+p[0],wz=sd?pz-p[0]:pz+nz*.385;put(gB,jMat,wx,p[1],wz,sd?.02:.035,.32,sd?.035:.02,sd?ang:0,0,sd?0:ang)}});
 /* kilit taşı + kabartma */
 const crown=YS+f,kb=crown-.2,kt=crown+.74+.14,kh=kt-kb,ky=(kb+kt)/2;
 if(sd){bx(1.16,kh,.5,light,px,ky,pz);bx(1.24,kh-.2,.3,stone,px,ky,pz);bx(1.2,.05,.54,light,px,kb-.005,pz)}else{bx(.5,kh,1.16,light,px,ky,pz);bx(.3,kh-.2,1.24,stone,px,ky,pz);bx(.54,.05,1.2,light,px,kb-.005,pz)}
 const nl=1,sp=2*a/nl;for(let k=0;k<nl;k++){const u=(k-(nl-1)/2)*sp;if(sd)chand(q*(HX-.15+AD/2),c+u);else chand(c+u,H_ZB-AD/2)}};
/* sütun üstü: kaide silmesi (başlık altı korniş) + kemer ayağı kabartması + madalyon + çatı kirişi */
const buildPier=(sd,q,c)=>{
 if(sd){const md=cyl(.58,.58,.08,light,q*(CX-.34),MY,c);md.rotation.z=Math.PI/2;add(new T.TorusGeometry(.58,.08,8,32),stone,q*(CX-.4),MY,c,Math.PI/2);add(new T.TorusGeometry(.4,.03,6,28),gold,q*(CX-.4),MY,c,Math.PI/2)}
 else{const md=cyl(.58,.58,.08,light,c,MY,H_ZB+.34);md.rotation.x=Math.PI/2;add(new T.TorusGeometry(.58,.08,8,32),stone,c,MY,H_ZB+.4);add(new T.TorusGeometry(.4,.03,6,28),gold,c,MY,H_ZB+.42)}};

[-1,1].forEach(q=>{const x=q*CX,mid=q*(HX-.15+AD/2);
 const fg=new T.PlaneGeometry(AD+.5,H_LEN);
 add(fg,fm(AD+.5,H_LEN),q*(HX-.15+(AD-.5)/2),.025,H_ZM).rotation.x=-Math.PI/2;
 
 [0].forEach(z=>{bx(AD,13.1,.3,paper(),mid,6.55,z);W.push({x1:mid-AD/2,x2:mid+AD/2,z1:z-.15,z2:z+.15})});
 /* yan duvar: 3 büyük kemer; ortadaki kapı kemeri geniş, sütunlar üst kat payelerinin (z=±H_LEN/4) altında; kapı önünde sütun yok */
 buildArch(true,q,H_ZM,Z1-.4,fW);
 [-Z1,Z1].forEach(o=>{const z=H_ZM+o;pink(x,z,0,7.9);buildPier(true,q,z);W.push({x1:x-.6,x2:x+.6,z1:z-.6,z2:z+.6})});
 [-1.8,0,1.8].forEach(d=>bx(.2,.2,H_LEN,gMar,mid+d,12.9,H_ZM));
 bx(AD,.1,H_LEN,std({color:'#cfc4ae',emissive:'#2a2015',roughness:.9}),mid,13.05,H_ZM);
});
/* v83: karşı duvar revağı: sütunlar üst kattaki eksenlerde (±5,46 ikiz, ±16,37 pilastr, ±28,5 ikiz, ±40,64 pilastr) + köşe sütunları; 7 geniş kemer */
try{const zW=H_ZB,zm=H_ZB-AD/2,CC=CX-1.0,cols=[-X2,-X1-SPX,-X1,X1,X1+SPX,X2];
 add(new T.PlaneGeometry(2*CX,AD+.5),fm(2*CX,AD+.5),0,.023,zW-(AD-.5)/2).rotation.x=-Math.PI/2;/* v245: yan revak zeminiyle kesiştiği köşede titremesin diye 2 mm alçak */
 /* v122: köşe blokları kaldırıldı; iki revak köşede birleşir, salon düz dikdörtgen */
 [-1,1].forEach(q=>{const xo=q*(CX+AD+.15),zo=H_ZW-AD,xm=q*(CX+AD/2),xc=q*(CX+AD/2+.15),zc=(zo+H_ZW)/2;
  bx(.3,13.1,AD+.3,paper(),xo,6.55,zc);bx(AD+.3,13.1,.3,paper(),xc,6.55,zo);
  {const zm_=fm(AD,AD);zm_.map.offset.y=.5/1.4;add(new T.PlaneGeometry(AD,AD),zm_,xm,.025,zW-AD/2).rotation.x=-Math.PI/2}/* v245: yan revak zemininin üstüne 50 cm biniyordu; desen yerinde kaldı */
  bx(AD,.1,AD,std({color:'#cfc4ae',emissive:'#2a2015',roughness:.9}),xm,13.05,zm);
  W.push({x1:xo-.15,x2:xo+.15,z1:zo,z2:zW});W.push({x1:Math.min(q*CX,xo),x2:Math.max(q*CX,xo),z1:zo-.15,z2:zo+.15})});
 /* karşı duvar: 7 büyük kemer; ortadaki hoş geldin kemeri geniş, sütunlar üst kat payeleri (x=±9, ±28,5) altında; hoş geldin önünde sütun yok */
 buildArch(false,0,0,X1-.4,fW);[-1,1].forEach(s=>[X1+SPX/2,X1+1.5*SPX].forEach(o=>buildArch(false,0,s*o,aN,fN)));
 cols.forEach(x=>{pink(x,zW,0,7.9);if(Math.abs(x)<CC-.5)buildPier(false,0,x,true);else{const md=cyl(.5,.5,.08,light,x,10.5,zW+.34);md.rotation.x=Math.PI/2;add(new T.TorusGeometry(.5,.07,8,32),stone,x,10.5,zW+.4)}
  W.push({x1:x-.6,x2:x+.6,z1:zW-.6,z2:zW+.6})});
 [-1.8,0,1.8].forEach(d=>bx(2*CX,.2,.2,gMar,0,12.9,zm+d));
 bx(2*CX,.1,AD,std({color:'#cfc4ae',emissive:'#2a2015',roughness:.9}),0,13.05,zm);
 /* v124: her köşede tek pembe sütun, tam köşe ekseninde; kemer ayakları sütun eksenine basar */
 {const LB=CX-X2,ZF=-.6,sb=H_ZM-H_LEN/2,f0=H_ZM+Z1,b0=H_ZM-Z1;
  [-1,1].forEach(q=>{buildArch(false,0,q*(X2+LB/2),(LB-.8)/2,fN);
   buildArch(true,q,(f0+ZF)/2,(ZF-f0-.8)/2,fN);buildArch(true,q,(b0+sb)/2,(b0-sb-.8)/2,fN);
   bx(.6,13.1-YS,-.15-ZF,SIVA,q*CX,(YS+13.1)/2,(ZF-.15)/2);
   [zW,ZF].forEach(z=>{pink(q*CX,z,0,7.9);W.push({x1:q*CX-.6,x2:q*CX+.6,z1:z-.6,z2:z+.6})})})}
}catch(err){console.error('v119 karşı revak:',err)}
WG.p=[];WG.n=[];WG.u=[];WG.c=[];WG.i=[];WG.k=0;
[-1,1].forEach(q=>{const a=q*CX,b=q*(CX+AD),x1=Math.min(a,b),x2=Math.max(a,b);
 [26.43+DUP].forEach(y=>buildCrown(q<0?x1-.15:x1,q<0?x2:x2+.15,H_ZB-.15,0,y,q<0?'x2':'x1'))});
{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(WG.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(WG.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(WG.u,2));g.setAttribute('color',new T.Float32BufferAttribute(WG.c,3));g.setIndex(WG.i);G.add(new T.Mesh(g,M('#290A0D',.7,.02,{vertexColors:true})))}
Object.values(IM).forEach(r=>{const im=new T.InstancedMesh(r.g,r.m,r.l.length);r.l.forEach((m,i)=>im.setMatrixAt(i,m));im.frustumCulled=false;G.add(im)});
})();

/* ===== v107: üst kat dış duvarları: kemerli Fransız pencereler, yeşil drapeli perdeler, pilastr + konsol, aplik (3 cephe); hoş geldin yazısının duvarında cam yok, motifli kör kemer ===== */
if(performance.now()-__nt>40)await __nefes(0.929);(function(){try{
const FL=13.225,CE=26.45+DUP,CX=HX-.15,XO=CX+10.92,ZF=-.15+10.92,ZK=H_ZB-10.92,ZC=(ZF+ZK)/2,PI=Math.PI,P=8.4,SP=7.9,R=2.1;/* v109: kemer ve perde tavanın altında */
const std=(c,r,m,e)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:m||0},e));
const cv_=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);csFix(t);t.anisotropy=8;return t};
const sky=cv_(256,640,g=>{const R_=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},E_=(c,x,y,rx,ry)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
 const gr=g.createLinearGradient(0,0,0,450);gr.addColorStop(0,'#3d5a86');gr.addColorStop(.5,'#b98a93');gr.addColorStop(.82,'#f2b879');gr.addColorStop(1,'#ffdca0');R_(gr,0,0,256,450);
 E_('#fff0c4',168,398,24,24);E_('#8b6f86',60,445,120,45);E_('#75607a',220,450,110,35);R_('#5f7690',0,450,256,100);
 for(let i=0;i<70;i++)R_('rgba(255,214,150,.28)',130+Math.random()*75-(i%7)*4,455+i*1.3,8+Math.random()*22,1.5);
 R_('#2f3a2a',0,548,256,92);[[24,330,13],[52,390,10],[226,350,14]].forEach(([x,y,w])=>E_('#1f2f24',x,(y+580)/2,w,(580-y)/2));
 for(let i=0;i<60;i++)E_(i%2?'#3c4a2e':'#26331f',Math.random()*256,565+Math.random()*60,16,10);
 });
 const dam=cv_(256,256,g=>{g.fillStyle='#56663a';g.fillRect(0,0,256,256);g.fillStyle='rgba(160,176,110,.16)';for(let y=0;y<5;y++)for(let x=0;x<5;x++){const cx=x*64+(y%2)*32,cy=y*64;for(let k=0;k<6;k++){g.save();g.translate(cx,cy);g.rotate(k*PI/3);g.beginPath();g.ellipse(0,13,6,13,0,0,7);g.fill();g.restore()}}});
dam.wrapS=dam.wrapT=T.RepeatWrapping;
const mat={wall:std('#d8cfbb',.8),trim:std('#cdb88d',.62),deep:std('#ab936a',.75),white:std('#d6c49c',.5),
 glass:new T.MeshBasicMaterial({map:sky,toneMapped:false}),cur:std('#ffffff',.74,0,{vertexColors:true,side:T.DoubleSide,map:(()=>{const t=cv_(512,512,g=>{/* v229: ton üstüne ton damask saten: iplik dokusu + motif */g.fillStyle='#c3a570';g.fillRect(0,0,512,512);const m=(x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='rgba(236,214,168,.42)';g.strokeStyle='rgba(112,82,40,.3)';g.lineWidth=2;[-1,1].forEach(q=>{g.beginPath();g.moveTo(0,70);g.bezierCurveTo(q*66,52,q*74,-18,q*30,-34);g.bezierCurveTo(q*52,-6,q*34,30,0,34);g.fill();g.stroke();g.beginPath();g.moveTo(0,-20);g.bezierCurveTo(q*28,-44,q*20,-74,0,-96);g.fill();g.stroke();g.beginPath();g.ellipse(q*58,-58,9,18,q*.5,0,7);g.fill()});g.beginPath();g.ellipse(0,4,11,22,0,0,7);g.fill();g.restore()};
  [[128,128],[384,384]].forEach(([x,y])=>[-512,0,512].forEach(a=>[-512,0,512].forEach(b=>m(x+a,y+b,1.05))));for(let x=0;x<512;x++){g.fillStyle=x%2?'rgba(255,240,205,'+(.03+Math.random()*.07)+')':'rgba(70,46,16,'+(.03+Math.random()*.08)+')';g.fillRect(x,0,1,512)}for(let y=0;y<512;y+=2){g.fillStyle='rgba(60,40,14,'+Math.random()*.06+')';g.fillRect(0,y,512,1)}});t.wrapS=t.wrapT=T.RepeatWrapping;return t})()}),
 tul:std('#f4eddd',.9,0,{transparent:true,opacity:.36,side:T.DoubleSide,depthWrite:false,vertexColors:true,emissive:'#6b4a30',emissiveIntensity:.25}),wood:std('#2b170c',.5,.08),gold:std('#a8863c',.35,.8),iron:std('#15110e',.45,.6),
 flame:new T.MeshBasicMaterial({color:'#ffe7b5',toneMapped:false}),
 glow:new T.MeshBasicMaterial({map:cv_(64,64,g=>{const r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(255,200,120,.5)');r.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}),transparent:true,depthWrite:false,blending:T.AdditiveBlending})};
mat.wood.color.convertSRGBToLinear();

 const BX=new T.BoxGeometry(1,1,1),SPH=new T.SphereGeometry(1,8,6),CYL=new T.CylinderGeometry(1,1,1,10),CONE=new T.ConeGeometry(1,1,10);
const make=()=>{const L={},d=new T.Object3D();
 const add=(m,g,x,y,z,sx,sy,sz,rx,ry,rz)=>{d.position.set(x||0,y||0,z||0);d.rotation.set(rx||0,ry||0,rz||0);d.scale.set(sx===undefined?1:sx,sy===undefined?1:sy,sz===undefined?1:sz);d.updateMatrix();const c=g.index?g.toNonIndexed():g.clone();c.applyMatrix4(d.matrix);(L[m]||(L[m]=[])).push(c)};
 const box=(m,x,y,z,w,h,t)=>add(m,BX,x,y,z,w,h,t);
 const frame=(m,x,y,w,h,t,z)=>{box(m,x-w/2,y,z,t,h+t,.07);box(m,x+w/2,y,z,t,h+t,.07);box(m,x,y-h/2,z,w,t,.07);box(m,x,y+h/2,z,w,t,.07)};
 const arc=(m,x,y,z,r,tube,sz)=>add(m,new T.TorusGeometry(r,tube,8,40,PI),x,y,z,1,1,sz||1);
 const bake=(list)=>{Object.keys(L).forEach(k=>{let n=0;L[k].forEach(g=>n+=g.attributes.position.count);const G=new T.BufferGeometry(),p=new Float32Array(n*3),q=new Float32Array(n*3),u=new Float32Array(n*2),cl=new Float32Array(n*3).fill(1);let o=0;
  L[k].forEach(g=>{p.set(g.attributes.position.array,o*3);q.set(g.attributes.normal.array,o*3);if(g.attributes.uv)u.set(g.attributes.uv.array,o*2);if(g.attributes.color)cl.set(g.attributes.color.array,o*3);o+=g.attributes.position.count;g.dispose()});
  G.setAttribute('position',new T.BufferAttribute(p,3));G.setAttribute('normal',new T.BufferAttribute(q,3));G.setAttribute('uv',new T.BufferAttribute(u,2));G.setAttribute('color',new T.BufferAttribute(cl,3));
  const I=new T.InstancedMesh(G,mat[k],list.length);list.forEach((a,i)=>I.setMatrixAt(i,a));I.frustumCulled=false;I.userData.noMap=1;S.add(I)})};
 const shift=dz=>Object.values(L).forEach(a=>a.forEach(g=>g.translate(0,0,dz)));
  return{add,box,frame,arc,bake,shift}};
 const D=.7;
/* yüzey: (u,v) -> nokta */

/* kemer, pilastr, konsol, kartuş, üst panolar: iki modülde ortak */
const common=K=>{const{add,box,frame,arc}=K;
 arc('trim',0,SP,.1,R+.14,.14,1.4);arc('deep',0,SP,.08,R+.36,.07);arc('trim',0,SP,.1,R+.52,.09,1.6);
 [-1,1].forEach(q=>{box('trim',q*(R+.14),SP/2,.09,.26,SP,.18);const x=q*(R+.66);
  box('trim',x,SP/2,.1,.78,SP,.2);box('trim',x,.3,.16,.94,.6,.32);box('trim',x,1.75,.16,.94,.14,.32);
  frame('deep',x,1.05,.5,.8,.06,.33);frame('deep',x,4.6,.48,4.9,.05,.21);
  /* başlık + akantus konsol */
  box('trim',x,SP+.08,.24,1.02,.16,.48);box('trim',x,SP+.23,.27,1.14,.12,.54);
  add('white',CYL,x,SP-.28,.36,.17,.62,.17,0,0,PI/2);
  for(let i=0;i<5;i++){const s=1-i*.14;[-1,0,1].forEach(j=>add('white',SPH,x+j*.15*s,SP-.55-i*.27,.26-i*.012,.1*s,.2*s,.1*s,-.3,0,-j*.5))}
  add('white',SPH,x,SP-2,.23,.07,.14,.06);
  frame('trim',x,SP+1.75,.62,2.2,.07,.05)});
   /* kartuş: kemer kilit taşında */
  box('trim',0,SP+R+.4,.2,.5,.7,.4);add('white',SPH,0,SP+R+.45,.42,.34,.46,.16);add('white',new T.TorusGeometry(.42,.09,8,24),0,SP+R+.45,.42,1,1.15,1);
  /* konsol sırtlığı */
  [-1,1].forEach(q=>box('trim',q*(R+.66),SP-.95,.26,.4,1.8,.14))};
/* 1) pencereli modül */
const W=make();common(W);
W.shift(D-.04);
const buildW=(W,cur)=>{const{add,box,arc}=W,hw=R;
 const sh=new T.Shape();sh.moveTo(-hw,.1);sh.lineTo(hw,.1);sh.lineTo(hw,SP);sh.absarc(0,SP,hw,0,PI,false);sh.lineTo(-hw,.1);
 const gg=new T.ShapeGeometry(sh,40),uv=gg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(uv.getX(i)+hw)/(2*hw),uv.getY(i)/(SP+R));W.add('glass',gg,0,0,.03);
 /* Fransız kapı doğramaları */
 [-2.04,-1.05,-.07,.07,1.05,2.04].forEach(x=>box('wood',x,(SP+.1)/2,.07,Math.abs(x)<.1||Math.abs(x)>2?.13:.07,SP-.1,.08));
 [1.25,2.55,3.85,5.15,6.45,7.75,SP].forEach(y=>box('wood',0,y,.07,2*hw,.08,.08));
 box('wood',0,.68,.09,2*hw,1.1,.08);[-1,1].forEach(q=>W.frame('wood',q*1.05,.68,1.6,.7,.06,.14));
 arc('wood',0,SP,.09,R-.06,.09,1.4);arc('wood',0,SP,.08,R*.55,.045);[-1,0,1].forEach(k=>box('wood',Math.sin(k*.8)*R/2,SP+Math.cos(k*.8)*R/2,.07,.07,R,.07));
  W.add('wood',BX,0,SP,.08,2*R,.16,.1);[-1,1].forEach(q=>box('wood',q*(R-.06),SP/2,.1,.18,SP,.14));
  /* balkon ferforjesi (camın hemen önünde) */
 box('iron',0,2.3,.13,2*hw+.02,.08,.05);box('iron',0,1.3,.13,2*hw+.02,.06,.05);
 if(cur){/* v111: yumuşak kıvrımlı perdeler */
  const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*t*(t*(t*6-15)+10)},TIE=2.5,DY=2.25;/* v157: perdeler camın kemer kısmının üstünden başlar */
  const cloth=(nu,nv,f,ru,rv)=>{const g=new T.PlaneGeometry(1,1,nu,nv),p=g.attributes.position,uv=g.attributes.uv,c=[];for(let i=0;i<p.count;i++){const a=f(uv.getX(i),uv.getY(i));p.setXYZ(i,a[0],a[1],a[2]);uv.setXY(i,uv.getX(i)*(ru||1),uv.getY(i)*(rv||1));const k=.3+.82*Math.pow(a[3],.8);c.push(k,k*(.97+.03*k),k*(.9+.1*k))}g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g};
  const braid=(f,r)=>{const P=[];for(let i=0;i<=24;i++){const a=f(i/24);P.push(new T.Vector3(a[0],a[1],a[2]+.02))}add('gold',new T.TubeGeometry(new T.CatmullRomCurve3(P),64,r,6,false),0,0,0)};
  const fringe=(f,n)=>{braid(f,.035);for(let i=0;i<=n;i++){const a=f(i/n);add('gold',CONE,a[0],a[1]-.09,a[2]+.02,.03,.18,.03)}};
  [-1,1].forEach(q=>{
   /* v229: doğal döküm: kıvrımlar üstte sık ve düzenli, bağda toplanır, altta açılıp yere yaslanır; genişlikleri birbirinden farklı */
   const P=(u,v)=>{const y=.06+v*(SP+DY+.04),top=SP+DY,up=y>TIE,t=up?sm((y-TIE)/((top-TIE)*.9)):sm((TIE-y)/2.6),xi=up?1.5-1.28*Math.pow(t,.8):1.5-.5*t,xo=up?2.12+.2*t:2.12+.2*t,pin=Math.exp(-Math.pow((y-TIE)/.75,2)),
     uu=u+.028*Math.sin(u*PI*4+1.1+q)+.018*Math.sin(u*PI*9+y*.35),f=PI*(up?13:13),ph=uu*f+.5*Math.sin(y*.55+q)*(1-.6*pin),w0=Math.sin(ph),w1=Math.sign(w0)*Math.pow(Math.abs(w0),.72),w2=.2*Math.sin(uu*f*.5+1.7+y*.22),w=Math.max(-1,Math.min(1,w1*.86+w2)),
     tp=sm((y-(top-1.1))/1.1),pud=Math.pow(Math.max(0,1-y/.5),2),am=.17*(1-.45*pin)*(1-.35*tp)*(.86+.14*Math.sin(u*7+q));
     return[q*(xi+(xo-xi)*uu)+w*.02+q*.04*Math.sin(y*.8)*(1-pin),y,.9+w*am+tp*.1+pin*.07+pud*(.14+.1*Math.sin(u*PI*6)),Math.pow((w+1)/2,.9)*(1-.22*pin)]};
   add('cur',cloth(84,54,P,1.15,6.2));braid(v=>P(0,v),.028);braid(u=>P(u,1),.03);
   const J=(u,v)=>{const w=Math.sin(u*PI*6),bot=6.5+DY-2*sm(u)-.18*(1-w);return[q*(1.4+u),SP+.1+DY-v*(SP+.1+DY-bot),1.02+.1*w*(.3+.7*v),(w+1)/2]};
   add('cur',cloth(40,16,J,.5,-1.1));fringe(u=>J(u,1),30);braid(u=>J(u,0),.03);
   const hx=2.32,hy=TIE+.7,dx=1.85-hx,dy=TIE-hy;
   add('gold',CYL,q*hx,hy,.93,.04,.54,.04,PI/2);add('gold',SPH,q*hx,hy,1.2,.14,.14,.07);
   braid(t=>[q*(hx+dx*t),hy+dy*t-.12*Math.sin(PI*t),1.18-.11*t],.035);
   braid(t=>[q*(1.6+.52*t),TIE-.1*Math.sin(PI*t),.99+.05*Math.sin(PI*t)],.06);
   [-.12,.12].forEach((o,i)=>{const x=q*1.85+o,y=TIE-.55-i*.18;add('gold',CYL,x,(TIE+y)/2,1.13,.016,TIE-y,.016);add('gold',SPH,x,y,1.13,.08,.1,.08);add('gold',CONE,x,y-.26,1.13,.13,.45,.11)})});
  [[-1.9,0],[0,1.9]].forEach(([x0,x1],n)=>{const F=(u,v)=>{const s=Math.sin(PI*u),w=Math.sin(v*PI*5);return[x0+(x1-x0)*u,SP+.1+DY-v*(.4+1.2*s),1.16+.12*w*s+.18*Math.sin(PI*v)*s,.5+.5*w*s]};
   add('cur',cloth(44,26,F,1.2,-.9));fringe(u=>F(u,1),36);braid(u=>F(u,0),.03)});
  [-1.85,0,1.85].forEach(x=>add('cur',SPH,x,SP+.02+DY,1.38,.2,.18,.12));
  /* ince tül: pencerenin önünde, kemeri izleyerek */{const TL=(u,v)=>{const x=-1.98+3.96*u,ytop=SP+Math.sqrt(Math.max(.02,4.1-x*x))-.05,w=Math.sin(u*PI*26+.8*Math.sin(u*9));return[x,.1+v*(ytop-.1),.74+w*.035,.55+.45*(w+1)/2]};add('tul',cloth(110,10,TL,1,1))}
  add('gold',CYL,0,SP+.18+DY,1.1,.08,4.6,.08,0,0,PI/2);[-1,1].forEach(q=>{add('gold',SPH,q*2.33,SP+.18+DY,1.1,.13,.13,.13);add('gold',CYL,q*2.15,SP+.18+DY,.9,.05,.4,.05,PI/2)})}};
buildW(W,1);/* v206: ana salon perdeleri geri geldi */const WN=make();common(WN);WN.shift(D-.04);buildW(WN,1);/* v205: orta salon tarafındaki pencerelere de perde */

/* 2) camsız modül: aynı kemer, içi panolu ve motifli */
const B=make();common(B);
{const{add,box,frame,arc}=B;
 frame('trim',0,1.05,3.6,1.3,.09,.07);frame('trim',0,5.4,3.6,6.4,.12,.07);frame('deep',0,5.4,3.1,5.9,.05,.06);
 arc('trim',0,SP,.07,1.75,.07);box('trim',0,SP,.07,3.64,.1,.08);
 const ros=(x,y,s)=>{add('trim',new T.TorusGeometry(.62,.07,8,32),x,y,.09,s,s,1);add('gold',new T.TorusGeometry(.42,.025,6,32),x,y,.1,s,s,1);add('white',SPH,x,y,.1,.17*s,.17*s,.1);
  for(let k=0;k<8;k++){const a=k*PI/4;add('white',SPH,x+Math.cos(a)*.34*s,y+Math.sin(a)*.34*s,.09,.19*s,.09*s,.06,0,0,a)}};
 ros(0,5.4,1.7);ros(0,SP+.75,1);
 [-1,1].forEach(q=>{for(let i=1;i<8;i++){const d=i*.22,s=1-i*.09;[-1,1].forEach(j=>add('white',SPH,j*.12*s,5.4+q*(1.15+d),.1,.1*s,.17*s,.06,0,0,-j*q*.7))}});
 for(let i=0;i<=16;i++){const t=i/16,x=-1.3+2.6*t;add('white',SPH,x,8.15-Math.sin(PI*t)*.55,.11,.13,.09+.06*Math.sin(PI*t),.08,0,0,(t-.5)*1.3)}}
/* 3) pencereler arası pano + aplik */
const Q=make();
{const{add,box,frame}=Q;
 frame('trim',0,1.05,1.3,.9,.07,.06);frame('trim',0,5.45,1.4,6.6,.09,.06);frame('deep',0,5.45,1.1,6.3,.04,.05);frame('trim',0,9.9,1.4,1.5,.08,.06);
 box('trim',0,.3,.08,2.1,.6,.16);box('trim',0,1.75,.08,2.1,.14,.16);
 }
const A_=make();
{const{add}=A_;
   add('gold',BX,0,5.25,.07,.26,.9,.14);add('gold',SPH,0,5.2,.16,.14,.34,.09);add('gold',CONE,0,4.68,.14,.09,.55,.07,PI);add('gold',CYL,0,5.45,.14,.035,1,.035);
  [-.42,0,.42].forEach(x=>{const z=x?.34:.42,y=x?5.5:5.7,ay=y-.17;add('gold',CYL,x/2,ay,(z+.14)/2,.028,Math.hypot(x,z-.14),.028,PI/2,0,Math.atan2(-x,z-.14));
   add('gold',CYL,x,y-.14,z,.09,.07,.09);add('white',CYL,x,y+.14,z,.04,.5,.04);add('flame',SPH,x,y+.47,z,.05,.1,.05);add('gold',SPH,x,y-.27,z,.035,.09,.035)});
add('glow',new T.PlaneGeometry(2,2.6),0,6,.16)}
/* yerleşim */
const corners=[],lists={W:[],WN:[],B:[],Q:[],A:[],CR:[],CL:[]},at=(cx,cz,ry,u)=>new T.Matrix4().makeTranslation(cx+Math.cos(ry)*u,FL,cz-Math.sin(ry)*u).multiply(new T.Matrix4().makeRotationY(ry));
[[0,ZF,PI,2*XO,'B'],[0,ZK,0,2*XO,'W'],[-XO,ZC,PI/2,ZF-ZK,'W'],[XO,ZC,-PI/2,ZF-ZK,'W']].forEach(([cx,cz,ry,len,k])=>{
 const n=Math.round(Math.floor((len-2.4)/P)*.75),Pw=(len-2.4)/n;for(let i=0;i<n;i++)lists[k].push(at(cx,cz,ry,(i+.5-n/2)*Pw));
 const pier=(u,w,noA)=>{lists.Q.push(at(cx,cz,ry,u).multiply(new T.Matrix4().makeScale(w/2.1,1,1)));if(!noA)lists.A.push(at(cx,cz,ry,u))};
 for(let i=1;i<n;i++)pier((i-n/2)*Pw,Math.min(4.2,Pw-7));
 const e0=(n-1)*Pw/2+3.15,m=len/2-e0;[-1,1].forEach(q=>corners.push([cx,cz,ry,len,q,m]));
 /* arkada boşluk kalmasın: tabandan tavana duvar yüzü, uçlarda süpürgelik ve silme */
 const add=(geo,m_,y,z)=>{const o=new T.Mesh(geo,m_);o.position.set(cx+Math.sin(ry)*z,y,cz+Math.cos(ry)*z);o.rotation.y=ry;o.userData.noMap=1;S.add(o)};
 const H=CE-FL,wl=new T.Shape(),us=k==='W'?Array.from({length:n},(_,i)=>(i+.5-n/2)*Pw):[];wl.moveTo(-len/2,0);wl.lineTo(len/2,0);wl.lineTo(len/2,H);wl.lineTo(-len/2,H);
  us.forEach(u=>{const h=new T.Path();h.moveTo(u-R,.1);h.lineTo(u-R,SP);h.absarc(u,SP,R,PI,0,true);h.lineTo(u+R,.1);h.lineTo(u-R,.1);wl.holes.push(h)});
  add(new T.ExtrudeGeometry(wl,{depth:D,bevelEnabled:false,curveSegments:32}),mat.wall,FL,0);
  let x0=-len/2;[...us,len/2+R].forEach(u=>{const x1=Math.min(len/2,u-R);if(x1>x0){const g=new T.BoxGeometry(x1-x0,.6,.14);g.translate((x0+x1)/2,0,0);add(g,mat.trim,FL+.3,D+.05)}x0=u+R});
  [[11.8,.14,.22],[11.96,.18,.42],[12.15,.22,.66]].forEach(([y,h,d])=>add(new T.BoxGeometry(len,h,d),mat.trim,FL+y,D+d/2-.02));
  add(new T.BoxGeometry(len,.05,.05),mat.gold,FL+11.7,D+.23);
  {const nd=Math.floor(len/.34),im=new T.InstancedMesh(new T.BoxGeometry(.18,.16,.2),mat.white,nd),o=new T.Object3D();for(let i=0;i<nd;i++){o.position.set(-len/2+(i+.5)*len/nd,FL+11.62,D+.08);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.position.set(cx,0,cz);im.rotation.y=ry;im.frustumCulled=false;im.userData.noMap=1;S.add(im)}});
/* köşe çerçevesi: iki ayrı pano yerine köşeyi saran tek çerçeve; üst/alt çizgiler köşede birleşir, aplik tam ortada */
const hw=Math.max(.5,Math.min(.95,Math.min(...corners.map(c=>c[5]))-D-.25));
const mkHalf=sg=>{const H=make(),{box}=H,c=-sg*.5;
 const rc=(m,y,h,t,z,ins)=>{const x0=-sg*(1-ins);box(m,x0,y,z,t,h+t,.07);box(m,x0/2,y-h/2,z,Math.abs(x0),t,.07);box(m,x0/2,y+h/2,z,Math.abs(x0),t,.07)};
 rc('trim',1.05,.9,.07,.06,.05);rc('trim',5.45,6.6,.09,.06,0);rc('deep',5.45,6.3,.04,.05,.12);rc('trim',9.9,1.5,.08,.06,0);
 box('trim',c,.3,.08,.5+.5,.6,.16);box('trim',c,1.75,.08,1,.14,.16);return H};
const CRm=mkHalf(1),CLm=mkHalf(-1);
corners.forEach(([cx,cz,ry,len,q])=>lists[q>0?'CR':'CL'].push(at(cx,cz,ry,q*(len/2-D)).multiply(new T.Matrix4().makeScale(hw,1,1))));
CRm.shift(D-.04);CLm.shift(D-.04);CRm.bake(lists.CR);CLm.bake(lists.CL);
/* köşelerde yan yana düşen iki aplik yerine: her köşenin tam ortasına tek aplik (45° çapraz) */
[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sz])=>{const kx=sx*(XO-D),kz=sz>0?ZF-D:ZK+D,dx=-sx/Math.SQRT2,dz=-sz/Math.SQRT2,off=.16-(D-.04);
 lists.A.push(new T.Matrix4().makeTranslation(kx+dx*off,FL,kz+dz*off).multiply(new T.Matrix4().makeRotationY(Math.atan2(dx,dz))))});
/* v190: ana salonun karşı duvar pencereleri, aynı x hizalarında, orta salon yüzünde */
{const n=Math.round(Math.floor((2*XO-2.4)/P)*.75),Pw=(2*XO-2.4)/n,k=1,zT=H_ZD-CR.vU+(D-.04)*k,q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),PI),
  M4=(x,w)=>new T.Matrix4().compose(new T.Vector3(x+CR.mx,13,zT+CR.mz),q,new T.Vector3(k*w,k,k));
 for(let i=0;i<n;i++){const u=(i+.5-n/2)*Pw;if(Math.abs(u)<CR.Rx-4)lists.WN.push(M4(u,1))}
 for(let i=1;i<n;i++){const u=(i-n/2)*Pw;if(Math.abs(u)<CR.Rx-2){lists.Q.push(M4(u,Math.min(4.2,Pw-7)/2.1));lists.A.push(M4(u,1))}}}
/* v205: orta salon üst kat yan duvarları (koridor tarafı): cam yok; pencere dekorunun camsız kemer modülü, aralarında pano + mumluk */
{const Rx_=CR.Rx,zc_=H_ZD-CR.vO,mk=(s_,z,sc)=>{const ry=-s_*PI/2;return new T.Matrix4().makeTranslation(s_*(Rx_+D-.04)+CR.mx,FL,z+CR.mz).multiply(new T.Matrix4().makeRotationY(ry)).multiply(new T.Matrix4().makeScale(sc,1,1))};
 [-1,1].forEach(s_=>{[-2,-1,1,2].forEach(j=>lists.B.push(mk(s_,zc_+8.4*j,1)));[-1.5,1.5].forEach(j=>{const z=zc_+8.4*j;lists.Q.push(mk(s_,z,.85));lists.A.push(mk(s_,z,1))})})}
B.shift(D-.04);Q.shift(D-.04);A_.shift(D-.04);W.bake(lists.W);WN.bake(lists.WN);B.bake(lists.B);Q.bake(lists.Q);A_.bake(lists.A);
}catch(err){console.error('v107:',err)}})();
/* ===== v129: revak iç duvarlarında tavan birleşimi kartonpiyeri ===== */
if(performance.now()-__nt>40)await __nefes(0.932);(function(){try{
const CX=HX-.15,XO=CX+7,ZF=H_ZW+.15-7,G=new T.Group();G.userData.noMap=1;S.add(G);
const mW=M('#ece5d3',.65,.02),mG=M('#c2a15a',.4,.6),IM={};
const geo={b:new T.BoxGeometry(1,1,1),s:new T.SphereGeometry(1,8,6),t:new T.TorusGeometry(1,.1,6,28)};
const put=(k,m,x,y,z,sx,sy,sz,ry,rz)=>{const id=k+m.uuid;(IM[id]||(IM[id]={k,m,l:[]})).l.push(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry||0,rz||0,'YXZ')),new T.Vector3(sx,sy,sz)))};
const WL_={back:{ry:0,p:(u,d)=>[u,ZF+d]},front:{ry:Math.PI,p:(u,d)=>[u,-.15-d]},east:{ry:-Math.PI/2,p:(u,d)=>[XO-d,u]},west:{ry:Math.PI/2,p:(u,d)=>[-XO+d,u]}};
const at=(w,k,m,u,y,d,sx,sy,sz,rz)=>{const[x,z]=w.p(u,d);put(k,m,x,y,z,sx,sy,sz,w.ry,rz)};
/* tavan birleşimi kartonpiyeri */
const crown=(w,u0,u1)=>{const L=u1-u0,c=(u0+u1)/2;
 [[12.34,.08,.1],[12.46,.16,.06],[12.66,.14,.2],[12.8,.14,.3],[12.94,.14,.44]].forEach(([y,h,dp])=>at(w,'b',mW,c,y,dp/2,L,h,dp));
 at(w,'b',mG,c,12.39,.06,L,.025,.12);at(w,'b',mG,c,12.73,.16,L,.025,.32);
 for(let u=u0+.2;u<u1-.1;u+=.34)at(w,'b',mW,u,12.54,.1,.17,.12,.2)};
crown(WL_.back,-XO,XO);crown(WL_.east,ZF,-.15);crown(WL_.west,ZF,-.15);crown(WL_.front,CX,XO);crown(WL_.front,-XO,-CX);
Object.values(IM).forEach(r=>{const im=new T.InstancedMesh(geo[r.k],r.m,r.l.length);r.l.forEach((m,i)=>im.setMatrixAt(i,m));im.frustumCulled=false;G.add(im)});
}catch(e){console.error('kartonpiyer:',e)}})();

/* v136: salon içi avize temizliği (ön duvar dahil) + teşhis: ekrana 1 sn basılı tut -> dokunulan nesnenin bilgisi */
if(performance.now()-__nt>40)await __nefes(0.935);(function(){function prune(){try{S.updateMatrixWorld(true);const kill=new Set(),v=new T.Vector3();
 S.traverse(o=>{if(o.userData&&o.userData.chand)kill.add(o);
  if(o.isMesh&&o.geometry&&o.geometry.type==='OctahedronGeometry'&&o.parent&&o.parent!==S){o.getWorldPosition(v);
   if(Math.abs(v.x)<HX+1&&v.z<2&&v.z>H_ZB-2&&v.y>14.5&&v.y<26)kill.add(o.parent)}});
 kill.forEach(g=>{if(g.parent)g.parent.remove(g)})}catch(e){console.error('v136 prune:',e)}}
 function prune2(){try{S.updateMatrixWorld(true);const bb=new T.Box3(),c=new T.Vector3(),kill=[];
 S.children.forEach(g=>{if(!g.isGroup||g.userData.yeni||g.children.length>80)return;let sp=false;g.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.type==='SphereGeometry')sp=true});if(!sp)return;
  bb.setFromObject(g);if(bb.isEmpty())return;bb.getCenter(c);if(c.y>25.6&&c.y<45&&Math.abs(c.x)<HX&&c.z<0&&c.z>H_ZB)kill.push(g)});
 kill.forEach(g=>S.remove(g))}catch(e){console.error('v137:',e)}}
 prune();prune2();window.__prune=()=>{prune();prune2()}})();
/* v151: sütun grupları korunur. Yalnız sütunundan kopup tavanda asılı kalan boncuk/halka kopyaları silinir */
if(performance.now()-__nt>40)await __nefes(0.937);(function(){try{S.updateMatrixWorld(true);const mi=new T.Matrix4(),w=new T.Vector3();
 S.children.forEach(g=>{if(!g.isGroup||!H_COL.some(p=>Math.abs(g.position.x-p[0])<.01&&Math.abs(g.position.z-p[1])<.01))return;
  g.children.filter(o=>{if(!o.isInstancedMesh)return false;for(let i=0;i<o.count;i++){o.getMatrixAt(i,mi);w.setFromMatrixPosition(mi.premultiply(o.matrixWorld));if(Math.hypot(w.x-g.position.x,w.z-g.position.z)>4)return true}return false}).forEach(o=>g.remove(o))})}catch(e){console.error('v151:',e)}})();
/* v150: zincir %20 uzun, gövde boyu eski haline. v149: %15 geniş, %10 uzun, daha çok kristal. v148: avize %20 yukarıda; zincir halkaları yarı boy, tel kalınlığı aynı. v146: %15 küçük, zincir %50 uzun ve ince, koyu gri metal. v145: zincir %30 daha uzun, detay %15 az. v144: iki sarkık avize; boyut %40 küçük, detay %25 az, uzun zincir, kirişin altından asılı */
if(performance.now()-__nt>40)await __nefes(0.940);(function(){try{
const M_=(c,r,m,e,ei)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,emissive:e,emissiveIntensity:ei});
const gold=M_('#4b4428',.42,.7,'#1d170a',.5),wax=M_('#f3e9d0',.7,0,'#8a7350',.4),cry=M_('#d9cfae',.1,.25,'#6e6546',.3)/* v177: gri tonlara hafif sarılık */,flame=new T.MeshBasicMaterial({color:'#ffd58a'});
const sph=new T.SphereGeometry(1,8,6),cyl=new T.CylinderGeometry(1,1,1,10),cup=new T.CylinderGeometry(1,.45,1,12),ico=new T.IcosahedronGeometry(1,0);
const cv_=document.createElement('canvas');cv_.width=cv_.height=64;{const g=cv_.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,'rgba(255,220,150,.8)');r.addColorStop(.35,'rgba(255,190,110,.22)');r.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}
const glow=new T.SpriteMaterial({map:new T.CanvasTexture(cv_),transparent:true,depthWrite:false,blending:T.AdditiveBlending});
const V=(x,y,z)=>new T.Vector3(x,y,z),BOT=13.6,K=.51,LOW=13;
function build(){const G=new T.Group();G.userData.noMap=1;G.userData.yeni=1;const L=new Map(),o=new T.Object3D();
 const put=(g,m,x,y,z,sx,sy,sz,ry)=>{const k=g.uuid+m.uuid;if(!L.has(k))L.set(k,{g,m,l:[]});o.position.set(x,y,z);o.rotation.set(0,ry||0,0);o.scale.set(sx,sy===undefined?sx:sy,sz===undefined?sx:sz);o.updateMatrix();L.get(k).l.push(o.matrix.clone())};
 const tube=(pts,r,m)=>G.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,r,6,false),m||gold));
 const ring=(R,y,t)=>{const q=new T.Mesh(new T.TorusGeometry(R,t,8,72),gold);q.rotation.x=Math.PI/2;q.position.y=y;G.add(q)};
 const tel=(x,y1,y2,z)=>put(cyl,gold,x,(y1+y2)/2,z,.012,Math.abs(y1-y2),.012),tas=(x,y,z,s)=>{put(sph,cry,x,y,z,.055*s);put(ico,cry,x,y-.2*s,z,.11*s,.19*s,.11*s)};
 /* v226: her taş tele dizili; yay teli iki kol arasında kesintisiz */
 const dizi=(x,y,z,n,ar,son)=>{tel(x,y,y-n*ar-.05,z);for(let q=1;q<=n;q++)put(sph,cry,x,y-q*ar+.02,z,.06);tas(x,y-n*ar-.06,z,son)};
 const hub=22.6;
 /* gövde sütunu: boğumlar ve kristal küreler */
 put(cyl,gold,0,(hub+15.6)/2,0,.16,hub-15.6,.16);
 [[hub,.55],[21.3,.4],[20.3,.75],[18.7,.42],[17.4,.95],[16.1,.45],[15.4,.7]].forEach(([y,r])=>{put(sph,gold,0,y,0,r,r*.75,r);put(cyl,gold,0,y-r*.8,0,r*.7,.12,r*.7)});
 put(sph,cry,0,14.6,0,.75);put(ico,cry,0,BOT,0,.3,.55,.3);
 /* üç kat: yarıçap, halka yüksekliği, kol sayısı, gövde bağlantısı */
 [[5.2,16.2,10,17.4],[3.6,19,8,20.3],[2.1,21.3,5,22.4]].forEach(([R,y,n,hy],t)=>{
  ring(R*.72,y-.35,.09);ring(R*.72,y-.55,.04);
  for(let k=0;k<n;k++){const a=(k+t*.5)*2*Math.PI/n,c=Math.cos(a),s=Math.sin(a),p=(r,h)=>V(c*r,h,s*r),x=c*R,z=s*R;
   tube([p(.2,hy-1),p(R*.3,y-1),p(R*.72,y-.45),p(R*.93,y-.55),p(R,y)],.085);
   tube([p(R*.72,y-.35),p(R*.5,y+.25),p(R*.62,y+.55),p(R*.7,y+.2)],.04);
   tube([p(.15,hy+.5),p(R*.35,hy),p(R*.72,y-.35)],.022);
   /* şamdan, mum, alev */
   put(cup,gold,x,y+.1,z,.33,.22,.33);put(cyl,gold,x,y+.25,z,.2,.1,.2);put(cyl,wax,x,y+.75,z,.09,.95,.09);put(sph,flame,x,y+1.4,z,.085,.2,.085);
   const sp=new T.Sprite(glow);sp.position.set(x,y+1.4,z);sp.scale.set(1.3,1.3,1);G.add(sp);
   dizi(x,y,z,2,.26,1.15);
   {const P=[];for(let j=0;j<=12;j++){const u=j/12,b=a+u*2*Math.PI/n;P.push(V(Math.cos(b)*R,y-.02-Math.sin(Math.PI*u)*.85,Math.sin(b)*R))}tube(P,.013);for(let j=1;j<12;j++)put(sph,cry,P[j].x,P[j].y,P[j].z,j===6?.095:.06);tel(P[6].x,P[6].y,P[6].y-.2,P[6].z);tas(P[6].x,P[6].y-.2,P[6].z,1.25)}
   for(let j=0;j<2;j++){const b=a+(j+.5)*Math.PI/n;dizi(Math.cos(b)*R*.72,y-.55,Math.sin(b)*R*.72,j?2:3,.3,1.05)}
  }});
 L.forEach(e=>{const im=new T.InstancedMesh(e.g,e.m,e.l.length);e.l.forEach((m,i)=>im.setMatrixAt(i,m));im.frustumCulled=false;G.add(im)});
 return G}
S.updateMatrixWorld(true);
const solid=[];S.traverse(m=>{if(m.isMesh)solid.push(m)});
const rc=new T.Raycaster();
[-1,1].forEach(q=>{const x=q*Math.abs(H_XB[4]),z=H_ZM;
 /* asılma noktasındaki en alçak ahşap/tavan yüzeyi */
 let top=28.15;[[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]].forEach(([dx,dz])=>{rc.set(V(x+dx,21,z+dz),V(0,1,0));const h=rc.intersectObjects(solid,false)[0];if(h)top=Math.min(top,h.point.y)});
 const all=new T.Group();all.userData={noMap:1,yeni:1};all.position.set(x,0,z);S.add(all);
 const body=build();body.scale.set(K*1.15,K,K*1.15);body.position.y=LOW-BOT*K+.33;all.add(body);
 const add=(g,py)=>{const m=new T.Mesh(g,gold);m.position.y=py;all.add(m);return m};
 add(new T.CylinderGeometry(.8,.8,.14,32),top-.07);add(new T.CylinderGeometry(.5,.25,.3,24),top-.29);
 const boy=1.704*(top-.44-18.98);/* 1,42 x 1,2 */body.position.y=top-.44-boy-.25-22.6*K;/* 1,3 x 1,5 = 1,95 */
 const end=body.position.y+22.6*K+.25,step=.12,len=top-.44-end,cnt=Math.ceil(len/step),ch=new T.InstancedMesh(new T.TorusGeometry(.075,.029,6,12),gold,cnt),o=new T.Object3D();
 for(let i=0;i<cnt;i++){o.position.set(0,top-.5-i*len/cnt,0);o.rotation.y=i%2*Math.PI/2;o.updateMatrix();ch.setMatrixAt(i,o.matrix)}ch.frustumCulled=false;all.add(ch)});
}catch(e){console.error('v144:',e)}})();

/* v213: orta salona ait nesneler ve çarpışma kutuları sağ koridorun ucuna taşınır */
if(performance.now()-__nt>40)await __nefes(0.942);window.__mvStart=()=>{const n0=S.children.length,w0=W.length;return hallOnly=>{const dx=CR.mx,dz=CR.mz,bx=new T.Box3(),v=new T.Vector3();
 const mv=o=>{o.position.x+=dx;o.position.z+=dz;o.updateMatrix()};
 const go=o=>{if(!hallOnly){mv(o);return}if(o.isInstancedMesh)return;if(o.isLight){if(Math.abs(o.position.x)<30)mv(o);return}
  o.updateMatrixWorld(true);bx.setFromObject(o);if(bx.isEmpty())return;if(bx.min.x>-30&&bx.max.x<30){mv(o);return}
  if(o.isMesh){const g=o.geometry=o.geometry.clone(),P=g.attributes.position,inv=new T.Matrix4().copy(o.matrixWorld).invert();let hit=0;
   for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);if(Math.abs(v.x)<30){v.x+=dx;v.z+=dz;v.applyMatrix4(inv);P.setXYZ(i,v.x,v.y,v.z);hit=1}}
   if(hit){P.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere()}}
  else o.children.slice().forEach(go)};
 S.children.slice(n0).forEach(go);
 for(let i=w0;i<W.length;i++){const q=W[i];if(!hallOnly||(q.x1>-30&&q.x2<30))W[i]=Object.assign({},q,{x1:q.x1+dx,x2:q.x2+dx,z1:q.z1+dz,z2:q.z2+dz})}}};
/* ===== v223: orta salon zemin kat şantiyesi: ortak malzemeler (büyük kabartmalı tuğla, taşlı beton, dokulu sunta, sıva) ===== */
if(performance.now()-__nt>40)await __nefes(0.945);const RS=(()=>{let sd=777;const rn=()=>(sd=sd*16807%2147483647)/2147483647,o={rn};
 /* döşenebilir gürültü */
 const hs=(x,y,s)=>{let h=(x*374761393+y*668265263+s*974634777)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
 const vn=o.vn=(x,y,p,s)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),m=q=>((q%p)+p)%p,a=m(i),b=m(i+1),c=m(j),d=m(j+1),A=hs(a,c,s),B=hs(b,c,s),C_=hs(a,d,s),D_=hs(b,d,s);return A+(B-A)*u+(C_-A)*v+(A-B-C_+D_)*u*v};
 const ctex=(w,h,f,srgb)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb!==0)t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};o.tex=ctex;
 const nrm=o.nrm=(H,n,k)=>ctex(n,n,g=>{const im=g.createImageData(n,n),d=im.data;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const l=H[y*n+(x+n-1)%n],r=H[y*n+(x+1)%n],u=H[((y+n-1)%n)*n+x],b=H[((y+1)%n)*n+x];let a=(l-r)*k,c=(b-u)*k,q=1/Math.hypot(a,c,1),i=(y*n+x)*4;d[i]=(a*q*.5+.5)*255;d[i+1]=(c*q*.5+.5)*255;d[i+2]=(q*.5+.5)*255;d[i+3]=255}g.putImageData(im,0,0)},0);
 const std=o.std=(c,r,m,e)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:m||0},e||{}));
 /* --- v224 tuğla: 42 x 14 cm; doku 8 x 24 tuğla = 3,36 x 3,36 m, dünya koordinatına oturur; göz hizasında ayrıca gerçek kabartma --- */
 o.bw=.42;o.bh=.14;let bm=null;o.brick=()=>{if(bm)return bm;const n=1536,H=new Float32Array(n*n),bx=n/8,by=n/24;
  const tb=(c,s)=>{const a=new Float32Array(262144);for(let y=0;y<512;y++)for(let x=0;x<512;x++)a[y*512+x]=vn(x/c,y/c,512/c,s);return a},N1=tb(64,3),N2=tb(16,5),N3=tb(4,9),N4=tb(2,15);
  const pal=[[148,82,62],[132,70,54],[160,96,74],[116,62,50],[141,90,72],[168,110,86],[124,76,64],[104,60,52],[152,104,84]],mo=[186,177,160];
  const map=ctex(n,n,g=>{const im=g.createImageData(n,n),d=im.data;
   for(let y=0;y<n;y++){const yu=n-1-y,r=Math.floor(yu/by),fy=yu-r*by;for(let x=0;x<n;x++){const xs=(x+(r%2?bx/2:0))%n,c=Math.floor(xs/bx),fx=xs-c*bx,id=r*8+c,k1=hs(id,1,7),k2=hs(id,2,7),k3=hs(id,3,7),k4=hs(id,4,7);
    const q=(y&511)*512+(x&511),q2=((y+((id*67)&511))&511)*512+((x+((id*131)&511))&511),w1=N1[q2],w2=N2[q2],w3=N3[q],w4=N4[q];
    const e=Math.min(fx,bx-fx,fy,by-fy)-4.6-(N2[q]-.5)*3.6-(w3-.5)*3.4,t=Math.max(0,Math.min(1,e/5)),s=t*t*(3-2*t);
    /* yüzey: ince pürüz, gözenek, çatlak, kopuk köşe */
    const por=Math.max(0,w3-.7)*2.2*(.4+k1),cr=0,chip=k3>.6?Math.max(0,w2*1.25-.42-e/17):0;
    const h=s*(.74+.26*k1+((fx/bx-.5)*(k2-.5)+(fy/by-.5)*(k3-.5))*.3+(w2-.5)*.2+(w3-.5)*.17+(w4-.5)*.12-por*.35-cr*.3-Math.min(.5,chip*.9))+(1-s)*(.1+(w3-.5)*.16+(w4-.5)*.1);H[y*n+x]=h;
    const p=pal[Math.floor(k4*9)],lm=Math.max(0,w1-.6)*(k1>.55?1.5:.35),so=Math.max(0,.42-w1)*(k2>.6?1.5:.3),top=.8+.2*fy/by;
    const k=(.74+.3*w2+.3*(w3-.5)+.26*(w4-.5))*(.55+.45*Math.min(1,Math.max(0,e)/9))*(1-por*.5)*(1-cr*.6)*(1-so)*top*1.5,sh=1-.5*Math.max(0,Math.min(1,(fy-by+9)/9)),i=(y*n+x)*4;
    for(let a=0;a<3;a++){let b=p[a];b+=([188,118,90][a]-b)*Math.min(1,chip*1.3);b=b*(1-lm*.75)+[196,186,170][a]*lm*.75;const m=mo[a]*(.56+.34*w3+.3*w4+.16*(N1[q]-.5))*sh*(.66+.34*Math.min(1,Math.max(0,-e)/3));d[i+a]=b*k*s+m*(1-s)}d[i+3]=255}}
   g.putImageData(im,0,0)});
  bm=std('#ffffff',.97,0,{map,normalMap:nrm(H,n,5.5),normalScale:new T.Vector2(1.5,1.5)});
  bm.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
{vec4 q=vec4(transformed,1.);vec3 n=objectNormal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
#endif
q=modelMatrix*q;n=abs(normalize(mat3(modelMatrix)*n));
vUv=(n.x>.5?q.zy:n.y>.5?q.xz:q.xy)/vec2(3.36,3.36);}`)};return bm};
 /* --- sol kanattaki taşlı betonun aynısı (2 m karo) + büyük leke katmanı --- */
 let bt=null;o.beton=(w,d)=>{if(!bt)bt=ctex(1024,1024,g=>{g.fillStyle='#8d8a84';g.fillRect(0,0,1024,1024);
   for(let i=0;i<26;i++){const x=rn()*1024,y=rn()*1024,r=70+rn()*150,a=.05+rn()*.09,c=i%2?'50,46,40':'190,186,176';[-1024,0,1024].forEach(a1=>[-1024,0,1024].forEach(b1=>{const q=g.createRadialGradient(x+a1,y+b1,4,x+a1,y+b1,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x+a1-r,y+b1-r,2*r,2*r)}))}
   for(let i=0;i<36000;i++){const k=80+rn()*110|0;g.fillStyle='rgb('+k+','+k+','+(k-5)+')';g.fillRect(rn()*1024,rn()*1024,1+rn()*2,1+rn()*2)}
   for(let i=0;i<1040;i++){g.fillStyle=['#6d685f','#aaa397','#575450','#99907f'][i%4];g.beginPath();g.ellipse(rn()*1024,rn()*1024,3+rn()*8,2+rn()*5,rn()*3,0,7);g.fill()}
   g.strokeStyle='rgba(45,42,38,.55)';for(let i=0;i<5;i++){let x=rn()*1024,y=rn()*1024,a=rn()*6.3;g.lineWidth=1+rn()*1.5;g.beginPath();g.moveTo(x,y);for(let k=0;k<14;k++){a+=(rn()-.5)*1.1;x+=Math.cos(a)*18;y+=Math.sin(a)*18;g.lineTo(x,y)}g.stroke()}});
  const t=bt.clone();t.needsUpdate=true;t.repeat.set(w/4,d/4);return std('#ffffff',.96,0,{map:t,bumpMap:t,bumpScale:.018})};
 /* --- dokulu sunta (OSB) levha --- */
 let ob=null;o.osb=()=>ob||(ob=std('#ffffff',.9,0,{map:ctex(512,1024,(g,a,b)=>{g.fillStyle='#b98a52';g.fillRect(0,0,a,b);for(let i=0;i<7200;i++){g.save();g.translate(rn()*a,rn()*b);g.rotate(rn()*3.14);g.fillStyle=['#d3a96c','#8f6434','#c49658','#a87b45','#e0bd83','#9c7040'][i%6];g.fillRect(-14,-4,10+rn()*36,2+rn()*8);g.fillStyle='rgba(50,30,10,.28)';g.fillRect(-14,3,10+rn()*26,1);g.restore()}
   g.strokeStyle='rgba(45,28,12,.8)';g.lineWidth=6;g.strokeRect(0,0,a,b);g.fillStyle='#4a4640';[16,a/2,a-16].forEach(x=>{for(let y=20;y<b;y+=123){g.beginPath();g.arc(x,y,4.5,0,7);g.fill()}})})}));const _osb=o.osb;o.osb=()=>{const m=_osb();if(!m.bumpMap){m.bumpMap=m.map;m.bumpScale=.012}return m};
 o.siva=std('#cbbfa8',1,0,{map:ctex(512,512,g=>{g.fillStyle='#eee';g.fillRect(0,0,512,512);for(let i=0;i<20000;i++){const k=165+rn()*90|0;g.fillStyle='rgba('+k+','+k+','+(k-8)+',.7)';g.fillRect(rn()*512,rn()*512,1+rn()*4,1+rn()*4)}for(let i=0;i<14;i++){let x=rn()*512,y=rn()*512,a=rn()*6;g.strokeStyle='rgba(90,78,60,.5)';g.lineWidth=1+rn();g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){a+=(rn()-.5);x+=Math.cos(a)*16;y+=Math.sin(a)*16;g.lineTo(x,y)}g.stroke()}})});o.siva.map.repeat.set(.5,.5);
 return o})();
/* ===== v184: yan koridorlar (kapıların arkası): kapıdan çıkınca dışa, uzak duvara doğru kıvrılır, bir kez daha salonun ortasına döner ve iki kol ortadaki salonda (ana salonun yarısı) buluşur. Duvar kâğıdı, parke, lambri (ana salondaki bordo çıta profili), kaset tavan + korniş, avize ve ışık salonla aynı dilde; her duvar çarpışmalı. Nihai koordinatlarla kurulur ===== */
if(performance.now()-__nt>40)await __nefes(0.948);(function(){try{const mv=window.__mvStart();
const {w,W:WH,Hc,Ui,Lv,Rx,RL}=CR,u0=HX+7.15,UA=Ui-2*w,L3=Lv-2*CR.w3,vc=Lv-CR.w3,vA=CR.vA,vB=vA+RL,zr=(H_ZD-vB+H_ZD-CR.vU)/2,zA=H_ZD-vB,zB=H_ZD-vA,zc=H_ZD-vc,pap=paper();
const mk=(c,r,ei)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:0,emissive:c,emissiveIntensity:ei,side:2});
const mBm=mk('#4a2c1b',.7,.1),crownMat=new T.MeshStandardMaterial({color:'#f4efe4',roughness:.55,metalness:.02});
const crownSh=new T.Shape();crownSh.moveTo(0,0);crownSh.lineTo(.24,0);crownSh.lineTo(.24,-.04);crownSh.lineTo(.21,-.04);crownSh.lineTo(.21,-.07);crownSh.quadraticCurveTo(.21,-.20,.10,-.24);crownSh.lineTo(.10,-.27);crownSh.lineTo(.16,-.27);crownSh.lineTo(.16,-.31);crownSh.lineTo(.12,-.31);crownSh.lineTo(.12,-.34);crownSh.lineTo(0,-.34);crownSh.lineTo(0,0);
const LG=new T.Group();LG.userData.noMap=1;S.add(LG);
/* --- dünya koordinatlı yardımcılar --- */
const box=(x1,x2,z1,z2,y0,y1,m)=>{const o=new T.Mesh(new T.BoxGeometry(x2-x1,y1-y0,z2-z1),m);o.position.set((x1+x2)/2,(y0+y1)/2,(z1+z2)/2);LG.add(o);return o};
const wallW=(x1,x2,z1,z2)=>{box(x1,x2,z1,z2,0,Hc,pap);W.push({x1,x2,z1,z2})};
const floorW=(x1,x2,z1,z2)=>{const o=new T.Mesh(new T.PlaneGeometry(x2-x1,z2-z1),fm(x2-x1,z2-z1));o.rotation.x=-Math.PI/2;o.position.set((x1+x2)/2,.004,(z1+z2)/2);LG.add(o)};
const crown=(ax,az,bx_,bz,nx,nz,y=Hc)=>{const ry=nx>0?0:nx<0?Math.PI:nz>0?-Math.PI/2:Math.PI/2,ex=Math.sin(ry),ez=Math.cos(ry),L=Math.hypot(bx_-ax,bz-az);let px=ax,pz=az;if((bx_-ax)*ex+(bz-az)*ez<0){px=bx_;pz=bz}
 const g=new T.Group();g.position.set(px,y,pz);g.rotation.y=ry;g.add(new T.Mesh(new T.ExtrudeGeometry(crownSh,{depth:L,bevelEnabled:false,curveSegments:10}),crownMat));
 if(typeof crownTex!=='undefined'){const t=crownTex.clone();t.needsUpdate=true;t.repeat.set(Math.max(1,Math.round(L/.16)),1);const d=new T.Mesh(new T.PlaneGeometry(L,.04),new T.MeshStandardMaterial({map:t,roughness:.6}));d.rotation.y=Math.PI/2;d.position.set(.162,-.29,L/2);g.add(d)}LG.add(g)};
/* lambri: ana salondaki WallWainscoting (bordo süpürgelik + kabartmalı kasetler + taç çıta) aynen; bu bloğa ait ayrı bir ağ olarak çizilir */
WG.p=[];WG.n=[];WG.u=[];WG.c=[];WG.i=[];WG.k=0;
const seg=(ax,az,bx_,bz,nx,nz,skA,skB)=>{const sk=[];if(skA)sk.push([ax,az]);if(skB)sk.push([bx_,bz]);WallWainscoting(ax,az,bx_,bz,nx,nz,{sk});crown(ax,az,bx_,bz,nx,nz)};
/* --- kapı ağzından salona: her iki yan için --- */
const lights=[],Hr=CR.Hr,zU=H_ZD-CR.vU,yL=12.6,yT=12.98;
/* v189: yalnız orta salon yüksek: duvar, lambri ve korniş */
const wallR=(x1,x2,z1,z2)=>{box(x1,x2,z1,z2,0,Hr,RS.brick())/* v223 */;W.push({x1,x2,z1,z2})};
[-1,1].forEach(s=>{
 const X=u=>s*u,Z=v=>H_ZD-v,rg=(ua,ub,va,vb)=>{const xa=X(ua),xb=X(ub),za=Z(va),zb=Z(vb);return[Math.min(xa,xb),Math.max(xa,xb),Math.min(za,zb),Math.max(za,zb)]};
 const wl=(ua,ub,va,vb)=>{const[x1,x2,z1,z2]=rg(ua,ub,va,vb);wallW(x1,x2,z1,z2)};
 const fl=(ua,ub,va,vb)=>{const[x1,x2,z1,z2]=rg(ua,ub,va,vb);floorW(x1,x2,z1,z2)};
 const sol=s<0,CUT=sol?u0+18:HX+CR.gap+.3,oa=sol?zc-w:zc,ob=sol?zc+w:zc,um=(u0+CUT)/2;
 if(sol){wl(u0,CUT+.3,-WH-.15,-w);wl(u0,CUT+.3,w,WH+.15)}else[[-WH-.15,-w],[w,WH+.15]].forEach(([a,b])=>{const[x1,x2,z1,z2]=rg(u0,CUT-.06,a,b);box(x1,x2,z1,z2,0,Hc,RS.brick());W.push({x1,x2,z1,z2})});/* v224: giriş koridoru tuğla */if(sol)wl(CUT,CUT+.3,-w,w);fl(u0,sol?CUT+.3:CUT,-WH-.15,WH+.15);
 /* salon yan duvarı (x=±Rx): kol 3'ün girdiği 5,1 m'lik ağız dışında kapalı */
  {const xa=s*Rx,xb=s*(Rx+.3),x1=Math.min(xa,xb),x2=Math.max(xa,xb),zq1=H_ZD-CR.vO-CR.hwO,zq2=H_ZD-CR.vO+CR.hwO;
   const brk=RS.brick();if(!sol){box(x1,x2,zA-.3,zU,0,CR.yF,brk);box(x1,x2,zA-.3,zq1,CR.yF,Hr,brk);box(x1,x2,zq2,zU,CR.yF,Hr,brk);box(x1,x2,zq1,zq2,CR.yC,Hr,brk)}else box(x1,x2,zA-.3,oa,0,Hr,brk);
   W.push({x1,x2,z1:zA-.3,z2:oa});
   if(sol)box(x1,x2,ob,zU,0,Hr,brk);box(x1,x2,zU,zB+.3,0,yT,brk);W.push({x1,x2,z1:ob,z2:zB+.3});if(sol)box(x1,x2,oa,ob,Hc-.02,Hr,brk)}
 /* iç yüzler: lambri + korniş; (u,v,normal) -> dünya */
 const sg=(ua,va,ub,vb,nu,nv,skA,skB)=>seg(X(ua),Z(va),X(ub),Z(vb),s*nu,-nv,skA,skB);
 if(sol){sg(u0,-w,CUT,-w,0,1,false,true);sg(u0,w,CUT,w,0,-1,false,true)}else{crown(X(u0),Z(-w),X(CUT),Z(-w),0,-1);crown(X(u0),Z(w),X(CUT),Z(w),0,1)}if(sol){sg(CUT,-w,CUT,w,-1,0,true,true);
   const c=document.createElement('canvas');c.width=1024;c.height=384;const g=c.getContext('2d');
  g.fillStyle='#e9dfcb';g.fillRect(0,0,1024,384);g.strokeStyle='#5a1a1e';g.lineWidth=14;g.strokeRect(20,20,984,344);
  g.fillStyle='#4a1519';g.textAlign='center';g.textBaseline='middle';g.font='bold 76px Georgia,serif';g.fillText('RESTORASYON ÇALIŞMASI',512,150,930);g.font='44px Georgia,serif';g.fillText('Bu bölüm geçici olarak kapalıdır',512,262,930);
  const t=new T.CanvasTexture(c),o=new T.Mesh(new T.PlaneGeometry(3.6,1.35),new T.MeshBasicMaterial({map:t,color:'#cfc8bc'}));o.rotation.y=Math.PI/2;LG.add(o);
 /* v218: sol kanat restorasyon şantiyesi */
 try{let sd=41;const rn=()=>(sd=sd*16807%2147483647)/2147483647,
 tex=(W_,H,f)=>{const c=document.createElement('canvas');c.width=W_;c.height=H;f(c.getContext('2d'),W_,H);const t=new T.CanvasTexture(c);try{csFix(t)}catch(e){}return t},
 mat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.85,side:2},o)),
 add=(g,m,u,y,v,ry)=>{const q=new T.Mesh(g,m);q.position.set(X(u),y,Z(v));q.rotation.y=ry||0;q.userData.noMap=1;LG.add(q);return q},
 bx=(u,y,v,du,h,dv,m)=>add(new T.BoxGeometry(du,h,dv),m,u,y,v),
 rod=(a,b,r,m)=>{const A=new T.Vector3(X(a[0]),a[1],Z(a[2])),B=new T.Vector3(X(b[0]),b[1],Z(b[2])),d=B.clone().sub(A),q=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),m);q.position.copy(A).addScaledVector(d,.5);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());LG.add(q)},
 blok=(ua,ub,va,vb)=>{const[x1,x2,z1,z2]=rg(ua,ub,va,vb);W.push({x1,x2,z1,z2})},
 osb=mat('#ffffff',{map:tex(256,512,(g,a,b)=>{g.fillStyle='#b98a52';g.fillRect(0,0,a,b);for(let i=0;i<1700;i++){g.save();g.translate(rn()*a,rn()*b);g.rotate(rn()*3.14);g.fillStyle=['#d3a96c','#8f6434','#c49658','#a87b45','#e0bd83'][i%5];g.fillRect(-12,-3,8+rn()*22,2+rn()*6);g.restore()}g.fillStyle='#4a3a28';[10,a-10].forEach(x=>{for(let y=14;y<b;y+=96){g.beginPath();g.arc(x,y,3,0,7);g.fill()}})})}),
 ahsap=mat('#a77b48'),celik=mat('#8b9096',{metalness:.7,roughness:.4}),pirinc=mat('#c9a24a',{metalness:.8,roughness:.3}),kadife=mat('#6e1220'),koyu=mat('#3a2616'),
 yazi=(lines,bg,fg,W_,H)=>mat('#ffffff',{map:tex(512,Math.round(512*H/W_),(g,a,b)=>{g.fillStyle=bg;g.fillRect(0,0,a,b);g.strokeStyle=fg;g.lineWidth=12;g.strokeRect(14,14,a-28,b-28);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';lines.forEach((l,i)=>{g.font=(i?'30px':'bold 46px')+' Georgia,serif';g.fillText(l,a/2,b*(i+1)/(lines.length+1),a-60)})})});
 /* uç duvar: OSB kaplama */
 const pw=2*w/Math.ceil(2*w/1.22);for(let v=-w+pw/2;v<w;v+=pw)for(let y=0;y<Hc-.05;y+=2.44){const h=Math.min(2.43,Hc-y);bx(CUT-.19,y+h/2,v,.04,h,pw-.015,osb)}
 /* v220: sade, klasik çift kanatlı kapı */
 const mes=mat('#6b4426',{roughness:.55}),mes2=mat('#4a2d18',{roughness:.6});
 [-1,1].forEach(q=>{[[1.12,.2,.1],[1.12,.11,.15],[1.19,.035,.18]].forEach(([v,a,d])=>bx(CUT-.21-d/2,1.82,q*v,d,3.64,a,mes2));bx(CUT-.33,.2,q*1.12,.22,.34,.26,mes2);
  bx(CUT-.25,1.8,q*.51,.07,3.56,1.0,mes);[[2.72,1.35],[1.55,.62],[.64,.8]].forEach(([y,h])=>{[-.34,.34].forEach(d=>bx(CUT-.3,y,q*.51+d,.035,h,.05,mes2));[-1,1].forEach(k=>bx(CUT-.3,y+k*(h/2-.025),q*.51,.035,.05,.73,mes2));bx(CUT-.295,y,q*.51,.02,h-.2,.52,mes)});
  bx(CUT-.3,1.3,q*.11,.02,.38,.09,pirinc);rod([CUT-.3,1.36,q*.11],[CUT-.38,1.36,q*.11],.018,pirinc);rod([CUT-.38,1.36,q*.11],[CUT-.38,1.36,q*.28],.022,pirinc)});
 [[3.68,.1,2.5,.14],[3.9,.36,2.34,.1],[4.11,.07,2.66,.2],[4.17,.05,2.78,.24]].forEach(([y,h,g,d])=>bx(CUT-.21-d/2,y,0,d,h,g,mes2));bx(CUT-.34,.08,0,.3,.05,2.4,mes2);
 add(new T.PlaneGeometry(1.5,.28),yazi(['PERSONEL GİRİŞİ'],'#e9dfcb','#4a1519',1.5,.28),CUT-.315,3.9,0,Math.PI/2);
 o.position.set(X(CUT-.24),4.95,Z(0));o.scale.setScalar(.72);
 /* v220: 10 cm kalın sıva kenarı + içeride tek tek tuğlalar */
 const siva=mat('#c9bda5',{roughness:1,map:tex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<5000;i++){const k=150+rn()*105|0;g.fillStyle='rgb('+k+','+k+','+(k-8)+')';g.fillRect(rn()*256,rn()*256,1+rn()*3,1+rn()*3)}})}),harc=mat('#8f8474',{roughness:1}),tm=mat('#ffffff',{roughness:.95,map:tex(128,64,g=>{g.fillStyle='#ddd';g.fillRect(0,0,128,64);for(let i=0;i<700;i++){const k=130+rn()*125|0;g.fillStyle='rgb('+k+','+k+','+k+')';g.fillRect(rn()*128,rn()*64,2+rn()*4,2+rn()*3)}})}),BR=[];
 const yama=(u,q,y,a,b,off)=>{const P=[];for(let i=0;i<28;i++){const t=i/28*6.283,r=.78+rn()*.22;P.push([Math.cos(t)*a/2*r,Math.sin(t)*b/2*r])}
  const In=P.map(([x,h])=>[x*.8,h*.8]),sh=new T.Shape(P.map(p=>new T.Vector2(...p)));sh.holes.push(new T.Path(In.map(p=>new T.Vector2(...p))));
  const G_=new T.Group();G_.position.set(X(u),y,Z(q*(w-(off||0))));G_.rotation.y=q>0?0:Math.PI;LG.add(G_);
  G_.add(new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:true,bevelSize:.035,bevelThickness:.025,bevelOffset:-.02,bevelSegments:1}),siva));
  const arka=new T.Mesh(new T.ShapeGeometry(new T.Shape(In.map(p=>new T.Vector2(...p)))),harc);arka.position.z=.008;G_.add(arka);G_.updateMatrixWorld();
  const ic=(x,h)=>{let c=false;In.forEach((p,i)=>{const r=P[i],k=In[(i+27)%28],m=[(p[0]+r[0])/2,(p[1]+r[1])/2],n=[(k[0]+P[(i+27)%28][0])/2,(k[1]+P[(i+27)%28][1])/2];if((m[1]>h)!==(n[1]>h)&&x<(n[0]-m[0])*(h-m[1])/(n[1]-m[1])+m[0])c=!c});return c};
  for(let r=0,h=-b/2;h<b/2;h+=.105,r++)for(let x=-a/2-(r%2)*.14;x<a/2;x+=.28)if(ic(x,h))BR.push(G_.localToWorld(new T.Vector3(x,h,.028+rn()*.012)))};
 [[2.6,1,3.6,3,2.8],[6.4,-1,4.4,3.8,3.2],[9.6,1,5.6,2.8,3.6],[13,-1,3.4,3,3.4],[15.6,1,4,2.6,3],[12,1,8.6,2.6,1.8],[4.5,-1,8,2.2,1.8]].forEach(([u,q,y,a,b])=>yama(u0+u,q,y,a,b));
 [[6,1],[11,-1],[14,1]].forEach(([u,q])=>yama(u0+u,q,.68,2,1.2,.15));
 {const im=new T.InstancedMesh(new T.BoxGeometry(.262,.088,.045),tm,BR.length),M4=new T.Matrix4(),R=['#9a4a33','#86402f','#a85a3e','#72362a','#93503a','#b06a48'];BR.forEach((v,i)=>{M4.makeTranslation(v.x,v.y,v.z);im.setMatrixAt(i,M4);im.setColorAt(i,new T.Color(R[rn()*6|0]))});im.userData.noMap=1;LG.add(im)}
 /* duvara dayalı iki sökük lambri panosu */
 const bordo=mat('#3a0e13',{roughness:.7}),bordo2=mat('#571a21',{roughness:.65});
 [[2.1,-1],[3.3,1]].forEach(([u,q])=>{bx(u0+u,.62,q*(w-.3),1.1,1.1,.05,bordo);[-1,1].forEach(j=>{bx(u0+u,.62+j*.38,q*(w-.34),.86,.05,.03,bordo2);bx(u0+u+j*.41,.62,q*(w-.34),.05,.8,.03,bordo2)})});
 /* U iskele: iki yan duvar + kapı duvarı; kapı ağzı açık */
 const kat=[2.2,4.4,6.6],kurG=new T.SphereGeometry(.055,8,6),ayak=(u,v)=>{rod([u,.08,v],[u,7.7,v],.035,celik);bx(u,.07,v,.2,.04,.2,koyu);kat.forEach(y=>add(kurG,koyu,u,y,v))};
 const hat=(a,b,y)=>{rod([a[0],y,a[1]],[b[0],y,b[1]],.028,celik);rod([a[0],y+.95,a[1]],[b[0],y+.95,b[1]],.022,celik);rod([a[0],y-2.12,a[1]],[b[0],y,b[1]],.016,celik)};
 [-1,1].forEach(q=>{const U=[u0+9,u0+11.9,u0+14.8,CUT-1.3],va=q*(w-1.05),vb=q*(w-.3);U.forEach((u,i)=>{ayak(u,va);ayak(u,vb);kat.forEach(y=>{rod([u,y,va],[u,y,vb],.028,celik);if(i){[va,vb].forEach(v=>hat([U[i-1],v],[u,v],y));[0,1,2].forEach(k=>bx((U[i-1]+u)/2,y+.06,va+q*(.13+k*.25),u-U[i-1]+.1,.05,.235,ahsap))}})});blok(U[0]-.1,CUT,Math.min(va,q*w)-.05,Math.max(va,q*w)+.05)});
 [CUT-1.3,CUT-.55].forEach(u=>{[-1.75,1.75].forEach(v=>ayak(u,v));[-1,1].forEach(q=>[2.2,4.4,6.6].forEach(y=>hat([u,q*1.75],[u,q*(w-.3)],y)))});
 [-1,1].forEach(q=>{kat.forEach(y=>[0,1,2].forEach(k=>bx(CUT-1.18+k*.26,y+.075,q*2.35,.245,.05,1.2,ahsap)));blok(CUT-1.4,CUT,Math.min(q*1.45,q*w),Math.max(q*1.45,q*w));
  const v=q*(w-1.12);[0,.45].forEach(d=>rod([u0+10.2+d,.08,v],[u0+10.2+d,3.2,v],.025,ahsap));for(let y=.35;y<3.1;y+=.28)rod([u0+10.2,y,v],[u0+10.65,y,v],.018,ahsap)});
 /* v220: bu kanatta parke yok: taşlı beton, üstünde kenardan kenara pürüzlü naylon */
 const L_=CUT-u0,beton=tex(512,512,g=>{g.fillStyle='#8d8a84';g.fillRect(0,0,512,512);for(let i=0;i<9000;i++){const k=80+rn()*110|0;g.fillStyle='rgb('+k+','+k+','+(k-5)+')';g.fillRect(rn()*512,rn()*512,1+rn()*2,1+rn()*2)}for(let i=0;i<260;i++){g.fillStyle=['#6d685f','#aaa397','#575450','#99907f'][i%4];g.beginPath();g.ellipse(rn()*512,rn()*512,3+rn()*8,2+rn()*5,rn()*3,0,7);g.fill()}});
 beton.wrapS=beton.wrapT=T.RepeatWrapping;beton.repeat.set(L_/2,w);
 const zem=(y,m)=>add(new T.PlaneGeometry(L_,2*w).rotateX(-Math.PI/2),m,u0+L_/2,y,0);zem(.042,mat('#ffffff',{map:beton,roughness:1}));
 const purz=tex(256,256,g=>{for(let i=0;i<256;i+=2)for(let j=0;j<256;j+=2){const k=90+rn()*80|0;g.fillStyle='rgb('+k+','+k+','+k+')';g.fillRect(i,j,2,2)}});purz.wrapS=purz.wrapT=T.RepeatWrapping;purz.repeat.set(L_,2*w);
 zem(.05,mat('#e4eef0',{transparent:true,opacity:.22,roughness:.28,metalness:.1,bumpMap:purz,bumpScale:.6,depthWrite:false}));
 /* bariyer: ortası kapıya geçiş için açık */
 const bu=CUT-2.5,V=[-w+1.2,-1.05,1.05,w-1.2];V.forEach(v=>{rod([bu,.1,v],[bu,1.05,v],.035,pirinc);add(new T.CylinderGeometry(.19,.21,.05,24),pirinc,bu,.08,v);add(new T.SphereGeometry(.065,12,8),pirinc,bu,1.1,v);blok(bu-.12,bu+.12,v-.12,v+.12)});
 [[V[0],V[1]],[V[2],V[3]]].forEach(([a,b])=>LG.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([0,.25,.5,.75,1].map(t=>new T.Vector3(X(bu),1-.2*Math.sin(Math.PI*t),Z(a+(b-a)*t)))),24,.03,8),kadife)));
 [-1.05,1.05].forEach(v=>{const U=[bu,bu+.85,bu+1.7];U.forEach((u,i)=>{if(!i)return;rod([u,.08,v],[u,1.05,v],.035,pirinc);add(new T.CylinderGeometry(.17,.19,.05,24),pirinc,u,.08,v);add(new T.SphereGeometry(.065,12,8),pirinc,u,1.1,v);
   LG.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([0,.25,.5,.75,1].map(t=>new T.Vector3(X(U[i-1]+.85*t),1-.14*Math.sin(Math.PI*t),Z(v)))),20,.03,8),kadife))});blok(bu,bu+1.8,v-.08,v+.08)});
 /* ayaklı şantiye projektörleri */
 [[u0+1.6,w-.8],[u0+8.4,-w+1.5]].forEach(([u,v],n)=>{[[.4,0],[-.2,.35],[-.2,-.35]].forEach(([a,b])=>rod([u+a,.08,v+b],[u,.9,v],.022,celik));rod([u,.85,v],[u,2.1,v],.028,celik);
  const H=new T.Group();H.position.set(X(u),2.25,Z(v));H.lookAt(X(u+3),1.2,Z(0));const k=(a,b,c,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(a,b,c),m);o.position.z=z;H.add(o)};k(.55,.38,.14,0,mat('#e0a21a'));k(.47,.3,.02,.08,new T.MeshBasicMaterial({color:'#fff2c4'}));LG.add(H);
  blok(u-.3,u+.45,v-.4,v+.4)});
 /* kanadı loşlaştır */
 (PORT.sonra||(PORT.sonra=[])).push(()=>{const B=new T.Box3(),C=new Map();S.updateMatrixWorld(true);S.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||!o.material.color||o.material.isMeshBasicMaterial)return;B.setFromObject(o);const[x1,x2,z1,z2]=rg(u0-.4,CUT+.4,-w-.4,w+.4);if(B.min.x<x1||B.max.x>x2||B.min.z<z1||B.max.z>z2)return;/* v243: bu duvarın öbür yüzü ana salona bakar, karartılmaz */if(o.material===paper()&&B.max.x>-51.5)return;let m=C.get(o.material);if(!m){m=o.material.clone();m.onBeforeCompile=o.material.onBeforeCompile;/* v227: desen ölçüsü korunur */m.color.multiplyScalar(.55);if(m.emissive)m.emissiveIntensity*=.3;C.set(o.material,m)}o.material=m})});
 /* ayaklı, ayrıntılı tabelalar */
 const tabela=(u,v,bas,renk,satir,alt)=>{const m=mat('#ffffff',{roughness:.6,map:tex(768,1024,g=>{g.fillStyle='#f3ecda';g.fillRect(0,0,768,1024);g.fillStyle=renk;g.fillRect(0,0,768,210);for(let x=-100;x<800;x+=90){g.fillStyle='#1a1208';g.beginPath();g.moveTo(x,960);g.lineTo(x+45,960);g.lineTo(x+109,1024);g.lineTo(x+64,1024);g.fill()}
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font='bold 66px Georgia,serif';g.fillText(bas,384,108,720);g.textAlign='left';satir.forEach((t,i)=>{const y=300+i*120;g.fillStyle=renk;g.beginPath();g.arc(90,y,34,0,7);g.fill();g.fillStyle='#fff';g.font='bold 40px sans-serif';g.fillText(i+1,78,y+2);g.fillStyle='#241a10';g.font='42px sans-serif';g.fillText(t,150,y,580);g.fillStyle='#c8bca0';g.fillRect(150,y+54,560,3)});
  g.textAlign='center';g.fillStyle=renk;g.font='italic bold 38px Georgia,serif';g.fillText(alt,384,900,700);g.strokeStyle='#241a10';g.lineWidth=14;g.strokeRect(7,7,754,1010)})});
  [-.5,.5].forEach(d=>{rod([u,.1,v+d],[u,2.1,v+d],.03,celik);bx(u-.05,.09,v+d,.55,.05,.09,celik)});bx(u,1.5,v,.05,1.44,1.1,koyu);add(new T.PlaneGeometry(1.02,1.36),m,u-.035,1.5,v,Math.PI/2);blok(u-.3,u+.15,v-.6,v+.6)};
 tabela(u0+4.8,w-.8,'RESTORASYON BİLGİSİ','#5a1a1e',['Sıva ve tuğla onarımı','Duvar kağıdı yenileme','Bordo lambri bakımı','Ahşap kapı onarımı'],muzeAdi+' · Yakında açılıyor');
 tabela(u0+3.4,-w+.8,'DİKKAT · ŞANTİYE','#b86a12',['Baret takmak zorunlu','İskeleye çıkmak yasak','Kaygan zemin','Yetkisiz giriş yasaktır'],'Güvenliğiniz için bariyeri geçmeyin');
 /* palette çimento torbaları, kum yığını, harç teknesi, kovalar */
 const torba=mat('#ffffff',{map:tex(256,128,g=>{g.fillStyle='#b9ab8c';g.fillRect(0,0,256,128);g.fillStyle='#8a2a1c';g.fillRect(0,28,256,60);g.fillStyle='#fff';g.font='bold 42px sans-serif';g.textAlign='center';g.fillText('ÇİMENTO',128,72);g.fillStyle='#3a3020';g.font='20px sans-serif';g.fillText('50 kg',128,114)})});
 const cu=u0+7.4,cv_=w-.75;[-.45,0,.45].forEach(d=>bx(cu,.12,cv_+d,1.25,.1,.14,ahsap));for(let r=0;r<4;r++)[-.31,.31].forEach(d=>{const g=new T.SphereGeometry(1,20,12),a=g.attributes.position;for(let i=0;i<a.count;i++){const f=c=>Math.sign(c)*Math.pow(Math.abs(c),.35);a.setXYZ(i,f(a.getX(i))*.3,f(a.getY(i))*.1,f(a.getZ(i))*.44)}g.computeVertexNormals();add(g,torba,cu+d+(rn()-.5)*.05,.27+r*.2,cv_,(rn()-.5)*.14)});blok(cu-.7,cu+.7,cv_-.55,w);
 const kum=new T.ConeGeometry(.75,.6,40,8),k_=kum.attributes.position;for(let i=0;i<k_.count;i++){const f=1+(rn()-.5)*.14;k_.setX(i,k_.getX(i)*f);k_.setZ(i,k_.getZ(i)*f)}kum.computeVertexNormals();add(kum,mat('#b79b6c',{roughness:1}),u0+5,.36,-w+.85);blok(u0+4.3,u0+5.7,-w,-w+1.55);
 const tu=u0+6.6,tv=-w+.8;bx(tu,.13,tv,.9,.1,.6,koyu);[-.45,.45].forEach(d=>bx(tu+d,.25,tv,.05,.2,.6,koyu));[-.3,.3].forEach(d=>bx(tu,.25,tv+d,.9,.2,.05,koyu));bx(tu,.24,tv,.84,.08,.54,mat('#8f8c84',{roughness:.5}));rod([tu-.1,.3,tv],[tu+.55,.95,tv+.2],.022,ahsap);
 [[7.5,-2.6],[7.95,-2.6]].forEach(([u,v])=>{add(new T.CylinderGeometry(.2,.16,.38,20,1,true),mat('#d8d4c8'),u0+u,.26,v);add(new T.CircleGeometry(.185,20).rotateX(-Math.PI/2),mat('#9a968c'),u0+u,.38,v)});
 }catch(e){console.error('v218 şantiye:',e)}}
  /* v188: kapı duvarının koridor yüzü: lambri, korniş, ahşap kapı kasası ve kemer üstü boşluk dolgusu */
 {const xf=s*u0,nx=s,cw=2.27;
  if(sol){WallWainscoting(xf,Z(-w),xf,Z(-cw),nx,0,{});WallWainscoting(xf,Z(cw),xf,Z(w),nx,0,{})}
  crown(xf,Z(-w),xf,Z(w),nx,0);
  const bx2=(y0,y1,v0,v1,m,d0,d1)=>{const[x1,x2,z1,z2]=rg(u0+d0,u0+d1,v0,v1);box(x1,x2,z1,z2,y0,y1,m)};
  [-1,1].forEach(q=>bx2(0,5.3,q*2.02-.0+(q<0?-.25:0),q*2.02+(q>0?.25:0),mBm,0,.11));
  bx2(4.95,5.35,-2.27,2.27,mBm,0,.12);
  bx2(11.45,Hc+.05,-2.05,2.05,pap,-.29,-.005);}
 /* salonun x=±Rx duvarı iç yüzü */
 crown(s*Rx,zA,s*Rx,zU,-s,0,Hr);crown(s*Rx,zU,s*Rx,zB,-s,0,yL);
 
 /* tavan kirişleri ve kaset tavan */
 {const[x1,x2,z1,z2]=rg((sol?u0+8:um)-.15,(sol?u0+8:um)+.15,-w,w);box(x1,x2,z1,z2,Hc-.4,Hc-.02,mBm);if(typeof registerBayCeiling==='function'){const[a,b,c,d]=rg(u0,CUT,-w,w);registerBayCeiling(a,b,c,d,Hc,[a+.25,X(sol?u0+8:um),b-.25],[c+.25,d-.25],1.1,1.69,0,0,{mc:.18,op:[0,0,0,0]})}
  if(!sol){lights.push([X(um),Z(0)])/* v223: avize söküldü */}return}
});
/* --- ortadaki salon (ana salonun yarısı): x=±Rx, v=vA..vB --- */
wallR(-Rx-.3,Rx+.3,zA-.3,zA);box(-Rx-.3,Rx+.3,zB,zB+.3,0,yT,RS.brick());W.push({x1:-Rx-.3,x2:Rx+.3,z1:zB,z2:zB+.3});
/* v190: üst duvar (salonun galeri duvarı) + altındaki girinti tavanı */
box(-Rx-.3,Rx+.3,zU,zU+.3,yL,Hr,RS.brick());box(-Rx,Rx,zU+.3,zB,yL,yT,pap);
{const o=new T.Mesh(new T.PlaneGeometry(2*Rx,zB-zA),RS.beton(2*Rx,zB-zA));o.rotation.x=-Math.PI/2;o.position.set(0,.004,(zA+zB)/2);LG.add(o)}/* v223: parke söküldü, sol kanattaki taşlı beton */
crown(-Rx,zA,Rx,zA,0,1,Hr);crown(Rx,zU,-Rx,zU,0,-1,Hr);crown(Rx,zB,-Rx,zB,0,-1,yL);
[-Rx/3,Rx/3].forEach(x=>box(x-.15,x+.15,zA,zU,Hr-.4,Hr-.02,mBm));const zq=[1,2].map(i=>zA+(zU-zA)*i/3);zq.forEach(z=>box(-Rx,Rx,z-.15,z+.15,Hr-.4,Hr-.02,mBm));
{const xi=[-Rx/3,Rx/3],zi=zq;
 if(typeof registerBayCeiling==='function')registerBayCeiling(-Rx,Rx,zA,zU,Hr,[-Rx+.25,...xi,Rx-.25],[zA+.25,...zi,zU-.25],1.1,1.69,0,0,{mc:.18,op:[0,0,0,0]})}
[-2*Rx/3,0,2*Rx/3].forEach(x=>[zr-RL/4,zr,zr+RL/4].forEach(z=>{lights.push([x,z])}));
/* --- lambri ağı (tek parça) --- */
{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(WG.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(WG.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(WG.u,2));g.setAttribute('color',new T.Float32BufferAttribute(WG.c,3));g.setIndex(WG.i);
 const m=new T.Mesh(g,M('#290A0D',.7,.02,{vertexColors:true}));LG.add(m)}
/* --- ışık: salondaki gibi yumuşak, kısa menzilli (duvarlardan sızıp salonda leke yapmaz) --- */
lights.forEach(([x,z])=>{const l=new T.PointLight('#ffd9a0',1.15,18,2);if(Math.abs(x)<Rx&&z<=zB&&z>=zA){l.position.set(x,Hr*.5,z);l.distance=32;l.userData.os=1}else l.position.set(x,Hc-3,z);S.add(l);LS.push([l,l.userData.os?.72:1])});/* v223: salon genel ışığı kısıldı, şantiye projektörleri öne çıkar */
mv(true);
if(window.__recollect)window.__recollect();
}catch(e){console.error('v184 koridor:',e)}})();
/* ===== v200: orta salon merdiveni (revize): 33 geniş basamak, dokulu halı + ince pirinç çubuk, yumuşak korkuluk, parke balkon ===== */
if(performance.now()-__nt>40)await __nefes(0.950);(()=>{try{const mv=window.__mvStart();
const zU=H_ZD-CR.vU,zB=zU+CR.LD,HG=13.22,N=33/* v200: basamaklar %25 azaltıldı → her basamak %33 daha geniş/yüksek */,L=20.4,zb=zU-L,X=12,hw=3,G=new T.Group();G.userData.noMap=1;S.add(G);
/* grup 180° döndürülür: yerel zB (kapı duvarı) = salonun karşı duvarı zA */
const zA=H_ZD-(CR.vA+CR.RL),C0=zA+zB,zT=C0-zU,zbw=zT+L,Rx=CR.Rx;G.rotation.y=Math.PI;G.position.z=C0;
const std=(c,r,m,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:m||0},o||{}));
const cv3=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const grain=(g,w,h)=>{g.fillStyle='#6b3a20';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.strokeStyle=i%2?'rgba(40,18,8,.35)':'rgba(150,90,50,.25)';g.lineWidth=1+i%3;const x=(i*97)%w;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+9,h*.3,x-9,h*.7,x+(i%7)-3,h);g.stroke()}};
const wt=cv3(256,256,grain);wt.repeat.set(.5,.5);
const wood=std('#ffffff',.55,.05,{map:wt}),dark=std('#3d1f10',.5,.05),cream=std('#e6dfcd',.8),gold=std('#b8913f',.35,.75);
const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);G.add(o);return o};
const bx=(w,h,d,m,x,y,z)=>add(new T.BoxGeometry(w,h,d),m,x,y,z);
const block=(x1,x2,z1,z2)=>W.push({x1:-x2,x2:-x1,z1:C0-z2,z2:C0-z1});
const t=L/N,r=HG/N,zn=zb+(N-1)*t,aN=Math.atan2(HG-r,(N-1)*t),lenN=Math.hypot((N-1)*t,HG-r);
const noseY=z=>r+(z-zb)/t*r;
/* --- halı dokusu: dokuma iplik + bordür + madalyon --- */
const carpetM=(()=>{const c=cv3(256,512,(g,w,h)=>{g.fillStyle='#7c0b17';g.fillRect(0,0,w,h);
 for(let i=0;i<14000;i++){g.fillStyle=i%3?'rgba(255,150,140,.07)':'rgba(30,0,0,.14)';g.fillRect((i*73+i*i%11)%w,(i*151+i%13)%h,1+i%2,1+(i%5===0?1:0))}
 g.fillStyle='#4a0610';g.fillRect(0,0,26,h);g.fillRect(w-26,0,26,h);
 g.fillStyle='#c9a24a';[[4,3],[19,2],[w-7,3],[w-21,2]].forEach(([x,ww])=>g.fillRect(x,0,ww,h));
 g.fillStyle='#8d1523';g.fillRect(30,0,6,h);g.fillRect(w-36,0,6,h);
 for(let y=0;y<h;y+=32){g.fillStyle='#c9a24a';g.beginPath();g.moveTo(13,y+8);g.lineTo(19,y+16);g.lineTo(13,y+24);g.lineTo(7,y+16);g.closePath();g.fill()}
 g.strokeStyle='#d4b25a';g.fillStyle='#9d1a29';g.lineWidth=3;g.beginPath();g.moveTo(128,96);g.lineTo(196,256);g.lineTo(128,416);g.lineTo(60,256);g.closePath();g.fill();g.stroke();
 g.lineWidth=2;g.beginPath();g.moveTo(128,140);g.lineTo(170,256);g.lineTo(128,372);g.lineTo(86,256);g.closePath();g.stroke();g.fillStyle='#d4b25a';g.beginPath();g.arc(128,256,9,0,7);g.fill();
 g.fillStyle='#a8283a';[[128,40],[128,472],[50,256],[206,256]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,6,0,7);g.fill()})});
 const m=std('#ffffff',1,0,{map:c});m.side=T.DoubleSide;m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-2;return m})();
const CW=3.4;
/* halı: her basamağın alnı ve üstü tek şeritte, burun kıvrımlı */
const runner=cx=>{const P=[],eps=.03,rad=.075,rc=.05,th=.026;/* v201: gerçek halı: kalın kumaş, yuvarlak burun, kavisli iç köşe, kenar yüzleri */
 for(let i=0;i<N;i++){const z0=zb+i*t,yb=i*r,yt=(i+1)*r;if(i===0)P.push([z0-eps,yb+eps]);P.push([z0-eps,yt+eps-rad]);
  for(let k=1;k<=8;k++){const a=Math.PI-(Math.PI/2)*k/8;P.push([z0-eps+rad+rad*Math.cos(a),yt+eps-rad+rad*Math.sin(a)])}
  if(i<N-1){const zc=z0+t-eps,yc=yt+eps;P.push([zc-rc,yc]);for(let k=1;k<=5;k++){const a=-Math.PI/2+(Math.PI/2)*k/5;P.push([zc-rc+rc*Math.cos(a),yc+rc+rc*Math.sin(a)])}}
  else P.push([z0+t-eps,yt+eps])}
 const nm=P.map((p,j)=>{const a=P[Math.max(0,j-1)],b=P[Math.min(P.length-1,j+1)],dz=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dz,dy)||1;return[-dy/l,dz/l]});
 const pos=[],uv=[],idx=[],S_=[];let sacc=0;
 P.forEach((p,j)=>{if(j)sacc+=Math.hypot(p[0]-P[j-1][0],p[1]-P[j-1][1]);S_.push(sacc)});
 P.forEach((p,j)=>{[0,1].forEach(k=>{pos.push(cx-CW/2+k*CW,p[1],p[0]);uv.push(k,S_[j]/2.6)})});
 for(let j=0;j<P.length-1;j++){const a=j*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 [0,1].forEach(k=>{const base=pos.length/3,x=cx-CW/2+k*CW;
  P.forEach((p,j)=>{pos.push(x,p[1],p[0]);uv.push(k?.97:.03,S_[j]/2.6);pos.push(x,p[1]-nm[j][1]*th,p[0]-nm[j][0]*th);uv.push(k?.97:.03,S_[j]/2.6)});
  for(let j=0;j<P.length-1;j++){const a=base+j*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
/* korkuluk parçaları */
const lathe=new T.LatheGeometry([[.05,0],[.065,.04],[.04,.1],[.035,.3],[.065,.42],[.07,.5],[.065,.58],[.035,.7],[.04,.82],[.055,.9]].map(([a,b])=>new T.Vector2(a,b)),10);lathe.scale(1,1.28,1);
const latheS=lathe.clone();latheS.scale(1,1.4/1.28,1);/* v204: merdiven direkleri küpeşteye değer */
const balusters=(list,geo)=>{const im=new T.InstancedMesh(geo||lathe,dark,Math.max(1,list.length)),m=new T.Matrix4();list.forEach((p,i)=>{m.makeTranslation(p[0],p[1],p[2]);im.setMatrixAt(i,m)});im.frustumCulled=false;return im};
const newel=(x,y0,z,h,P)=>{add(new T.CylinderGeometry(.1,.12,h,14),wood,x,y0+h/2,z);add(new T.TorusGeometry(.12,.025,8,16),gold,x,y0+.35,z).rotation.x=Math.PI/2;add(new T.TorusGeometry(.11,.02,8,16),gold,x,y0+h-.12,z).rotation.x=Math.PI/2;add(new T.SphereGeometry(.17,14,10),gold,x,y0+h+.08,z)};
[-1,1].forEach(s=>{const cx=s*X;
 add(runner(cx),carpetM,0,0,0);
 const stepM=wood;
 for(let i=0;i<N;i++){const z0=zb+i*t;bx(hw*2-.04,r*2,t+.03,stepM,cx,i*r,z0+t/2);bx(hw*2+.04,.06,.08,dark,cx,(i+1)*r-.022,z0+.03)}
 /* halı tutucu çubuklar: ince pirinç, uçlarda küçük topuz */
 {const rod=new T.InstancedMesh(new T.CylinderGeometry(.011,.011,CW+.06,8),gold,N),knob=new T.InstancedMesh(new T.SphereGeometry(.03,10,8),gold,N*2),m=new T.Matrix4(),q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),Math.PI/2),one=new T.Vector3(1,1,1);
  for(let i=0;i<N;i++){const y=i*r+.042,z=zb+i*t-.042;m.compose(new T.Vector3(cx,y,z),q,one);rod.setMatrixAt(i,m);[-1,1].forEach((k,j)=>{m.makeTranslation(cx+k*(CW/2+.03),y,z);knob.setMatrixAt(i*2+j,m)})}
  rod.frustumCulled=knob.frustumCulled=false;G.add(rod);G.add(knob)}
 [-hw,hw].forEach((dx,sd)=>{const x=cx+dx;
  /* kiriş yan tahta: üst kenarı basamak burunlarını izler */
  const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(L,0);sh.lineTo(L,HG);sh.lineTo(zn-zb,HG);sh.lineTo(0,r);sh.closePath();
  const g=new T.ExtrudeGeometry(sh,{depth:.24,bevelEnabled:false});g.rotateY(-Math.PI/2);add(g,wood,x+.12,0,zb);
  /* eğik taç çıta + düz kısım */
  const cap=bx(.4,.08,lenN,dark,x,(r+HG)/2+.04,zb+(zn-zb)/2);cap.rotation.x=-aN;
  bx(.4,.08,zU+.1-zn,dark,x,HG+.04,(zn+zU+.1)/2);
  /* el küpeşte: yuvarlak profil, newele yumuşak girer */
  const rail=add(new T.CylinderGeometry(.06,.06,lenN,12),dark,x,(r+HG)/2+1.28,zb+(zn-zb)/2);rail.rotation.x=Math.PI/2-aN;
  const rf=add(new T.CylinderGeometry(.06,.06,zU+.1-zn,12),dark,x,HG+1.28,(zn+zU+.1)/2);rf.rotation.x=Math.PI/2;
  add(new T.SphereGeometry(.075,12,10),gold,x,HG+1.28,zn);
  const bl=[];for(let z=zb+.2;z<zn-.1;z+=t/2)bl.push([x,noseY(z)+.04,z]);for(let z=zn+.25;z<zU+.0;z+=.3)bl.push([x,HG+.04,z]);
  G.add(balusters(bl,latheS));
  newel(x,0,zb,1.95);newel(x,HG-.2,zU+.1,1.85);
  block(x-.15,x+.15,zb,zU+.3)});
 /* merdiven altı: ahşap pano duvar */
 bx(hw*2,12.6,zB-zU+.08,wood,cx,6.3,(zU+.02+zB+.1)/2);/* v204: ahşap gövde arka duvara kadar dolu, arkasında boşluk yok */[-1.5,1.5].forEach(k=>bx(2.2,3.4,.06,dark,cx+k,2.4,zU));block(cx-hw,cx+hw,zU,zB);
});
/* ===== v208 RESTORASYON: merdiven naylon koruması, pirinç kordon bariyer, uyarı panosu (yalnız orta salon merdivenleri) ===== */
{ /* v223: tek parça koruma naylonu: iki küpeştenin üstünden havadan bırakılmış, arası boşlukta sarkan, yanlardan bol dökülen kırışık örtü (basamağa ve korkuluğa yapışmaz) */
 const nyF=(()=>{const n=512,H=new Float32Array(n*n),vn=RS.vn,rd=(x,y,p,s)=>1-Math.abs(2*vn(x,y,p,s)-1);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=vn(x/64,y/64,8,1)*2.2,b=vn(x/64,y/64,8,2)*2.2,r1=rd(x/64+a,y/64+b,8,11),r2=rd(x/32+b,y/32-a,16,12),r3=rd(x/14.2222+a,y/14.2222+b,36,13);H[y*n+x]=Math.pow(r1,5)*1+Math.pow(r2,5)*.55+Math.pow(r3,4)*.22}
  const t=RS.nrm(H,n,7);return t})();nyF.repeat.set(1,1);
 const nyS=new T.MeshStandardMaterial({color:'#f8fbfc',vertexColors:true,transparent:true,depthWrite:false,roughness:.2,metalness:0,normalMap:nyF,normalScale:new T.Vector2(.5,.5),side:T.FrontSide,envMapIntensity:1.2}),nyB=nyS.clone();nyB.side=T.BackSide;nyB.vertexColors=true;
 const naylon=(cx,sd)=>{const vn=(x,y,s)=>RS.vn(x+40,y+40,4096,s+sd),rd=(x,y,s)=>1-Math.abs(2*vn(x,y,s)-1),sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  const TW=3.1,SK=1.85,nU=140,nV=270,top=z=>(z<zn?r+(z-zb)/(zn-zb)*(HG-r):HG)+1.42;
  /* küpeşte hattı boyunca profil (z,y): önde yere dökülür, eğimi izler, üstte newelin ardına kısa sarkar */
  const K=[[zb-.74,.02],[zb-.5,.02],[zb-.24,top(zb)],[zn,HG+1.42],[zU+.2,HG+1.42],[zU+.33,HG+.8]],sg=[];let Lg=0;for(let i=1;i<K.length;i++){const l=Math.hypot(K[i][0]-K[i-1][0],K[i][1]-K[i-1][1]);sg.push([Lg,l]);Lg+=l}
  const at=d=>{d=Math.max(0,Math.min(Lg,d));let i=0;while(i<sg.length-1&&d>sg[i][0]+sg[i][1])i++;const f=(d-sg[i][0])/sg[i][1];return[K[i][0]+(K[i+1][0]-K[i][0])*f,K[i][1]+(K[i+1][1]-K[i][1])*f]};
  const prof=d=>{let z=0,y=0;[-.16,-.08,0,.08,.16].forEach(o=>{const p=at(d+o);z+=p[0]/5;y+=p[1]/5});return[z,y]};
  const pos=[],uv=[],col=[],idx=[],pk=[[zb,.52],[zU+.1,.58]];
  for(let j=0;j<=nV;j++){const d=Lg*j/nV,[z0,yL]=prof(d),onF=sm((yL-.1)/1.5),fr=sm((z0-(zb-.2))/1.6),tp=1-sm((z0-(zU-4.2))/1.6),end=1-sm((z0-(zU-.9))/.9);
   for(let c=0;c<=nU;c++){const s=(c/nU*2-1)*(TW+SK),a=Math.abs(s),q=Math.sign(s);let x,y,z=z0,f;
    /* kırışık alanı: büyük gerilme kırıkları + küçük buruşukluk */
    const wA=vn(s*.5,d*.45,21)*2,g1=Math.pow(rd(s*.55+wA,d*.62+wA*.8,22),4),g2=Math.pow(rd(s*1.3-wA,d*1.05+wA,23),4),g3=Math.pow(rd(s*2.9+wA*2,d*2.5,24),3),big=vn(s*.42,d*.5,25)-.5;f=Math.min(1,g1*.75+g2*.5+g3*.28);
    if(a<=TW){const e=a/TW,ar=1-Math.pow(e,2.2),sag=(.34+.42*fr*end+.34*(vn(3,d*.38,26)-.5))*ar;x=s;y=yL-sag*onF+(big*.34+g1*.17+g2*.09+g3*.035)*Math.min(1,(1-e)*3.2)*onF;
     /* newel başlıklarında çadır gibi yükselir */
     pk.forEach(([pz,h])=>{const r_=Math.hypot(a-3,z0-pz);y+=h*Math.pow(Math.max(0,1-r_/1.15),1.5)*onF});
     const st=z0>zb-.05?noseY(Math.min(z0,zn))+.1:.02;if(y<st)y=st+g2*.03;
     /* ön perde: dikey dökümler */
     z-=(1-fr)*onF*(1-Math.abs(2*onF-1)*.4)*(.1*Math.sin(s*5.2+wA*3)+.08*g1)*(1-Math.pow(yL/top(zb),4));
     if(yL<.1)y=.025+g1*.09+g2*.05+g3*.02}
    else{const k=a-TW,km=SK*(.74+.34*vn(q*7,d*.6,27)+.1*vn(q*9,d*2.1,28))*(.42+.58*tp),kk=k/SK*km,m=kk/SK;let dn=kk;pk.forEach(([pz,h])=>{const r_=Math.hypot(a-3,z0-pz);dn-=h*Math.pow(Math.max(0,1-r_/1.15),1.5)*onF});
     const ph=d*4.1+wA*2.2+vn(q*3,d*.8,29)*7,fo=(.5+.5*Math.sin(ph))*.6+.4*Math.pow(rd(d*1.7,k*.35+q*5,30),2),amp=sm(m*1.5)*(.3*tp+.05);
     const out=.07*sm(k/.12)+.12*m*tp+fo*amp+g2*.05*m;y=yL-dn;const fl=.025+g1*.08+g3*.03;let ex=0;if(y<fl){ex=Math.min(.75,(fl-y)*.45);y=fl}
     x=q*(TW+out+ex);z+=Math.cos(ph)*amp*.35;f=Math.min(1,f*.55+Math.pow(fo,2.2)*.75*sm(m*2))}
    pos.push(cx+x,y,z);uv.push(s/2.1,d/2.1);const sh=.8+.2*f,al=Math.min(.95,.46+.46*f+(a>TW?.07:0)+.12*(vn(s*.8,d*.8,31)-.5));col.push(sh,sh,sh,al)}}
  for(let j=0;j<nV;j++)for(let c=0;c<nU;c++){const a=j*(nU+1)+c,b=a+nU+1;idx.push(a,b,a+1,a+1,b,b+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();
  [[nyB,3],[nyS,4]].forEach(([m,o])=>{const w=new T.Mesh(g,m);w.renderOrder=o;G.add(w)});
  /* uçları tutan ağırlıklar: yalnız yerde, kenarda */
  [[-2.5,.2],[-.9,-.3],[.8,.4],[2.4,-.1]].forEach(([dx,ry])=>{const b=bx(.42,.1,.2,std('#8d4a36',.95),cx+dx,.1,zb-.63);b.rotation.y=ry})};
 const brass=std('#d9b45a',.3,.85),rope=std('#6a1220',.95,0);
 const ft=(g,s,x,y,px,fam,col,mw,pre)=>{pre=pre||'bold ';let p=px;g.font=pre+p+'px '+fam;while(g.measureText(s).width>mw&&p>10){p*=.94;g.font=pre+p+'px '+fam}g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
 const sgT=cv3(512,640,(g,w,h)=>{g.fillStyle='#4a0f16';g.fillRect(0,0,w,h);g.save();g.beginPath();g.rect(0,0,w,34);g.rect(0,h-34,w,34);g.clip();for(let x=-40;x<w+40;x+=44){g.fillStyle='#f2c21a';g.beginPath();g.moveTo(x,0);g.lineTo(x+22,0);g.lineTo(x+22-34,h);g.lineTo(x-34,h);g.fill()}g.restore();g.fillStyle='#f2c21a';g.beginPath();g.moveTo(w-86,86);g.lineTo(w-34,86);g.lineTo(w-60,44);g.fill();g.fillStyle='#4a0f16';g.fillRect(w-62,54,4,20);g.fillRect(w-62,78,4,4);g.strokeStyle='#d6b25a';g.lineWidth=14;g.strokeRect(14,14,w-28,h-28);g.lineWidth=4;g.strokeRect(36,36,w-72,h-72);
  g.strokeStyle='#e9d9b8';g.lineWidth=18;g.beginPath();g.arc(w/2,150,70,0,7);g.stroke();g.beginPath();g.moveTo(w/2-50,200);g.lineTo(w/2+50,100);g.stroke();
  ft(g,'TADİLAT VAR',w/2,290,78,'Georgia,serif','#f3e7d3',w-130);
  g.fillStyle='#d6b25a';g.fillRect(w/2-120,350,240,5);g.beginPath();g.moveTo(w/2,336);g.lineTo(w/2+14,352);g.lineTo(w/2,368);g.lineTo(w/2-14,352);g.fill();
  ft(g,'GİRİLMEZ',w/2,450,84,'Georgia,serif','#fff',w-130);ft(g,'Restorasyon çalışması',w/2,545,34,'Georgia,serif','#e9d9b8',w-130,'italic ')});
 const sgM=std('#ffffff',.5,.05,{map:sgT});
 [-1,1].forEach(s=>{const cx=s*X;
  naylon(cx,s>0?5:60);
  /* pirinç kordon bariyer: en alt basamağın önü */
  const zq=zb-.95,xs=[-3,-1,1,3];
  xs.forEach(dx=>{const x=cx+dx;add(new T.CylinderGeometry(.2,.22,.035,24),brass,x,.018,zq);add(new T.CylinderGeometry(.13,.2,.05,24),brass,x,.06,zq);add(new T.CylinderGeometry(.028,.028,.92,10),brass,x,.52,zq);
   [.25,.85].forEach(y=>add(new T.TorusGeometry(.036,.011,6,12),brass,x,y,zq).rotation.x=Math.PI/2);add(new T.SphereGeometry(.07,14,10),brass,x,1.0,zq);add(new T.TorusGeometry(.03,.009,6,10),brass,x+.05,.84,zq)});
  for(let k=0;k<3;k++){const a=cx+xs[k]+.06,b=cx+xs[k+1]-.06,P=[];for(let j=0;j<=10;j++){const f=j/10;P.push(new T.Vector3(a+(b-a)*f,.84-.13*Math.sin(Math.PI*f),zq))}add(new T.TubeGeometry(new T.CatmullRomCurve3(P),24,.024,8,false),rope,0,0,0);[a,b].forEach(x=>{add(new T.SphereGeometry(.032,10,8),brass,x,.84,zq);add(new T.CylinderGeometry(.012,.012,.09,6),brass,x,.78,zq)});add(new T.CylinderGeometry(.006,.006,.2,5),brass,(a+b)/2,.7,zq);add(new T.SphereGeometry(.04,8,6),rope,(a+b)/2,.58,zq)}
  block(cx-3.3,cx+3.3,zb-1.03,zb-.2);
  /* ayaklı uyarı panosu */
  const zs=zb-2.0;add(new T.CylinderGeometry(.24,.27,.05,24),brass,cx,.025,zs);add(new T.CylinderGeometry(.03,.03,1.0,10),brass,cx,.55,zs);add(new T.SphereGeometry(.05,12,8),brass,cx,1.07,zs);
  bx(.72,.9,.05,brass,cx,1.38,zs+.02);const pn=add(new T.PlaneGeometry(.64,.82),sgM,cx,1.38,zs-.007);pn.rotation.y=Math.PI;
  block(cx-.5,cx+.5,zs-.2,zs+.2)})}

/* ortadaki ahşap kaplama ve camlı kemerli çift kapı */
{const cl=(w,h)=>{const tx=wt.clone();tx.needsUpdate=true;tx.repeat.set(Math.max(1,w/1.6),Math.max(1,h/1.6));return std('#ffffff',.6,.05,{map:tx})},WX=Rx-.05;
 bx(2*WX,12.6,.14,cl(2*WX,12.6),0,6.3,zB-.09);
}/* v223: ahşap pano ve camlı kapı söküldü; yeri sunta (bkz. v223 şantiye) */
/* sütunlar */
const zc=zU-6;
/* v204: eski sütun biçimi, ana salondaki pembe mermer deseni */
const pinkT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=512;const g=c.getContext('2d');g.fillStyle='#b9998a';g.fillRect(0,0,256,512);for(let i=0;i<110;i++){g.strokeStyle=['rgba(245,232,220,.55)','rgba(120,72,60,.4)','rgba(150,140,135,.4)'][i%3];g.lineWidth=.6+Math.random()*5;let x=Math.random()*256,y=Math.random()*512;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){x+=Math.random()*50-18;y+=Math.random()*46-12;g.lineTo(x,y)}g.stroke()}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);t.anisotropy=8;return t})();
const pinkM=std('#ffffff',.3,.05,{map:pinkT});
const yivG=new T.CylinderGeometry(.04,.04,5.8,6),bilG=new T.TorusGeometry(.5,.08,8,24),dilG=new T.ConeGeometry(.14,.55,6);
[-6.5,6.5].forEach(x=>{bx(1.5,.3,1.5,pinkM,x,.15,zc);bx(1.2,1.9,1.2,pinkM,x,1.25,zc);bx(1.45,.25,1.45,pinkM,x,2.32,zc);
 add(new T.CylinderGeometry(.42,.5,8.9,24),pinkM,x,6.9,zc);
 for(let k=0;k<16;k++){const a=k*Math.PI/8;add(yivG,pinkM,x+Math.cos(a)*.44,8.3,zc+Math.sin(a)*.44)}
 [2.6,5.2,11.3].forEach(y=>add(bilG,gold,x,y,zc).rotation.x=Math.PI/2);
 add(new T.CylinderGeometry(.75,.42,1,16),gold,x,11.85,zc);
 for(let k=0;k<10;k++){const a=k*Math.PI/5;add(dilG,gold,x+Math.cos(a)*.62,11.85,zc+Math.sin(a)*.62)}
 bx(1.72,.26,1.72,pinkM,x,12.47,zc);bx(1.8,.06,1.8,gold,x,12.32,zc);block(x-.65,x+.65,zc-.65,zc+.65)});
/* sütunların taşıdığı sahanlık plakası: üstü parke, altı kasetli ahşap; kenar kirişleri duvar/kenar boyunca */
const zf=zc-.8,cofferMat=(w,d)=>{const t=cv3(256,256,(g,W,H)=>{g.fillStyle='#46281a';g.fillRect(0,0,W,H);g.fillStyle='#7a4a2c';g.fillRect(14,14,W-28,H-28);g.strokeStyle='#c9a24a';g.lineWidth=3;g.strokeRect(22,22,W-44,H-44);g.fillStyle='#5b351f';g.fillRect(34,34,W-68,H-68);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=2;g.strokeRect(34,34,W-68,H-68)});t.repeat.set(Math.max(1,Math.round(w/2.4)),Math.max(1,Math.round(d/2.4)));return std('#ffffff',.7,.05,{map:t})};
{const sw=17.4,sd=zU-zf,o=new T.Mesh(new T.BoxGeometry(sw,.52,sd),[dark,dark,fm(sw,sd),cofferMat(sw,sd),dark,dark]);o.position.set(0,12.87,(zf+zU)/2);G.add(o)}
bx(17.8,.14,.14,gold,0,12.66,zf);[-8.8,8.8].forEach(x=>bx(.2,.16,zU-zf,dark,x,12.6,(zf+zU)/2));
/* tavan lambaları */
[-6,6].forEach(x=>{ const l=new T.PointLight('#ffe2ad',1,22,2);l.position.set(x,11.5,C0-(zU-3));S.add(l);LS.push([l,1])});
/* ====== üst balkon (dünya koordinatı): parke üst, ahşap kenar, kasetli alt ====== */
const bi=Rx-(Rx-18.5)*1.6,fd=4*1.6;
const piece=(w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);S.add(o);return o};
const deck=(x1,x2,z1,z2)=>{const w=x2-x1,d=z2-z1,o=new T.Mesh(new T.BoxGeometry(w,.52,d),[dark,dark,fm(w,d),cofferMat(w,d),dark,dark]);o.position.set((x1+x2)/2,12.89,(z1+z2)/2);S.add(o)};
deck(-Rx,-9,zA,zT);deck(9,Rx,zA,zT);deck(-9.05,9.05,zA,zT);/* v201: orta boşluk dolduruldu */deck(-Rx,-bi,zT,zU-fd);deck(bi,Rx,zT,zU-fd);deck(-Rx,Rx,zU-fd,zU);
/* korkuluk: alt tabla + yuvarlak küpeşte + torna balusterler + başlarda newel */
const rail=(x1,z1,x2,z2,sa,sb)=>{const len=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(len/.45)),ax=Math.abs(x2-x1)>Math.abs(z2-z1),yb=13.15,mx=(x1+x2)/2,mz=(z1+z2)/2;
 piece(ax?len:.3,.2,ax?.3:len,dark,mx,yb+.1,mz);piece(ax?len:.34,.04,ax?.34:len,gold,mx,yb+.215,mz);
 const c=new T.Mesh(new T.CylinderGeometry(.06,.06,len,12),dark);c.position.set(mx,HG+1.28,mz);c.rotation.z=ax?Math.PI/2:0;c.rotation.x=ax?0:Math.PI/2;S.add(c);
 piece(ax?len:.1,.05,ax?.1:len,dark,mx,HG+1.21,mz);
 const bl=[];for(let i=1;i<n;i++)bl.push([x1+(x2-x1)*i/n,yb+.2,z1+(z2-z1)*i/n]);S.add(balusters(bl));
 [[x1,z1,sa],[x2,z2,sb]].forEach(([x,z,sk])=>{if(sk)return;const o=new T.Mesh(new T.CylinderGeometry(.1,.12,1.65,14),wood);o.position.set(x,yb+.825,z);S.add(o);const sp=new T.Mesh(new T.SphereGeometry(.16,14,10),gold);sp.position.set(x,yb+1.77,z);S.add(sp)})};
const konG=(()=>{const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(2.6,0);sh.lineTo(2.6,-.46);sh.quadraticCurveTo(.95,-.62,.7,-3.3);sh.lineTo(0,-3.3);sh.closePath();const g=new T.ExtrudeGeometry(sh,{depth:.62,bevelEnabled:false});g.translate(0,0,-.31);return g})();
[-1,1].forEach(q=>{rail(q*15,zT-.1,q*bi,zT-.1,1,1);rail(q*bi,zT-.1,q*bi,zU-fd,0,1);rail(q*8.65,zT-.1,q*8.65,zT+6.7,0,0);/* v201: merdiven korkuluğu ile balkon korkuluğu aynı hatta, çift direk/üst üste binme yok */
 /* v201: duvara yaslı yatay taşıyıcı kiriş + tavan hizasında korniş (balkon tablasının hemen altı) */
 /* v202: kiriş+korniş %25 küçük; üst yüzü balkon altına 2 cm girer (tavana tam oturur); koridor ağzının üstünden geçmez */
  const L_=(zB-2.75)-zA,m_=(zA+zB-2.75)/2;/* v207: yan duvar kirişi birleşim duvarına kadar */piece(.42,.35,L_,wood,q*(Rx-.21),12.475,m_);piece(.26,.12,L_,cream,q*(Rx-.13),12.24,m_);piece(.29,.026,L_,gold,q*(Rx-.145),12.287,m_);
 /* konsollar: büyük L biçimli (duvarda dikey ayak + tablaya uzanan kol + kavisli destek), duvara yaslı */
 for(let z=zT+1.6;z<zU-fd+.4;z+=3.6){if(z>H_ZD-CR.Lv-.5&&z<H_ZD-(CR.Lv-2*CR.w3)+.5)continue;if(Math.abs(z-(H_ZD-CR.vO))<CR.hwO+1.5)continue;
  const o=new T.Mesh(konG,wood);o.position.set(q*Rx,12.63,z);o.rotation.y=q>0?Math.PI:0;S.add(o);
  const f=new T.Mesh(new T.BoxGeometry(.2,3.3,.7),dark);f.position.set(q*(Rx-.1+.02),12.634-1.65,z);/* v245 */S.add(f)}});
for(let x=-20;x<=20;x+=5){if(Math.abs(Math.abs(x)-X)<hw+.6)continue;
 const o=new T.Mesh(konG,wood);o.position.set(x,12.63,zB-2.76);o.rotation.y=Math.PI/2;S.add(o)}
rail(-bi,zU-fd,bi,zU-fd);rail(-8.65,zT+6.7,8.65,zT+6.7,0,0);
/* v203: duvar kirişi iki uç duvarda da döner (4 köşe) */
[[zA+.21,zA+.13,zA+.145],[zB-2.96,zB-2.88,zB-2.895]]/* v207: enine kiriş+korniş orta ortada değil, ana salonla birleşen duvara yapışık */.forEach(([zb_,zc_,zg_])=>{piece(2*Rx-.84,.35,.42,wood,0,12.475,zb_);piece(2*Rx-.52,.12,.26,cream,0,12.24,zc_);piece(2*Rx-.58,.026,.29,gold,0,12.287,zg_)});
/* v202: girinti (zU..zB) tavanı düz duvar kağıdıydı; balkon altındaki kasetli tavan aynen devam eder */
{const w_=2*Rx,d_=zB-zU-.3,m_=cofferMat(w_,d_);m_.polygonOffset=true;m_.polygonOffsetFactor=-2;m_.polygonOffsetUnits=-2;const o_=new T.Mesh(new T.PlaneGeometry(w_,d_),m_);o_.rotation.x=Math.PI/2;o_.position.set(0,12.595,(zU+.3+zB)/2);S.add(o_)}
/* yürüyüş: 0 = zemin, __mz = orta salon balkonu, __up = ana salon galerisi */
const on=x=>Math.abs(Math.abs(x)-X)<hw,fl=(x,z)=>on(x)&&z>=zT-.1&&z<=zbw;
window.__stairH=(x,z)=>fl(x,z)?HG*Math.max(0,Math.min(1,(zbw-z)/L)):window.__mz?HG:0;
window.__mzOK=(x,z)=>{const a=Math.abs(x);if(a>Rx-.4&&a<=Rx+51.6&&Math.abs(z-(H_ZD-CR.vO))<CR.hwO-.4)return true;if(a>Rx-.4||z<zA+.4||z>zU-.3)return false;
 return z<=zT||(a<=8.7&&z<=zT+6.5)||a>=bi+.3||z>=zU-fd+.3||(Math.abs(a-X)<2.6&&z<=zbw+.5)};
let lz=0;
window.__stairStep=(p,s)=>{const x=(p.x<0?-X:X),a=Math.abs(p.x);
 if(window.__up){if(on(p.x)&&p.z<-57.2&&p.z<lz){window.__up=0;window.__mz=1;p.x=x;p.z=zU-1.6;s.yaw=0;s.pitch=0;window.__stairBtn&&window.__stairBtn(0)}}
 else if(window.__mz){if(on(p.x)&&p.z>zbw-.6&&p.z<=zbw+.6)window.__mz=0;
  else if(on(p.x)&&p.z>zU-.8){window.__up=1;window.__mz=0;p.x=x;p.z=-55;s.yaw=Math.PI;s.pitch=0;window.__stairBtn&&window.__stairBtn(1,[x/3,zU-3,0])}}
 else if(a&&on(p.x)&&p.z>zT&&p.z<zT+1)window.__mz=1;
 lz=p.z};
mv();
if(window.__recollect)window.__recollect();
}catch(e){console.error('v200 merdiven:',e)}})();

/* ===== v198: yan kapı portallarının duvar ve zemin birleşimine ince kavis (r≈6 cm duvarda, 3,5 cm zeminde) ===== */
if(performance.now()-__nt>40)await __nefes(0.953);(()=>{try{
const AD=7,PX=HX-.15+AD,r=.06,rf=.035,N=8,F=new T.Group();F.userData.noMap=1;S.add(F);
const wallM=paper(),fx=tx(starCanvas,1,1),floorM=M('#fff',.48,.06,{map:fx});floorM.side=T.DoubleSide;
const zmax=H_ZM+H_LEN/2;
/* duvar: portalın dış pilastr kenarında düşey, duvar kağıdı renginde konkav kavis. [y0,y1,kenar x] */
const segs=[[1.2,2.0,6.06],[2.0,8.75,6.04],[8.75,9.35,6.06],[9.35,9.55,6.09]];
const wallFillet=(s,q,y0,y1,xe)=>{const pts=[[xe-.06,0],[xe+r,0]];for(let k=1;k<=N;k++){const f=-Math.PI/2-(Math.PI/2)*k/N;pts.push([xe+r+r*Math.cos(f),r+r*Math.sin(f)])}pts.push([xe-.06,r]);
 const sh=new T.Shape();pts.forEach(([x,z],i)=>i?sh.lineTo(q*x,-z):sh.moveTo(q*x,-z));sh.closePath();
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,y0,0);
 const m=new T.Mesh(g,wallM);m.material=wallM;F_s(m,s);return m};
const F_s=(m,s)=>{m.position.set(s*PX,0,H_ZD);m.rotation.y=-s*Math.PI/2;F.add(m)};
/* zemin: kaide + pilastr kaidelerinin dış hattı boyunca zemin dokulu konkav kavis */
const outline=[[2.8,0],[2.8,1.1],[5.0,1.1],[5.0,.65],[5.55,.65],[5.55,.42],[6.06,.42],[6.06,0]];
const floorFillet=(s,q)=>{const P=outline,n=P.length,nrm=i=>{const dx=P[i+1][0]-P[i][0],dz=P[i+1][1]-P[i][1],l=Math.hypot(dx,dz);return[-dz/l,dx/l]};
 const off=P.map((_,i)=>{if(i===0)return nrm(0);if(i===n-1)return nrm(n-2);const[a1,a2]=nrm(i-1),[b1,b2]=nrm(i),d=1+a1*b1+a2*b2;return[(a1+b1)/d,(a2+b2)/d]});
 const pos=[],uv=[],idx=[],x0=s>0?HX-.65:-(HX+6.85);
 for(let k=0;k<=N;k++){const f=-Math.PI/2-(Math.PI/2)*k/N,e=rf+rf*Math.cos(f),y=rf+rf*Math.sin(f);
  for(let i=0;i<n;i++){const lx=q*(P[i][0]+off[i][0]*e),lz=P[i][1]+off[i][1]*e;pos.push(lx,y,lz);const wx=s*PX-s*lz,wz=H_ZD+s*lx;uv.push((wx-x0)/1.4,(zmax-wz)/1.4)}}
 for(let k=0;k<N;k++)for(let i=0;i<n-1;i++){const a=k*n+i,b=a+1,c=a+n,d=c+1;idx.push(a,b,c,b,d,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new T.Mesh(g,floorM);m.position.set(s*PX,.026,H_ZD);m.rotation.y=-s*Math.PI/2;F.add(m)};
[-1,1].forEach(s=>[-1,1].forEach(q=>{segs.forEach(([a,b,xe])=>wallFillet(s,q,a,b,xe));floorFillet(s,q)}));
}catch(e){console.error('v198 kavis:',e)}})();
/* ===== v200: üst kat koridorları (revize): kemerli girişler, parke zemin, bordo lambri, kasetli tavan, duvara yaslı konsollar, aydınlatma ===== */
if(performance.now()-__nt>40)await __nefes(0.955);(()=>{try{const mv=window.__mvStart();
const Rx=CR.Rx,hw=CR.hwO,zc=H_ZD-CR.vO,yF=CR.yF,yC=CR.yC,ySp=yC-hw,t=.3,XE=Rx+.3+52,pap=paper(),mWd=M('#3d2616',.6,.05),mCr=M('#e6dfcd',.8),mGd=M('#b8923a',.35,.8),mDk=M('#2f1a0e',.6),mLp=new T.MeshBasicMaterial({color:'#fff1cf'}),mGl=new T.MeshStandardMaterial({color:'#fff0c8',emissive:'#ffd98a',emissiveIntensity:1.1,roughness:.3,transparent:true,opacity:.92});
const G=new T.Group();G.userData.noMap=1;S.add(G);WG.p=[];WG.n=[];WG.u=[];WG.c=[];WG.i=[];WG.k=0;
const bb=(x1,x2,z1,z2,y0,y1,m)=>{const o=new T.Mesh(new T.BoxGeometry(Math.abs(x2-x1),y1-y0,Math.abs(z2-z1)),m);o.position.set((x1+x2)/2,(y0+y1)/2,(z1+z2)/2);G.add(o);return o};

const soffit=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#46281a';g.fillRect(0,0,256,256);g.fillStyle='#7a4a2c';g.fillRect(14,14,228,228);g.strokeStyle='#c9a24a';g.lineWidth=3;g.strokeRect(22,22,212,212);g.fillStyle='#5b351f';g.fillRect(34,34,188,188);
 const x=new T.CanvasTexture(c);x.encoding=T.sRGBEncoding;x.wrapS=x.wrapT=T.RepeatWrapping;return x})();
const soffM=(w,d)=>{const x=soffit.clone();x.needsUpdate=true;x.repeat.set(Math.max(1,Math.round(w/2.4)),Math.max(1,Math.round(d/2.4)));return new T.MeshStandardMaterial({map:x,color:'#ffffff',roughness:.7})};
const sconce=(x,y,z,dx,dz,light)=>{const bk=new T.Mesh(new T.CylinderGeometry(.14,.14,.05,16),mGd);bk.position.set(x,y,z);bk.rotation.z=dx?Math.PI/2:0;bk.rotation.x=dz?Math.PI/2:0;G.add(bk);
 const arm=new T.Mesh(new T.CylinderGeometry(.03,.03,.34,8),mGd);arm.position.set(x+dx*.17,y,z+dz*.17);arm.rotation.z=dx?Math.PI/2:0;arm.rotation.x=dz?Math.PI/2:0;G.add(arm);
 const sh=new T.Mesh(new T.SphereGeometry(.17,14,10),mGl);sh.scale.set(1,1.5,1);sh.position.set(x+dx*.38,y+.1,z+dz*.38);G.add(sh);
 const cp=new T.Mesh(new T.ConeGeometry(.12,.14,12),mGd);cp.position.set(x+dx*.38,y+.38,z+dz*.38);G.add(cp);
 if(light){const l=new T.PointLight('#ffd9a0',.85,20,2);l.position.set(x+dx*.9,y+.2,z+dz*.9);S.add(l);LS.push([l,.85])}};
[1].forEach(s=>{const a=s*(Rx+.3),b=s*XE,x1=Math.min(a,b),x2=Math.max(a,b),len=x2-x1,cxm=(x1+x2)/2,zN=zc-hw,zP=zc+hw,sgn=k=>x1+(s>0?k:len-k);
 /* döşeme: parke üst, ahşap kenar, kasetli alt */
 {const w=len+.6,d=2*(hw+t),o=new T.Mesh(new T.BoxGeometry(w,.6,d),[mDk,mDk,mDk,soffM(w,d),mDk,mDk]);o.position.set(cxm,yF-.3,zc);G.add(o)}
 const fp=new T.Mesh(new T.PlaneGeometry(len+.3,2*hw),fm(len+.3,2*hw));fp.rotation.x=-Math.PI/2;fp.position.set(cxm-s*.15,yF+.02,zc);G.add(fp);
 /* v201: bordür koridorun ortasından değil kenarlarından geçer (iki yan duvar boyunca koyu bant + ince açık çizgi) */
 {const bdM=M('#34200f',.5,.05),lnM=M('#d8c293',.5,.1);[bdM,lnM].forEach(m=>{m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-2});
  [[zN+.2,1],[zP-.2,-1]].forEach(([z,d])=>{const q1=new T.Mesh(new T.PlaneGeometry(len+.3,.4),bdM);q1.rotation.x=-Math.PI/2;q1.position.set(cxm-s*.15,yF+.03,z);G.add(q1);const q2=new T.Mesh(new T.PlaneGeometry(len+.3,.04),lnM);q2.rotation.x=-Math.PI/2;q2.position.set(cxm-s*.15,yF+.032,z+d*.22);G.add(q2)})}
 /* dış duvarlar + uç duvar */
 bb(x1-.3,x2+.3,zP,zP+t,yF,yC+t,pap);bb(x1-.3,x2+.3,zN-t,zN,yF,yC+t,pap);bb(s>0?x2:x1-t,s>0?x2+t:x1,zN-t,zP+t,yF,yC+t,pap);/* v201: duvar kutuları döşeme altına inmez; alt yüzde kasetli kaplama devam eder */
 /* tavan: kasetli desen; kirişler yalnız duvar kenarlarında (korniş altı) */
 {const o=new T.Mesh(new T.BoxGeometry(len,t,2*hw),[pap,pap,pap,soffM(len,2*hw),pap,pap]);o.position.set(cxm,yC+t/2,zc);G.add(o)}
 [[zP,-1],[zN,1]].forEach(([zf,d])=>{
  WallWainscoting(x1,zf,x2,zf,0,d,{});/* v201: müzedeki süslü bordo lambri */
  bb(x1,x2,zf,zf+d*.24,yC-.28,yC,mCr);bb(x1,x2,zf,zf+d*.13,yC-.4,yC-.28,mCr);bb(x1,x2,zf,zf+d*.15,yC-.32,yC-.28,mGd);bb(x1,x2,zf,zf+d*.3,yC-.5,yC-.4,mWd);
  for(let k=7;k<len-1;k+=8)bb(sgn(k)-.25,sgn(k)+.25,zf,zf+d*.14,yF+1.28,yC-.5,mCr)});
 {const xe=s>0?x2:x1,d=s>0?-1:1;WallWainscoting(xe,zN,xe,zP,d,0,{});bb(xe,xe+d*.26,zN,zP,yC-.28,yC,mCr)}
 /* oda yüzü: kemerli açıklık — dolgu (köşelik), halka silme, ahşap söveler */
 {const sp=new T.Shape();sp.moveTo(-hw,ySp);sp.absarc(0,ySp,hw,Math.PI,0,true);sp.lineTo(hw,yC);sp.lineTo(-hw,yC);sp.closePath();
  const g=new T.ExtrudeGeometry(sp,{depth:t,bevelEnabled:false,curveSegments:40});g.rotateY(s>0?-Math.PI/2:Math.PI/2);g.translate(s>0?Rx+t:-(Rx+t),0,zc);G.add(new T.Mesh(g,RS.brick()));
  const ring=(ri,ro,dp,m,off)=>{const sh=new T.Shape();sh.moveTo(-ro,0);sh.absarc(0,0,ro,Math.PI,0,true);sh.lineTo(ri,0);sh.absarc(0,0,ri,0,Math.PI,false);sh.closePath();
   const g2=new T.ExtrudeGeometry(sh,{depth:dp,bevelEnabled:false,curveSegments:40});g2.rotateY(s>0?-Math.PI/2:Math.PI/2);g2.translate(s>0?Rx-off:-(Rx-off),ySp,zc);G.add(new T.Mesh(g2,m))};
  ring(hw,hw+.38,.14,mCr,0);ring(hw+.38,hw+.46,.18,mGd,0);ring(hw-.04,hw,.2,mWd,0);
  /* v201: heybetli kemer: kademeli archivolt, kilit taşı, geniş pilastrlar + kaide + başlık; koridor yüzüne de çerçeve */
  ring(hw+.46,hw+1.0,.3,mCr,0);ring(hw+1.0,hw+1.1,.34,mGd,0);ring(hw+1.1,hw+1.38,.2,mCr,0);
  bb(s*(Rx-.56),s*Rx,zc-.45,zc+.45,yC-.2,yC+1.45,mCr);bb(s*(Rx-.6),s*(Rx-.55),zc-.3,zc+.3,yC+.05,yC+1.2,mGd);bb(s*(Rx-.64),s*(Rx-.56),zc-.55,zc+.55,yC+1.45,yC+1.62,mCr);
  [[zN-1.4,zN],[zP,zP+1.4]].forEach(([za,zb2])=>{
   bb(s*(Rx-.34),s*Rx,za,zb2,yF,ySp,mCr);
   bb(s*(Rx-.46),s*Rx,za-.05,zb2+.05,yF,yF+1.3,mWd);bb(s*(Rx-.5),s*Rx,za-.08,zb2+.08,yF+1.3,yF+1.42,mCr);
   bb(s*(Rx-.5),s*Rx,za-.05,zb2+.05,ySp-.6,ySp+.04,mCr);bb(s*(Rx-.56),s*Rx,za-.08,zb2+.08,ySp+.04,ySp+.2,mCr);bb(s*(Rx-.54),s*(Rx-.48),za,zb2,ySp-.14,ySp-.08,mGd);
   const zm=(za+zb2)/2;[-.38,0,.38].forEach(o=>bb(s*(Rx-.37),s*(Rx-.33),zm+o-.04,zm+o+.04,yF+1.42,ySp-.6,mGd))});
  ring(hw,hw+.5,.22,mCr,-.52);ring(hw+.5,hw+.58,.26,mGd,-.56);
  [zN-.46,zP+.38].forEach(z=>bb(s*(Rx-.18),s*Rx,z,z+.08,yF,ySp,mWd))} /* aydınlatma: tavan lambaları + duvar aplikleri */
 for(let k=8;k<len-2;k+=12){const x=sgn(k);
  const c=new T.Mesh(new T.CylinderGeometry(.6,.6,.12,24),mCr);c.position.set(x,yC-.06,zc);G.add(c);
  const e=new T.Mesh(new T.CylinderGeometry(.46,.46,.05,24),mLp);e.position.set(x,yC-.14,zc);G.add(e);
  const l=new T.PointLight('#ffe2ad',1,24,2);l.position.set(x,yC-3.5,zc);S.add(l);LS.push([l,1])}
 for(let k=4,n=0;k<len-1;k+=6,n++){const x=sgn(k);sconce(x,yF+4.3,zP-.03,0,-1,n%2===0);sconce(x,yF+4.3,zN+.03,0,1,false)}
});
/* orta salon üst kat duvarları: bordo lambri + süpürgelik + üst çıta (açıklıklar ve pencere kapıları hariç) */
/* v223: orta salon üst kat lambrisi söküldü (tuğla) */
/* v201: dekorlu lambri ağı (tek mesh, zemin kotuna oturur) */
{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(WG.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(WG.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(WG.u,2));g.setAttribute('color',new T.Float32BufferAttribute(WG.c,3));g.setIndex(WG.i);
 const m=new T.Mesh(g,M('#290A0D',.7,.02,{vertexColors:true}));m.position.y=yF;m.userData.noMap=1;m.frustumCulled=false;S.add(m)}
/* yan balkonlarda duvar aplikleri */
/* v205: düz aplikler kaldırıldı; yerine pencere dekoru + mumluk */
mv();
if(window.__recollect)window.__recollect();
}catch(e){console.error('v200 üst koridor:',e)}})();
/* ===== v208 RESTORASYON: orta salon üst kat (asma kat balkonları + üst koridorlar) şantiye düzeni ===== */
if(performance.now()-__nt>40)await __nefes(0.958);(()=>{try{const mv=window.__mvStart();
const Rx=CR.Rx,hw=CR.hwO,zc=H_ZD-CR.vO,yF=13.15,yC=CR.yC,zA=H_ZD-(CR.vA+CR.RL),zU=H_ZD-CR.vU,bi=Rx-(Rx-18.5)*1.6,fd=6.4,zT=zA+CR.LD,Hr=CR.Hr,zbw=zT+20.4,RL=CR.RL;
const G=new T.Group();G.userData.noMap=1;S.add(G);
const cvs=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const rnd=(()=>{let s=20261215;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}})();
const std=(c,r,m,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:m||0},o||{}));
const V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0),Q=new T.Quaternion(),M4=new T.Matrix4(),PI=Math.PI;
const inst=(geo,mat,list,cols)=>{if(!list.length)return;const im=new T.InstancedMesh(geo,mat,list.length);list.forEach((m,i)=>{im.setMatrixAt(i,m);if(cols)im.setColorAt(i,cols[i])});im.frustumCulled=false;im.userData.noMap=1;G.add(im);return im};
const Wl=(ox,oz,ux,uz,nx,nz)=>({p:(u,y,v)=>V(ox+ux*u+nx*v,y,oz+uz*u+nz*v),ry:Math.atan2(nx,nz)});
const ori=(w,u,y,v,sx,sy,sz)=>{M4.compose(w.p(u,y,v),Q.setFromAxisAngle(UP,w.ry),V(sx,sy,sz));return M4.clone()};
const mesh=(geo,mat,x,y,z,ry)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);if(ry)o.rotation.y=ry;G.add(o);return o};
const txt=(g,s,x,y,font,col,maxW)=>{maxW=maxW||g.canvas.width*.9;const mk=p=>font.replace(/\d+(\.\d+)?px/,p+'px');let px=+(/(\d+(\.\d+)?)px/.exec(font)||[0,40])[1];g.font=mk(px);while(g.measureText(s).width>maxW&&px>10){px*=.94;g.font=mk(px)}g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
const txtL=(g,s,x,y,font,col,maxW)=>{const mk=p=>font.replace(/\d+(\.\d+)?px/,p+'px');let px=+(/(\d+(\.\d+)?)px/.exec(font)||[0,40])[1];g.font=mk(px);while(g.measureText(s).width>maxW&&px>10){px*=.94;g.font=mk(px)}g.fillStyle=col;g.textAlign='left';g.textBaseline='middle';g.fillText(s,x,y)};
const BX=new T.BoxGeometry(1,1,1);
/* ---------- dokular ---------- */
const osbT=cvs(256,512,(g,w,h)=>{g.fillStyle='#b98a52';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const x=rnd()*w,y=rnd()*h,l=10+rnd()*26,a=rnd()*PI;g.strokeStyle=['rgba(120,80,35,.5)','rgba(225,185,120,.5)','rgba(80,50,20,.4)'][i%3];g.lineWidth=1+rnd()*2.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
 g.strokeStyle='rgba(55,34,14,.85)';g.lineWidth=4;g.strokeRect(1,1,w-2,h-2);g.fillStyle='#5a5a5a';for(let k=0;k<=8;k++){const y=14+k*(h-28)/8;[10,w-10].forEach(x=>{g.beginPath();g.arc(x,y,2.8,0,7);g.fill()})}for(let k=1;k<4;k++){const x=10+k*(w-20)/4;[14,h-14].forEach(y=>{g.beginPath();g.arc(x,y,2.8,0,7);g.fill()})}});
const osbM=std('#ffffff',.9,0,{map:osbT});
/* v230: koridor yamaları kalktı (hepsi perde arkasında ya da tuğla yüzlerde atılıyordu); dokuların tükettiği rnd sırası korunur */for(let i=0;i<6*5244;i++)rnd();
const navy=(W0,H0,lines)=>cvs(W0,H0,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#10224d');gr.addColorStop(1,'#0b1636');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.strokeStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.18)';g.lineWidth=2+rnd()*5;g.beginPath();g.moveTo(rnd()*w,0);g.lineTo(rnd()*w,h);g.stroke()}
 g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=6;g.strokeRect(34,34,w-68,h-68);g.fillStyle='#9aa4b5';for(let x=60;x<w;x+=105)[22,h-22].forEach(y=>{g.beginPath();g.arc(x,y,9,0,7);g.fill()});for(let y=60;y<h;y+=105)[22,w-22].forEach(x=>{g.beginPath();g.arc(x,y,9,0,7);g.fill()});
 lines.forEach((t,i)=>txt(g,t,w/2,h*(i+1)/(lines.length+1),'bold '+Math.round(h/(lines.length+1)*.7)+'px Arial,Helvetica,sans-serif','#fff',w*.84))});
const navyT=navy(2048,1024,['RESTORASYON ÇALIŞMASI','NEDENİYLE GEÇİCİ','OLARAK KAPALIDIR']),navyW=navy(3072,400,['RESTORASYON ÇALIŞMASI NEDENİYLE GEÇİCİ OLARAK KAPALIDIR']);
const netT=cvs(256,256,(g,w,h)=>{g.strokeStyle='rgba(20,60,30,.95)';g.lineWidth=3;for(let i=-w;i<w*2;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke();g.beginPath();g.moveTo(i,h);g.lineTo(i+h,0);g.stroke()}},1);
const netM=std('#ffffff',.9,0,{map:netT,transparent:true,alphaTest:.1,side:2,depthWrite:false});
const rope=std('#c9b88a',.9,0),tubeM=std('#aab1b8',.4,.8),woodM=std('#a98350',.85,0),brass=std('#d9b45a',.3,.85);
/* ---------- OSB paravanlar ---------- */
const RI=[],scafQ=[],DP=1.2,sheets=[],sCols=[],tim=[];const drop=(a,f)=>{const n=a.map(x=>x.length);f();a.forEach((x,i)=>x.length=n[i])};/* v230: f çalışır (rnd sırası aynı kalır), eklediği öğeler atılır */
const osbRun=(w,u0,u1,off,rows,r0)=>{r0=r0||0;RI.push([w,u0,u1,off,rows,r0]);const n=Math.max(1,Math.round((u1-u0)/1.22)),sw=(u1-u0)/n;for(let i=0;i<n;i++)for(let r=r0;r<r0+rows;r++){sheets.push(ori(w,u0+(i+.5)*sw,yF+1.22+2.44*r,off,sw/1.22,1,1));const c=.8+rnd()*.32;sCols.push(new T.Color(c,c*.97,c*.93))}
 [[.08,.1,.06],[(r0+rows)*2.44,.1,.06]].forEach(a=>tim.push(ori(w,(u0+u1)/2,yF+a[0],off-.045,u1-u0,a[1],a[2])));
 for(let i=0;i<=n;i++)tim.push(ori(w,u0+i*sw,yF+(r0+rows)*1.22,off-.045,.06,(r0+rows)*2.44,.05))};
const faces={F1:Wl(-Rx,zA,1,0,0,1),W2:Wl(-Rx,zA,0,1,1,0),E3:Wl(Rx,zA,0,1,-1,0),F4:Wl(Rx,zU,-1,0,0,-1)};
const patch=w=>{if(w===faces.F1||w===faces.F4||w===faces.W2||w===faces.E3)return;/* v223: duvarın kendisi tuğla */rnd()};
osbRun(faces.F1,1.5,43,.22,3);
osbRun(faces.W2,1,43,.9,3);osbRun(faces.W2,17.2,28.6,.9,1,3);
osbRun(faces.E3,1,16.8,.9,3);osbRun(faces.E3,28.9,43,.9,3);
for(let k=0;k<9;k++)[8.8,12.4,16].forEach((dy,j)=>{if((k+j)%3!==0)patch(faces.F1,2.6+k*4.9+(j%2)*1.6,yF+dy,.04,3+rnd()*2,2.8+rnd()*1.6)});
for(let k=0;k<7;k++)[6.5,10,13.5].forEach((dy,j)=>{if((k+j)%3!==1)patch(faces.F4,3+k*6+(j%2)*1.5,yF+dy,.04,3.2+rnd()*2,2.6+rnd()*1.4)});
[faces.W2,faces.E3].forEach(w=>{for(let u=2.8;u<42;u+=4.6)[8.8,12.4,16,19.4].forEach((dy,j)=>{if(u>16&&u<29.5&&dy<13)return;if((Math.floor(u/4.6)+j)%4===3)return;patch(w,u+(j%2)*1.4,yF+dy,.04,3.2+rnd()*2,2.8+rnd()*1.8)})});
drop([sheets,sCols,tim],()=>[1].forEach(s=>{const x0=s*(Rx+.3),ux=s;[[zc-hw,1],[zc+hw,-1]].forEach(([z,nz],wi)=>{const w=Wl(x0,z,ux,0,0,nz);w.hid=1;/* v230: perde arkasındaki üst koridor: kurulmaz */
  for(let m=0;m<8;m++){const k=4+6*m;if(m%3===0){patch(w,k+3,yF+4.2,.035,5.2+rnd()*.6,7.4+rnd()*.6);patch(w,k+3.4,yF+3,.036,3.4,4.2)}else{osbRun(w,k+.95,k+5.05,.22,3);patch(w,k+3,yF+7.9,.035,3.4+rnd(),1.3+rnd()*.5);if(m%3===1&&(m+wi)%2===0)scafQ.push([w,k+1.6])}
   patch(w,k,yF+3.6,.035,1.8,4.8);patch(w,k,yF+7.4,.035,2.2,2.2)}
  patch(w,2,yF+4.5,.035,3.4,6);patch(w,46,yF+4.5,.035,3.6,6.4);patch(w,50,yF+4.8,.035,3.2,6.2)})}));
const planeG=new T.PlaneGeometry(1,1);
inst(new T.BoxGeometry(1.22,2.44,.025),osbM,sheets,sCols);inst(BX,woodM,tim);
/* ---------- iskeleler ---------- */
const tubes=[],ropes=[],planks=[],pCols=[],nets=[];
const tube=(a,b)=>{const d=b.clone().sub(a),l=d.length();Q.setFromUnitVectors(UP,d.normalize());tubes.push(new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),Q,V(1,l,1)))};
const cord=(a,b)=>{const d=b.clone().sub(a),l=d.length();Q.setFromUnitVectors(UP,d.normalize());ropes.push(new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),Q,V(1,l,1)))};
const cloth=(wd,ht,nu,nv,f)=>{const g=new T.PlaneGeometry(wd,ht,nu,nv),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,f(p.getX(i)/wd+.5,p.getY(i)/ht+.5));g.computeVertexNormals();return g};
const BW=2.75,LH=2;
const scaf=(w,u0,nb,v0,lifts,o)=>{o=o||{};const H=lifts*LH+1,uE=u0+nb*BW;
 for(let i=0;i<=nb;i++){const u=u0+i*BW;[v0,v0+DP].forEach(v=>{tube(w.p(u,yF,v),w.p(u,yF+H,v));planks.push(ori(w,u,yF+.03,v,.22,.06,.22));pCols.push(new T.Color(.45,.45,.45))});for(let l=0;l<=lifts;l++)tube(w.p(u,yF+l*LH,v0),w.p(u,yF+l*LH,v0+DP))}
 for(let l=0;l<=lifts;l++)[v0,v0+DP].forEach(v=>tube(w.p(u0,yF+l*LH,v),w.p(uE,yF+l*LH,v)));
 for(let i=0;i<nb;i++)for(let l=0;l<lifts;l++){const a=u0+i*BW,b=a+BW;if((i+l)%2)tube(w.p(a,yF+l*LH,v0+DP),w.p(b,yF+(l+1)*LH,v0+DP));else tube(w.p(b,yF+l*LH,v0+DP),w.p(a,yF+(l+1)*LH,v0+DP))}
 for(let l=1;l<=lifts;l++){for(let k=0;k<5;k++){planks.push(ori(w,(u0+uE)/2+(rnd()-.5)*.1,yF+l*LH+.03,v0+.12+k*.24,nb*BW-.1-rnd()*.3,.045,.225));const c=.8+rnd()*.35;pCols.push(new T.Color(c,c*.85,c*.65))}
  planks.push(ori(w,(u0+uE)/2,yF+l*LH+.18,v0+DP-.02,nb*BW,.15,.03));pCols.push(new T.Color(.8,.65,.45));tube(w.p(u0,yF+l*LH+1,v0+DP),w.p(uE,yF+l*LH+1,v0+DP));tube(w.p(u0,yF+l*LH+.5,v0+DP),w.p(uE,yF+l*LH+.5,v0+DP))}
 if(o.net)nets.push([w,u0,uE,v0+DP+.03,yF+LH,yF+H-1]);
 if(o.tarp){const wd=nb*BW-.3,ht=4.8,y0=yF+LH+.3,g=cloth(wd,ht,30,10,(u,v)=>.06*Math.sin(u*PI*5+v*2)*Math.sin(v*PI)+.03*Math.sin(u*PI*13)),m=std('#ffffff',.85,0,{map:navyT,side:2});
  const me=new T.Mesh(g,m);me.position.copy(w.p((u0+uE)/2,y0+ht/2,v0+DP+.12));me.rotation.y=w.ry;G.add(me);
  for(let u=u0+.15;u<=uE-.15;u+=.62)[y0,y0+ht].forEach((y,j)=>{const a=w.p(u,y,v0+DP+.1),b=w.p(u+.18,y+(j?.12:-.12),v0+DP);cord(a,b);cord(a,w.p(u-.18,y+(j?.12:-.12),v0+DP))})}};
scaf(faces.F1,2.2,4,.35,4,{tarp:1});scaf(faces.F1,31.2,4,.35,4,{net:1});scaf(faces.F1,14,1,.35,4,{net:1});
scaf(faces.W2,1.2,5,1.1,4,{net:1});scaf(faces.W2,29.2,4,1.1,4,{});scaf(faces.E3,1.2,5,1.1,4,{net:1});scaf(faces.E3,29.2,4,1.1,4,{net:1});drop([tubes,ropes,planks,pCols,nets],()=>scafQ.forEach(([w,u])=>scaf(w,u,1,.3,3,{net:1})));
scaf(Wl(bi,zU-fd,-1,0,0,-1),1.2,11,-1.6,2,{tarp:0});
/* iskele F5 önü: lacivert branda (korkuluk tarafı) */
{const w=Wl(bi,zU-fd,-1,0,0,-1),nb=11,wd=nb*BW-.3,ht=3.4,g=cloth(wd,ht,40,10,(u,v)=>.05*Math.sin(u*PI*6+v)*Math.sin(v*PI)),m=std('#ffffff',.85,0,{map:navyW,side:2}),me=new T.Mesh(g,m);me.position.copy(w.p(1.2+nb*BW/2,yF+2.4+ht/2,-.3));me.rotation.y=w.ry;G.add(me);
 for(let u=1.35;u<=1.2+nb*BW-.15;u+=.62)[yF+2.4,yF+2.4+ht].forEach((y,j)=>cord(w.p(u,y,-.3),w.p(u+.18,y+(j?.12:-.12),-.4)))}
inst(new T.CylinderGeometry(.024,.024,1,6),tubeM,tubes);inst(new T.CylinderGeometry(.011,.011,1,5),rope,ropes);inst(BX,std('#ffffff',.85,0),planks,pCols);
nets.forEach(([w,u0,uE,v,y0,y1])=>{const m=new T.Mesh(new T.PlaneGeometry(uE-u0,y1-y0),netM.clone());m.material.map=netT.clone();m.material.map.needsUpdate=true;m.material.map.repeat.set((uE-u0)/1.5,(y1-y0)/1.5);m.position.copy(w.p((u0+uE)/2,(y0+y1)/2,v));m.rotation.y=w.ry;G.add(m)});
/* ---------- yer muşambası, boya kovaları, katlanır merdivenler ---------- */
const crk=cvs(256,256,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<220;i++){const x=rnd()*w,y=rnd()*h,a=rnd()*PI;g.strokeStyle=i%2?'rgba(255,255,255,.4)':'rgba(0,0,0,.3)';g.lineWidth=1+rnd()*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*40,y+Math.sin(a)*40);g.stroke()}},1);crk.repeat.set(2,2);
const dropM=std('#aebbb2',.3,0,{transparent:true,opacity:.62,side:2,depthWrite:false,bumpMap:crk,bumpScale:2,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
[[faces.F1,6,2.2,9,3.6],[faces.F1,38,2.2,9,3.6],[faces.F1,22,1.4,8,2.4],[faces.W2,8,2,3.4,10],[faces.E3,8,2,3.4,10],[faces.W2,36,2,3.4,9],[faces.E3,36,2,3.4,9],[faces.W2,23,1.8,3,11],[faces.E3,23,1.5,3.4,9]].forEach(([w,u,v,wd,dp])=>{const o=mesh(new T.PlaneGeometry(wd,dp),dropM,0,0,0);const p=w.p(u,yF+.016,v);o.position.copy(p);o.rotation.set(-PI/2,0,0);o.rotateZ(rnd()*.6);o.renderOrder=2;});
const bk=[],bkc=[],lids=[],bcols=['#f2efe6','#c9a24a','#3b5d8a','#8a2b2b','#ddd'];
for(let i=0;i<18;i++){const w=[faces.F1,faces.W2,faces.E3][i%3],u=(i%3?3+rnd()*36:3+rnd()*38),v=(i%3?1.7+rnd()*.4:.9+rnd()*.8)+(i%3?0:.3);const p=w.p(u,yF+.18,v);bk.push(new T.Matrix4().compose(p,Q.identity(),V(.15,.36,.15)));bkc.push(new T.Color(bcols[i%5]));lids.push(new T.Matrix4().compose(p.clone().setY(yF+.37),Q.identity(),V(.16,.02,.16)))}
inst(new T.CylinderGeometry(1,.9,1,14),std('#ffffff',.55,.2),bk,bkc);inst(new T.CylinderGeometry(1,1,1,14),std('#6b6f75',.4,.7),lids);
const alu=std('#c9ced3',.35,.8);
const ladder=(x,z,ry)=>{const g=new T.Group();g.position.set(x,yF,z);g.rotation.y=ry;G.add(g);[-1,1].forEach(sd=>[-1,1].forEach(q=>{const r=new T.Mesh(BX,alu);r.scale.set(.05,2.0,.03);r.position.set(q*.3,.96,sd*.42);r.rotation.z=0;r.rotation.x=-sd*.27;g.add(r)}));
 for(let k=0;k<6;k++){const y=.25+k*.28;[-1,1].forEach(sd=>{const r=new T.Mesh(BX,alu);r.scale.set(.6,.03,.07);r.position.set(0,y,0);r.position.z=sd*(.42-(y-.0)*.27);g.add(r)})}
 const top=new T.Mesh(BX,std('#e0b020',.5,.1));top.scale.set(.7,.05,.45);top.position.set(0,1.93,0);g.add(top)};
ladder(-6,zA+3.2,.4);ladder(12,zA+3.5,-.6);ladder(-Rx+3.2,-94,PI/2+.3);ladder(Rx-3.2,-70,-PI/2-.2);ladder(2,zU-2.2,.2);
/* ---------- üç ayaklı şantiye projektörleri ---------- */
const yel=std('#e5b81c',.5,.4),blk=std('#222',.6,.3),lamM=new T.MeshBasicMaterial({color:'#fff4cf'});
const glowT=cvs(128,128,(g)=>{const r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(255,235,170,.6)');r.addColorStop(1,'rgba(255,220,140,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const glowM=new T.MeshBasicMaterial({map:glowT,transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6});
const coneM=new T.MeshBasicMaterial({color:'#ffe9b4',transparent:true,opacity:.05,depthWrite:false,blending:T.AdditiveBlending,side:2});
let legG=null;const mastG=new T.CylinderGeometry(.03,.03,.7,8),hubG=new T.CylinderGeometry(.09,.09,.18,10),lamG=new T.PlaneGeometry(.54,.38),glowG=new T.PlaneGeometry(6,4.5);/* v230: projektörler ortak geometri kullanır */const tripod=(x,z,ax,az,ay,gw)=>{const g=new T.Group();g.position.set(x,yF,z);G.add(g);for(let k=0;k<3;k++){const a=k*PI*2/3+.5,fx=Math.cos(a)*.75,fz=Math.sin(a)*.75,top=V(0,1.75,0),bt=V(fx,0,fz),d=top.clone().sub(bt),l=d.length(),m=new T.Mesh(legG||(legG=new T.CylinderGeometry(.025,.03,l,6)),yel);m.position.copy(top.clone().add(bt).multiplyScalar(.5));m.quaternion.setFromUnitVectors(UP,d.clone().normalize());g.add(m);const ft=new T.Mesh(BX,blk);ft.scale.set(.12,.04,.12);ft.position.set(fx,.02,fz);g.add(ft)}
 const mast=new T.Mesh(mastG,tubeM);mast.position.y=2.0;g.add(mast);const hub=new T.Mesh(hubG,blk);hub.position.y=1.72;g.add(hub);
 const head=new T.Group();head.position.y=2.45;g.add(head);const hb=new T.Mesh(BX,yel);hb.scale.set(.62,.46,.14);head.add(hb);const gl=new T.Mesh(lamG,lamM);gl.position.z=.075;head.add(gl);const fr=new T.Mesh(BX,blk);fr.scale.set(.66,.5,.03);fr.position.z=.06;head.add(fr);
 {const p0=V(x,yF+2.45,z),p1=V(ax,ay,az),d=p0.clone().sub(p1),len=d.length(),c=new T.Mesh(new T.CylinderGeometry(.2,1.9,len,18,1,true),coneM);c.position.copy(p0.clone().add(p1).multiplyScalar(.5));c.quaternion.setFromUnitVectors(UP,d.normalize());G.add(c)}
 head.lookAt(ax,ay,az);head.rotation.x=Math.max(-.5,Math.min(.5,head.rotation.x));
 if(gw){const o=mesh(glowG,glowM,0,0,0);o.position.set(ax,ay,az);o.rotation.y=gw[0];o.position.add(V(gw[1],0,gw[2]));}};
tripod(-6,zA+4,-6,zA+.3,yF+5,[0,0,.3]);tripod(7,zA+4.2,7,zA+.3,yF+5,[0,0,.3]);tripod(-Rx+3.3,-96,-Rx+1,-96,yF+5,[PI/2,.3,0]);tripod(Rx-3.3,-97,Rx-1,-97,yF+5,[-PI/2,-.3,0]);tripod(-Rx+3.3,-72,-Rx+1,-72,yF+5,[PI/2,.3,0]);tripod(Rx-3.3,-71,Rx-1,-71,yF+5,[-PI/2,-.3,0]);
/* ---------- uyarı afişleri ---------- */
const warnT=cvs(1024,560,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.save();g.beginPath();g.rect(0,0,w,h);g.rect(40,40,w-80,h-80);g.clip('evenodd');for(let x=-h;x<w+h;x+=80){g.fillStyle='#c4151c';g.beginPath();g.moveTo(x,h);g.lineTo(x+40,h);g.lineTo(x+40+h,0);g.lineTo(x+h,0);g.fill()}g.restore();
 g.strokeStyle='#222';g.lineWidth=4;g.strokeRect(40,40,w-80,h-80);txt(g,'DİKKAT!',w/2,160,'bold 130px Arial,sans-serif','#c4151c');txt(g,'RESTORASYON ALANI',w/2,290,'bold 82px Arial,sans-serif','#111');txt(g,'GİRİLMEZ',w/2,400,'bold 100px Arial,sans-serif','#c4151c')});
const warnM=std('#ffffff',.6,0,{map:warnT});
const banner=(w,u,y,v,sx)=>{const o=new T.Mesh(planeG,warnM);o.position.copy(w.p(u,y,v));o.rotation.y=w.ry;o.scale.set(sx,sx*.5,1);G.add(o)};
banner(faces.W2,22.8,yF+5.2,.925,5.2);banner(faces.W2,8,yF+3.2,.925,2.4);banner(faces.E3,36,yF+3.2,.925,2.4);banner(faces.F1,32,yF+3.4,.235,2.4);banner(faces.F1,12,yF+3.4,.235,2.4);
/* ---------- kanvas restorasyon perdesi (doğu yan duvar, koridor ağzı) ---------- */
{const cvT=cvs(256,256,(g,w,h)=>{g.fillStyle='#e0d3b2';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=3){g.fillStyle=y%6?'rgba(120,100,60,.08)':'rgba(255,250,230,.12)';g.fillRect(0,y,w,1)}for(let x=0;x<w;x+=3){g.fillStyle=x%6?'rgba(120,100,60,.07)':'rgba(255,250,230,.1)';g.fillRect(x,0,1,h)}for(let i=0;i<40;i++){g.fillStyle='rgba(110,85,45,.05)';g.beginPath();g.arc(rnd()*w,rnd()*h,10+rnd()*30,0,7);g.fill()}},1);
 const wd=7.2,ht=9.4,xC=Rx-.85,rodY=22.55,g=cloth(wd,ht,90,30,(u,v)=>.16*Math.sin(u*PI*2*9)*(.4+.6*v)+.03*Math.sin(u*PI*31));const cm=std('#ffffff',.95,0,{map:cvT,side:2});cvT.repeat.set(3,4);
 const cu=new T.Mesh(g,cm);cu.position.set(xC,rodY-ht/2-.1,zc);cu.rotation.y=-PI/2;G.add(cu);
 const rod=mesh(new T.CylinderGeometry(.05,.05,wd+.8,10),brass,xC+.05,rodY+.05,zc);rod.rotation.x=PI/2;[-1,1].forEach(q=>mesh(new T.SphereGeometry(.12,10,8),brass,xC+.05,rodY+.05,zc+q*(wd/2+.4)));
 for(let i=0;i<4;i++){const z=zc-wd/2+.4+i*(wd-.8)/3;const b=mesh(BX,brass,Rx-.4,rodY+.05,z);b.scale.set(.8,.08,.08)}
 const rg=[];for(let z=zc-wd/2+.2;z<zc+wd/2;z+=.4)rg.push(new T.Matrix4().compose(V(xC+.05,rodY+.05,z),Q.setFromAxisAngle(UP,0),V(1,1,1)));inst(new T.TorusGeometry(.08,.014,6,12),brass,rg);
 const plT=cvs(1024,380,(g,w,h)=>{g.fillStyle='#4f1219';g.fillRect(0,0,w,h);g.strokeStyle='#d6b25a';g.lineWidth=10;g.strokeRect(14,14,w-28,h-28);g.lineWidth=3;g.strokeRect(34,34,w-68,h-68);txt(g,'ZİYARETE KAPALIDIR',w/2,h*.33,'bold 112px Georgia,serif','#f3e7d3');g.fillStyle='#d6b25a';g.fillRect(w/2-150,h*.5,300,4);g.beginPath();g.moveTo(w/2,h*.5-12);g.lineTo(w/2+12,h*.5+2);g.lineTo(w/2,h*.5+16);g.lineTo(w/2-12,h*.5+2);g.fill();txt(g,'RESTORASYON ÇALIŞMASI',w/2,h*.7,'bold 80px Georgia,serif','#e9d9b8')});
 const pl=mesh(new T.PlaneGeometry(3.4,1.26),std('#ffffff',.5,.05,{map:plT}),xC-.2,17.6,zc,-PI/2);const fr=mesh(BX,brass,xC-.17,17.6,zc);fr.scale.set(.04,1.36,3.5);}
/* ---------- ayaklı şantiye künye tabelası (orta asma kat balkonu, iki sütun arası) ---------- */
{const kT=cvs(1536,820,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#14459a';g.fillRect(0,0,w,150);g.fillRect(0,h-26,w,26);txt(g,'RESTORASYON PROJESİ KÜNYE TABELASI',w/2,76,'bold 78px Arial,sans-serif','#fff');
  const rows=[['PROJE ADI',muzeAdi+' Orta Salon ve Üst Kat Restorasyonu'],['İDARE',muzeAdi+' Müdürlüğü'],['YÜKLENİCİ FİRMA','Örnek Restorasyon Yapı Ltd. Şti.'],['İHALE BEDELİ','18.750.000,00 TL'],['İŞİN SÜRESİ','540 takvim günü'],['YER TESLİM TARİHİ','02.03.2026'],['SÖZLEŞME BİTİŞ TARİHİ','24.08.2027']],rh=(h-150-26)/rows.length;
  rows.forEach(([a,b],i)=>{const y=150+i*rh;g.fillStyle=i%2?'#e8effa':'#f8fafe';g.fillRect(0,y,w,rh);g.fillStyle='#14459a';g.fillRect(0,y,520,rh);g.strokeStyle='#14459a';g.lineWidth=3;g.strokeRect(0,y,w,rh);txtL(g,a,28,y+rh/2,'bold 44px Arial,sans-serif','#fff',470);txtL(g,b,548,y+rh/2,'bold 50px Arial,sans-serif','#0b2a63',w-548-26)});
  g.strokeStyle='#14459a';g.lineWidth=14;g.strokeRect(7,7,w-14,h-14)});
 const xs=0,zs=zT+6,gz=yF+1.35;/* v224: korkuluğun üstünden okunsun diye yüksek ayaklı */const pm=window.__kunye=std('#ffffff',.5,.05,{map:kT}),gal=std('#7d8590',.4,.8),bt=std('#2c3138',.6,.4);
 const pn=mesh(new T.PlaneGeometry(6,3.2),pm,xs,gz+3.0,zs+.07,0);mesh(BX,std('#14459a',.5),xs,gz+3.0,zs).scale.set(6.12,3.32,.1);
 [-2.4,2.4].forEach(q=>{const p=mesh(new T.CylinderGeometry(.075,.075,5.95,10),gal,xs+q,yF+2.975,zs-.1);const bp=mesh(BX,bt,xs+q,yF+.03,zs-.1);bp.scale.set(.9,.06,.9);[-1,1].forEach(k=>{const br=mesh(BX,gal,xs+q+k*.3,yF+.75,zs-.1);br.scale.set(.06,1.55,.06);br.rotation.z=k*.38;})});
 [.9,4.2].forEach(y=>{const c=mesh(BX,gal,xs,gz+y-.1,zs-.1);c.scale.set(5,.07,.07)});
 mesh(BX,gal,xs,gz+4.52,zs-.1).scale.set(6.2,.08,.08)}
/* ---------- avizeler kalktı: tavandan sarkan çıplak kablo ve bağlantı noktaları ---------- */
{const zr=(zA+zU)/2,cu=std('#b87333',.35,.85),pvc=['#151515','#6b4423','#245aa8'].map(c=>std(c,.55,0)),nut=std('#e8731a',.5,0),jb=std('#9a9a94',.8,.1),tape=std('#111',.6,0),hkM=std('#4a4036',.6,.6),hkG=new T.TorusGeometry(.09,.015,6,12),ccG=new T.CylinderGeometry(.018,.014,.22,6),fkG=new T.CylinderGeometry(.004,.004,.14,4),ntG=new T.ConeGeometry(.045,.1,8),tpG=new T.CylinderGeometry(.021,.021,.05,8);
 [-2*Rx/3,0,2*Rx/3].forEach((x,i)=>[zr-RL/4,zr,zr+RL/4].forEach((z,j)=>{const b=mesh(BX,jb,x,Hr-.07,z);b.scale.set(.3,.14,.3);const hk=mesh(hkG,hkM,x+.25,Hr-.25,z+.1);hk.rotation.x=PI/2;
  [[4.8,.5,.3],[3.6,-.4,.2],[2.6,.2,-.45]].forEach(([L0,dx,dz],k)=>{const L=L0+((i+j+k)%3)*.7,ox=(k-1)*.07,pts=[V(x+ox,Hr-.12,z),V(x+ox+dx*.25,Hr-L*.45,z+dz*.25),V(x+ox+dx*.7,Hr-L*.8,z+dz*.7),V(x+ox+dx,Hr-L,z+dz)];
   mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.017-k*.002,6,false),pvc[k],0,0,0);const e=pts[3],cc=mesh(ccG,cu,e.x,e.y-.1,e.z);cc.rotation.z=(k-1)*.35;[-1,0,1].forEach(q=>{const f=mesh(fkG,cu,e.x+q*.02,e.y-.26,e.z);f.rotation.z=q*.5});
   if(k===0){mesh(ntG,nut,e.x,e.y+.3,e.z);mesh(tpG,tape,e.x,e.y+.12,e.z)}})}))}
/* ===== v209: ek detaylar: OSB işaretleri, nem lekeleri, moloz, çuvallar, uyarı bandı, koniler, ekipman, ışık huzmeleri, ikinci pano ===== */
{
const mkDecal=(w,h,f)=>std('#ffffff',.9,0,{map:cvs(w,h,f),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5,side:2});
const decM=[
 mkDecal(512,256,(g,w,h)=>{txt(g,'NO: 07',w/2,h/2-10,'bold 120px Arial','#e8641a');for(let i=0;i<9;i++){g.fillStyle='#e8641a';g.fillRect(60+i*50+rnd()*20,h*.74,6,16+rnd()*50)}}),
 mkDecal(512,256,(g,w,h)=>{g.strokeStyle='#1c6fd1';g.lineWidth=14;g.beginPath();g.moveTo(40,150);g.lineTo(440,150);g.moveTo(380,95);g.lineTo(450,150);g.lineTo(380,205);g.stroke();txt(g,'SÖKÜLECEK',w/2,60,'bold 60px Arial','#1c6fd1')}),
 mkDecal(512,256,(g,w,h)=>{g.strokeStyle='#d0261c';g.lineWidth=18;g.beginPath();g.moveTo(130,30);g.lineTo(380,200);g.moveTo(380,30);g.lineTo(130,200);g.stroke();for(let i=0;i<7;i++){g.fillStyle='#d0261c';g.fillRect(150+i*35,200,7,14+rnd()*30)}}),
 mkDecal(512,256,(g,w,h)=>{txt(g,'KORUNACAK',w/2,90,'bold 84px Arial','#2a9d4a');g.strokeStyle='#2a9d4a';g.lineWidth=10;g.strokeRect(30,30,452,120);txt(g,'ÇİZMEYİN',w/2,208,'bold 50px Arial','#2a9d4a')})];
const dl=[[],[],[],[]];
for(let i=0;i<RI.length*8;i++){const[w,u0,u1,off,rows,r0]=RI[i%RI.length],H=(r0+rows)*2.44;if(u1-u0<2)continue;const o=ori(w,u0+.7+rnd()*(u1-u0-1.4),yF+.9+rnd()*(H-1.8),off+.02,1.1+rnd()*.5,.55+rnd()*.25,1);if(!w.hid)dl[i%4].push(o)}
dl.forEach((l,i)=>inst(planeG,decM[i],l));
/* nem ve su lekeleri */
const stT=cvs(256,256,g=>{const r=g.createRadialGradient(128,110,10,128,128,120);r.addColorStop(0,'rgba(90,60,30,.5)');r.addColorStop(.6,'rgba(110,80,40,.22)');r.addColorStop(1,'rgba(110,80,40,0)');g.fillStyle=r;g.fillRect(0,0,256,256);for(let i=0;i<9;i++){g.fillStyle='rgba(70,45,20,.2)';g.fillRect(40+rnd()*170,100,3+rnd()*5,40+rnd()*110)}});
const stM=std('#ffffff',1,0,{map:stT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
{const l=[];for(let k=0;k<9;k++)l.push(ori(faces.F1,2.5+k*4.7,yF+4.6+rnd()*4,.03,3+rnd()*2,3+rnd()*2.5,1));
 drop([l],()=>[1].forEach(s=>[[zc-hw,1],[zc+hw,-1]].forEach(([z,nz])=>{const w=Wl(s*(Rx+.3),z,s,0,0,nz);for(let k=0;k<5;k++)l.push(ori(w,3+k*9+rnd()*3,yC-1.2-rnd()*1.5,.03,2.6+rnd()*2,2.4+rnd()*1.5,1))})));
 inst(planeG,stM,l)}
/* moloz, toz ve çuvallar */
const rb=[],rbc=[],dust=[],dustT=cvs(128,128,g=>{const r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(215,208,192,.55)');r.addColorStop(1,'rgba(215,208,192,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const rubble=(w,u,v,n,sp)=>{for(let i=0;i<n;i++){const s=.03+rnd()*.11;rb.push(new T.Matrix4().compose(w.p(u+(rnd()-.5)*sp,yF+s*.5,v+(rnd()-.5)*sp*.4),new T.Quaternion().setFromEuler(new T.Euler(rnd()*3,rnd()*3,rnd()*3)),V(s*(1+rnd()),s,s*(1+rnd()))));const c=rnd();rbc.push(c<.45?new T.Color(.74,.7,.62):c<.8?new T.Color(.55,.24,.17):new T.Color(.4,.38,.34))}
 const o=new T.Matrix4().compose(w.p(u,yF+.02,v),new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,w.ry)),V(sp*1.5,sp*.9,1));dust.push(o)};
for(let k=0;k<7;k++)rubble(faces.F1,3.5+k*6.2,.7,18,3);
drop([rb,rbc,dust],()=>[1].forEach(s=>[[zc-hw,1],[zc+hw,-1]].forEach(([z,nz])=>{const w=Wl(s*(Rx+.3),z,s,0,0,nz);for(let m=1;m<8;m+=2)rubble(w,4+6*m+3.2,.6,12,2.6)})));
inst(new T.IcosahedronGeometry(1,0),std('#ffffff',.95,0),rb,rbc);inst(planeG,std('#ffffff',1,0,{map:dustT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),dust);
{const sk=[],sc=[];const sack=(w,u,v,n)=>{for(let i=0;i<n;i++){const l=i<4?0:1,c=.82+rnd()*.15;sk.push(new T.Matrix4().compose(w.p(u+(i%4)*.62+(rnd()-.5)*.08,yF+.12+l*.2,v+(rnd()-.5)*.1),new T.Quaternion().setFromEuler(new T.Euler((rnd()-.5)*.2,w.ry+(rnd()-.5)*.5,(rnd()-.5)*.1)),V(.38,.13,.27)));sc.push(new T.Color(c,c,c*.95))}};
 sack(faces.F1,19.6,1.4,8);sack(faces.F1,27.4,1.5,6);sack(faces.W2,5,1.2,8);sack(faces.E3,38,1.2,6);sack(faces.E3,30.5,1.5,5);
 inst(new T.SphereGeometry(1,10,8),std('#ffffff',.9,0),sk,sc)}
/* çimento paleti */
{const w=faces.F1,pl=std('#8a6a43',.9,0);for(let k=0;k<3;k++){const o=new T.Mesh(BX,pl);o.position.copy(w.p(24+.0,yF+.07,3.2));o.scale.set(1.2,.06,.1);o.position.add(V(0,0,(k-1)*.45));G.add(o)}
 const cT=cvs(256,128,(g,W,H)=>{g.fillStyle='#d8d4c8';g.fillRect(0,0,W,H);g.fillStyle='#1d4f9a';g.fillRect(0,H*.3,W,H*.4);txt(g,'ÇİMENTO',W/2,H/2,'bold 40px Arial','#fff')}),cM=std('#fff',.85,0,{map:cT});
 for(let l=0;l<3;l++)for(let i=0;i<4;i++){const b=new T.Mesh(BX,cM);b.position.copy(w.p(23.35+(i%2)*.62,yF+.2+l*.17,2.9+Math.floor(i/2)*.4));b.rotation.y=w.ry+(rnd()-.5)*.08;b.scale.set(.58,.15,.36);G.add(b)}
 const sw=new T.Mesh(BX,std('#dfe9ee',.1,0,{transparent:true,opacity:.2,depthWrite:false}));sw.position.copy(w.p(23.65,yF+.35,3.1));sw.scale.set(1.45,.65,.95);G.add(sw)}
/* uyarı bandı, koniler, kazıklar */
const tpT=cvs(256,32,g=>{for(let x=-32;x<288;x+=32){g.fillStyle='#c4151c';g.beginPath();g.moveTo(x,32);g.lineTo(x+16,32);g.lineTo(x+32,0);g.lineTo(x+16,0);g.fill()}},1);
const tapeMat=std('#ffffff',.6,0,{map:tpT,side:2,color:'#ffffff'});
const tapeBetween=(a,b)=>{const d=b.clone().sub(a),len=Math.hypot(d.x,d.z),g=new T.PlaneGeometry(len,.07,24,1),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++){const u=p.getX(i)/len+.5;p.setY(i,p.getY(i)-.09*(1-Math.pow(2*u-1,2)));uv.setX(i,uv.getX(i)*len/.3)}
 const m=new T.Mesh(g,tapeMat.clone());m.material.map=tpT.clone();m.material.map.needsUpdate=true;m.material.map.repeat.set(len/.5,1);m.position.copy(a.clone().add(b).multiplyScalar(.5));m.rotation.y=-Math.atan2(d.z,d.x);G.add(m)};
const post=(x,z,h)=>{mesh(new T.CylinderGeometry(.022,.022,h,6),tubeM,x,yF+h/2,z);mesh(new T.CylinderGeometry(.1,.12,.03,10),std('#222',.6,.3),x,yF+.015,z)};
[-1,1].forEach(q=>{const x1=q*9.15,x2=q*14.85,z=zT-.55;post(x1,z,1.05);post(x2,z,1.05);tapeBetween(V(x1,yF+1.0,z),V(x2,yF+1.0,z));tapeBetween(V(x1,yF+.6,z),V(x2,yF+.6,z))});
{const orT=std('#ee6a12',.6,0),wT=std('#f2f2f2',.5,0),bk=std('#222',.6,0);const cone=(x,z)=>{mesh(new T.ConeGeometry(.17,.7,14),orT,x,yF+.37,z);mesh(new T.CylinderGeometry(.11,.125,.14,14),wT,x,yF+.34,z);const b=mesh(BX,bk,x,yF+.02,z);b.scale.set(.42,.04,.42)};
 [[-9.4,zT-1.1],[9.4,zT-1.1],[-14.6,zT-1.1],[14.6,zT-1.1],[Rx-2.5,zc-4],[Rx-2.5,zc+4],[-Rx+2.2,zc-4.2],[-Rx+2.2,zc+4.2]].forEach(a=>cone(a[0],a[1]))}
/* el arabası, kesme tezgâhları, kablo makarası, uzatma kabloları */
{const w=faces.F1,bp=std('#1d5fa8',.5,.3),st=std('#2b2b2b',.7,.4);const wb=new T.Group();wb.position.copy(w.p(28.3,yF,3.6));wb.rotation.y=w.ry+.4;G.add(wb);
 const tr=new T.Mesh(BX,bp);tr.scale.set(.9,.3,.6);tr.position.set(0,.55,0);wb.add(tr);const tr2=tr.clone();tr2.scale.set(.7,.2,.5);tr2.position.set(-.05,.7,0);wb.add(tr2);const wh=new T.Mesh(new T.CylinderGeometry(.22,.22,.1,16),st);wh.rotation.x=PI/2;wh.position.set(.55,.22,0);wb.add(wh);
 [-1,1].forEach(q=>{const h=new T.Mesh(BX,st);h.scale.set(1.1,.04,.04);h.position.set(-.7,.5,q*.27);h.rotation.z=.2;wb.add(h);const lg=new T.Mesh(BX,st);lg.scale.set(.04,.4,.04);lg.position.set(-.4,.2,q*.27);wb.add(lg)});
 const rub=new T.Mesh(new T.IcosahedronGeometry(.3,0),std('#a69a84',.95));rub.position.set(0,.8,0);rub.scale.set(1.3,.7,1);wb.add(rub);
 [[-12,zA+5.5,.3],[13.5,zA+5.8,-.4]].forEach(([x,z,ry])=>{const sh=new T.Group();sh.position.set(x,yF,z);sh.rotation.y=ry;G.add(sh);[-.55,.55].forEach(q=>{const t1=new T.Mesh(BX,woodM);t1.scale.set(.08,.8,.08);t1.position.set(q,.4,0);sh.add(t1);const t2=new T.Mesh(BX,woodM);t2.scale.set(.08,.8,.08);t2.position.set(q,.4,0);t2.rotation.x=.35;sh.add(t2)});const tp=new T.Mesh(BX,woodM);tp.scale.set(1.5,.08,.22);tp.position.y=.8;sh.add(tp)});
 const rl=new T.Group();rl.position.set(-3.2,yF,zA+6.2);G.add(rl);[-.17,.17].forEach(y=>{const d=new T.Mesh(new T.CylinderGeometry(.36,.36,.03,20),std('#d6b020',.5,.2));d.rotation.x=PI/2;d.position.y=.4;d.position.z=y;rl.add(d)});const dr=new T.Mesh(new T.CylinderGeometry(.24,.24,.3,16),std('#f26b13',.6,0));dr.rotation.x=PI/2;dr.position.y=.4;rl.add(dr);const bs=new T.Mesh(BX,st);bs.scale.set(.1,.4,.6);bs.position.set(0,.2,0);rl.add(bs);
 const cabM=std('#f08a12',.5,0);[[-6,zA+4],[7,zA+4.2]].forEach(([x,z],i)=>{const P=[V(-3.2,yF+.03,zA+6.2),V(-3.2+(x+3.2)*.4,yF+.02,zA+6.8+i),V(-3.2+(x+3.2)*.8,yF+.02,zA+5+i*.3),V(x,yF+.03,z)];mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),30,.014,5,false),cabM,0,0,0)})}
/* iskele künyesi ve baretler */
{const hh=[],hc=[];[[faces.F1,2.2],[faces.F1,13.2],[faces.F1,31.2],[faces.W2,1.2],[faces.E3,1.2],[faces.E3,29.2]].forEach(([w,u],i)=>{hh.push(new T.Matrix4().compose(w.p(u+.04,yF+1.65,i<2?.28:1.04),Q.identity(),V(.15,.15,.15)));hc.push(new T.Color(i%2?'#f2f2f2':'#f2c21a'))});inst(new T.SphereGeometry(1,12,7,0,PI*2,0,PI/2),std('#ffffff',.4,.1),hh,hc)}
{const tagT=cvs(256,160,(g,w,h)=>{g.fillStyle='#d12a1f';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(10,10,w-20,h-20);g.fillStyle='#d12a1f';g.fillRect(10,10,w-20,46);txt(g,'İSKELE',w/2,34,'bold 34px Arial','#fff');txt(g,'KULLANIMA',w/2,86,'bold 30px Arial','#d12a1f');txt(g,'KAPALI',w/2,124,'bold 36px Arial','#d12a1f')}),tg=std('#fff',.6,0,{map:tagT});
 [[faces.F1,2.2,.28],[faces.F1,13.2,.28],[faces.F1,31.2,.28],[faces.W2,1.2,1.04],[faces.E3,1.2,1.04],[faces.E3,29.2,1.04],[faces.W2,29.2,1.04]].forEach(([w,u,v])=>{const o=new T.Mesh(planeG,tg);o.position.copy(w.p(u+1.4,yF+1.4,v+DP+.04));o.rotation.y=w.ry;o.scale.set(.5,.31,1);G.add(o)})}
/* ışık huzmeleri, toz zerreleri ve ek ışıklar */
{ const n=260,pa=new Float32Array(n*3);for(let i=0;i<n;i++){pa[i*3]=-21+rnd()*42;pa[i*3+1]=yF+.8+rnd()*9;pa[i*3+2]=zA+.6+rnd()*9}const gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(pa,3));const pt=new T.Points(gg,new T.PointsMaterial({map:glowT,color:'#fff0c8',size:.09,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending}));pt.frustumCulled=false;G.add(pt);
 [[-6,yF+5,zA+5],[7,yF+5,zA+5.2],[0,yF+6,zT+3]].forEach(([x,y,z])=>{const l=new T.PointLight('#ffe2a8',.9,24,2);l.position.set(x,y,z);S.add(l);LS.push([l,.9])})}
/* ikinci pano çifti: iş güvenliği (künye tabelasının iki yanında) */
{const zs=zT+6,sgT=(t1,t2,ic)=>cvs(512,360,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#14459a';g.fillRect(0,0,w,70);txt(g,t1,w/2,36,'bold 42px Arial','#fff');g.fillStyle='#1c6fd1';g.beginPath();g.arc(w/2,175,70,0,7);g.fill();g.fillStyle='#fff';ic(g,w/2,175);txt(g,t2,w/2,296,'bold 38px Arial','#14459a');g.strokeStyle='#14459a';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8)});
 const hat=(g,x,y)=>{g.beginPath();g.arc(x,y+8,40,PI,0);g.fill();g.fillRect(x-52,y+6,104,14);g.fillRect(x-8,y-36,16,20)},boot=(g,x,y)=>{g.fillRect(x-30,y-42,36,70);g.beginPath();g.moveTo(x-30,y+28);g.lineTo(x+46,y+28);g.lineTo(x+46,y+8);g.lineTo(x+6,y-4);g.lineTo(x+6,y+28);g.fill()};
 [[-4.5,'İŞ GÜVENLİĞİ','BARET TAKINIZ',hat],[4.5,'İŞ GÜVENLİĞİ','KORUYUCU AYAKKABI',boot]].forEach(([x,a,b,ic])=>{const m=std('#fff',.5,.05,{map:sgT(a,b,ic)});mesh(new T.PlaneGeometry(2.1,1.48),m,x,yF+3.3,zs+.05);mesh(BX,std('#14459a',.5),x,yF+3.3,zs).scale.set(2.2,1.58,.08);[-.8,.8].forEach(q=>{mesh(new T.CylinderGeometry(.04,.04,4.0,8),std('#7d8590',.4,.8),x+q,yF+2,zs-.08);const bp=mesh(BX,std('#2c3138',.6,.4),x+q,yF+.03,zs-.08);bp.scale.set(.5,.06,.5)})});
 /* künye çerçevesine cıvatalar */
 [[-2.95,3.15],[2.95,3.15],[-2.95,-.05],[2.95,-.05]].forEach(([dx,dy])=>mesh(new T.CylinderGeometry(.05,.05,.04,6),std('#9aa1a9',.3,.9),dx,yF+2.9+dy,zT+6.075).rotation.x=PI/2)}
/* tavanda avize izleri: kırık sıva ve kurum */
{const l=[];const zr=(zA+zU)/2;[-2*Rx/3,0,2*Rx/3].forEach(x=>[zr-RL/4,zr,zr+RL/4].forEach(z=>l.push(new T.Matrix4().compose(V(x,Hr-.012,z),new T.Quaternion().setFromEuler(new T.Euler(PI/2,0,rnd()*6)),V(1.8,1.8,1)))));inst(planeG,stM,l)}
}

/* ===== v210: şantiye giriş kapıları, sarı-beyaz zemin çizgileri, seyyar portal vinçler, genişletilmiş aydınlatma ===== */
{
const ysT=cvs(128,64,g=>{g.fillStyle='#f2f2f0';g.fillRect(0,0,128,64);g.fillStyle='#f2c21a';for(let x=-64;x<192;x+=32){g.beginPath();g.moveTo(x,64);g.lineTo(x+16,64);g.lineTo(x+16+64,0);g.lineTo(x+64,0);g.fill()}},1);
const ysM=std('#ffffff',.55,.05,{map:ysT});
const line=(x1,z1,x2,z2,wd)=>{const len=Math.hypot(x2-x1,z2-z1),m=new T.Mesh(new T.PlaneGeometry(len,wd),std('#ffffff',.7,0,{map:ysT.clone(),polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));m.material.map.needsUpdate=true;m.material.map.repeat.set(len/.6,1);m.position.set((x1+x2)/2,yF+.022,(z1+z2)/2);m.rotation.set(-PI/2,0,Math.atan2(z2-z1,x2-x1));G.add(m)};
line(-bi,zU-fd+.4,bi,zU-fd+.4,.28);[-1,1].forEach(q=>{line(q*(bi+.4),zT,q*(bi+.4),zU-fd,.28)});
line(-8.3,zT+6.2,8.3,zT+6.2,.28);
const gsT=cvs(768,256,(g,w,h)=>{g.fillStyle='#f2c21a';g.fillRect(0,0,w,h);g.strokeStyle='#111';g.lineWidth=8;g.strokeRect(6,6,w-12,h-12);txt(g,'ŞANTİYE GİRİŞ KAPISI',w/2,h*.34,'bold 84px Arial,sans-serif','#111',w*.88);txt(g,'İZİNSİZ GİRİLMEZ',w/2,h*.74,'bold 76px Arial,sans-serif','#c4151c',w*.84)});
const gsM=std('#ffffff',.6,0,{map:gsT,side:2});
const gate=(cx,cz,ry,wd)=>{const g=new T.Group();g.position.set(cx,yF,cz);g.rotation.y=ry;G.add(g);
 const sb=(x,y,w,h,d,rz)=>{const m=new T.Mesh(BX,ysM);m.scale.set(w,h,d);m.position.set(x,y,0);if(rz)m.rotation.z=rz;g.add(m)};
 [-wd/2,0,wd/2].forEach(x=>sb(x,1.45,.12,2.9,.12));
 [-1,1].forEach(q=>{const lx=q*wd/4,lw=wd/2-.14;sb(lx,.18,lw,.1,.07);sb(lx,2.0,lw,.1,.07);sb(lx,1.1,lw,.07,.05);const dg=Math.hypot(lw,1.82);sb(lx,1.09,dg,.08,.05,q*Math.atan2(1.82,lw));
  const nm=new T.Mesh(new T.PlaneGeometry(lw,1.8),netM);nm.position.set(lx,1.09,0);g.add(nm)});
 const sp=new T.Mesh(new T.PlaneGeometry(wd*.8,wd*.8/3),gsM);sp.position.set(0,2.55,.075);g.add(sp);const sp2=sp.clone();sp2.rotation.y=PI;sp2.position.z=-.075;g.add(sp2)};
gate(-12,zT-1.6,0,5.8);gate(12,zT-1.6,0,5.8);
[-12,12].forEach(x=>{line(x-2.9,zT-.8,x+2.9,zT-.8,.28);line(x-2.9,zT-2.4,x+2.9,zT-2.4,.28)});
/* seyyar portal vinç */
const gantry=(cx,cz,ry,sp)=>{const g=new T.Group();g.position.set(cx,yF,cz);g.rotation.y=ry;G.add(g);const yl=std('#e5b81c',.5,.4),st=std('#2b2b2b',.7,.4),H=4.4,hs=sp/2,hz=.65;
 const bx=(x,y,z,w,h,d,m,rx,rz)=>{const o=new T.Mesh(BX,m||yl);o.scale.set(w,h,d);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;g.add(o);return o};
 [-1,1].forEach(a=>[-1,1].forEach(b=>{bx(a*hs,H/2,b*hz,.1,H,.1);const w=new T.Mesh(new T.CylinderGeometry(.16,.16,.1,12),st);w.rotation.x=PI/2;w.position.set(a*hs,.16,b*hz+b*.13);g.add(w);bx(a*hs,.05,b*hz,.2,.1,.5,st)}));
 [-1,1].forEach(b=>{bx(0,H,b*hz,sp+.5,.2,.1);bx(0,.5,b*hz,sp,.07,.07)});[-1,1].forEach(a=>{bx(a*hs,H,0,.1,.2,hz*2);bx(a*hs,.5,0,.07,.07,hz*2);const d=Math.hypot(hz,H*.8);bx(a*hs,H*.5,0,.05,.05,d*.9,yl,.62)});
 bx(0,H+.22,0,sp+.5,.2,.2);const tr=bx(.5,H-.2,0,.6,.3,.4,st);bx(.5,H-.4,0,.05,.05,.05);
 const ch=new T.Mesh(new T.CylinderGeometry(.012,.012,1.6,5),st);ch.position.set(.5,H-1.15,0);g.add(ch);const hk=new T.Mesh(new T.TorusGeometry(.1,.025,6,12,4.6),st);hk.position.set(.5,H-2.05,0);g.add(hk);
 const ld=new T.Mesh(new T.CylinderGeometry(.28,.24,.5,14),std('#f2efe6',.6,.2));ld.position.set(.5,H-2.5,0);g.add(ld);[-.2,.2].forEach(a=>{const r=new T.Mesh(new T.CylinderGeometry(.006,.006,.5,4),st);r.position.set(.5+a,H-2.2,0);r.rotation.z=-a*1.6;g.add(r)})};
gantry(0,zA+3.4,0,3.8);
/* koridorlar boyunca ayaklı aydınlatıcılar + ışıklar */
[[Rx+14,zc],[Rx+34,zc]].forEach(([x,z])=>{const l=new T.PointLight('#ffe2a8',.85,26,2);l.position.set(x,yF+5.5,z);S.add(l);LS.push([l,.85])})}

/* ---------- giriş uyarısı ve merdiven tetikleyicisi ---------- */
{const o=window.__stairStep;let tl=0;window.__stairStep=(p,s)=>{if(window.__ustKatKapali&&!window.__up&&!window.__mz){if(Math.abs(Math.abs(p.x)-12)<3.9&&p.z>zbw-.5&&p.z<zbw+2.7){const n=performance.now();if(n-tl>4500){tl=n;window.__restToast&&window.__restToast('Merdivenler restorasyon nedeniyle kapalıdır. Üst kata geçiş yoktur.')}}return}o&&o(p,s)}}
mv();
{const H=window.__stairH,M=window.__mzOK,St=window.__stairStep,dx=CR.mx,dz=CR.mz;
 window.__stairH=(x,z)=>H(x-dx,z-dz);window.__mzOK=(x,z)=>M(x-dx,z-dz);
 window.__stairStep=(p,s)=>{if(window.__up)return;p.x-=dx;p.z-=dz;St(p,s);p.x+=dx;p.z+=dz}}
if(window.__recollect)window.__recollect();
}catch(e){console.error('v208 restorasyon:',e)}})();

/* ===== v223: orta salon ZEMİN KAT şantiyesi: kabartmalı tuğla, sökük sıva, dokulu sunta, iskele, ayaklı projektörler, malzemeler ===== */
if(performance.now()-__nt>40)await __nefes(0.961);(()=>{try{const mv=window.__mvStart(),rn=RS.rn,std=RS.std,PI=Math.PI;
const Rx=CR.Rx,zA=H_ZD-(CR.vA+CR.RL),zU=H_ZD-CR.vU,zB=H_ZD-CR.vA,zT=zA+CR.LD,zbw=zT+20.4,zk=H_ZD-CR.Lv+CR.w3,wk=CR.w,Hc=CR.Hc,Hr=CR.Hr,zK=zA+.16;
const G=new T.Group();G.userData.noMap=1;S.add(G);
const V=(x,y,z)=>new T.Vector3(x,y,z),UP_=V(0,1,0),SH=[],blk=(x1,x2,z1,z2,ns)=>{W.push({x1,x2,z1,z2});if(!ns)SH.push([(x1+x2)/2,(z1+z2)/2,(x2-x1)*1.45+.35,(z2-z1)*1.45+.35,.014])};
/* toplu çizim: aynı biçim + malzeme tek örneklemeli ağda */
const GE={b:new T.BoxGeometry(1,1,1),c:new T.CylinderGeometry(1,1,1,12),s:new T.SphereGeometry(1,12,8),k:new T.ConeGeometry(1,1,14),i:new T.IcosahedronGeometry(1,0),t:new T.CylinderGeometry(1,1,1,7)};
{const g=new T.SphereGeometry(1,14,10),a=g.attributes.position,f=c=>Math.sign(c)*Math.pow(Math.abs(c),.4);for(let i=0;i<a.count;i++)a.setXYZ(i,f(a.getX(i)),f(a.getY(i)),f(a.getZ(i)));g.computeVertexNormals();GE.q=g}
/* kenarları pahlı tuğla gövdesi: yanlar koyu (derz gölgesi), ön yüz açık */
{const p=[],c=[],Z=.5,B=.5-.2,q=(a,b,e,d,s)=>[a,b,e,a,e,d].forEach(v=>{p.push(...v);const k=v[2]<0?.3:v[2]<.4?.78:1;c.push(k*s,k*s,k*s)}),X=.5,x=.465,y=.4;
 const f=[[-x,-y,Z],[x,-y,Z],[x,y,Z],[-x,y,Z]],m=[[-X,-X,B],[X,-X,B],[X,X,B],[-X,X,B]],k=[[-X,-X,-Z],[X,-X,-Z],[X,X,-Z],[-X,X,-Z]];q(...f,1);[[0,1,.62],[1,2,.85],[2,3,1.12],[3,0,.85]].forEach(([i,j,s])=>{q(m[i],m[j],f[j],f[i],s);q(k[i],k[j],m[j],m[i],s*.8)});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();GE.r=g}
const mt={brick:RS.brick(),osb:RS.osb(),siva:RS.siva,wood:std('#a98350',.85),koyu:std('#4a2f1c',.85),cel:std('#aab1b8',.4,.8),kara:std('#24262a',.6,.3),sari:std('#e5b81c',.5,.35),alu:std('#c9ced3',.35,.8),renk:std('#ffffff',.85),lam:new T.MeshBasicMaterial({color:'#fff4cf'}),amp:new T.MeshBasicMaterial({color:'#ffe6ae'}),kab:std('#17130f',.7),tur:std('#ee6a12',.6),bey:std('#f2f2f2',.5),bordo:std('#2a0a0e',.75),bordo2:std('#3b1015',.7),
 cim:std('#ffffff',.9,0,{map:RS.tex(256,128,g=>{g.fillStyle='#c9bfa6';g.fillRect(0,0,256,128);g.fillStyle='#8a2a1c';g.fillRect(0,30,256,58);g.fillStyle='#fff';g.font='bold 42px Arial';g.textAlign='center';g.fillText('ÇİMENTO',128,74);g.fillStyle='#3a3020';g.font='20px Arial';g.fillText('50 kg',128,114)})})};
/* tekil ağlar örneklemeli ağlarla malzeme paylaşmaz (gereksiz gölgelendirici değişimi olmasın) */
const one={};['cim','kab','kara','siva','tur','wood'].forEach(k=>one[k]=mt[k].clone());one.brick=RS.brick();{const b=mt.brick.clone();b.onBeforeCompile=mt.brick.onBeforeCompile;b.vertexColors=true;mt.brick=b}
mt.cim.map.repeat.set(3,1);const L={},Q0=new T.Quaternion(),E0=new T.Euler();
const add=(g,m,M4,c)=>{const k=g+'|'+m;(L[k]||(L[k]=[])).push([M4,c])};
const put=(g,m,x,y,z,sx,sy,sz,ry,c,rx,rz)=>add(g,m,new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(E0.set(rx||0,ry||0,rz||0,'YXZ')),V(sx,sy,sz)),c);
const rod=(a,b,r,m,c)=>{const d=b.clone().sub(a),l=d.length();add('t',m||'cel',new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(UP_,d.normalize()),V(r,l,r)),c)};
const mesh=(g,m,x,y,z,ry)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;G.add(o);return o};
const gr=(a,b)=>{const k=a+rn()*(b-a);return new T.Color(k,k*.97,k*.92)};
/* duvarlar: p(u,y,v): u duvar boyunca (dünya ekseni), v salona doğru */
const F={W:{ax:'z',at:-Rx,n:1,ry:PI/2,a:zA,b:zB},E:{ax:'z',at:Rx,n:-1,ry:-PI/2,a:zA,b:zB},B:{ax:'x',at:zB,n:-1,ry:PI,a:-Rx,b:Rx},N:{ax:'x',at:zK,n:1,ry:0,a:-Rx,b:Rx},NU:{ax:'x',at:zA,n:1,ry:0,a:-Rx,b:Rx},BU:{ax:'x',at:zU,n:-1,ry:PI,a:-Rx,b:Rx}};
/* v224: giriş koridoru (kapı ile salon arası) */const kx=HX+7.15-CR.mx;F.K1={ax:'x',at:zk+wk,n:-1,ry:PI,a:kx,b:-Rx};F.K2={ax:'x',at:zk-wk,n:1,ry:0,a:kx,b:-Rx};F.KD={ax:'z',at:kx+.04,n:1,ry:PI/2,a:zk-wk,b:zk+wk};
const P=(f,u,y,v)=>f.ax==='z'?V(f.at+f.n*v,y,u):V(u,y,f.at+f.n*v);
const at=(f,g,m,u,y,v,su,sy,sv,c,rz,rx)=>{const p=P(f,u,y,v);put(g,m,p.x,p.y,p.z,su,sy,sv,f.ry,c,rx||0,rz||0)};

/* ---------- 1) kabartma: göz hizasında (0-4,5 m) her tuğla gerçek çıkıntı; yukarıda dokudaki tuğlaların bir bölümü ---------- */
{const bw=RS.bw,bh=RS.bh,seyrek=(f,r,k)=>{const x=Math.sin(r*12.9898+k*78.233+f.at*3.17+(f.ax==='z'?7.1:0))*43758.5453;return x-Math.floor(x)},run=(f,y0,y1,pr,no)=>{const o=f.ax==='z'?CR.mz:CR.mx;for(let r=Math.ceil(y0/bh-.01);(r+1)*bh<=y1;r++){const sh=r%2?-.5:0;for(let k=Math.floor((f.a+o)/bw-sh);(k+sh)*bw<f.b+o;k++){if(rn()>pr)continue;let a=(k+sh)*bw-o,b=a+bw;a=Math.max(a,f.a-.012);b=Math.min(b,f.b+.012);const w=b-a;if(w<.07)continue;const u=(a+b)/2,y=(r+.5)*bh;if(no&&no(u,y))continue;const d=.035+Math.pow(rn(),1.6)*.075,c_=gr(.84,1.12),z_=(rn()-.5)*.02;/* v253: kabartma seyreltildi (göz hizasında %20, yukarıda %33); rastgele sayı sırası korunur, öbür yerleşimler kaymaz */if(seyrek(f,r,k)<(y<4.48?.2:.33))continue;at(f,'r','brick',u,y,d/2-.004,w-.03,bh-.031,d,c_,z_)}}};
 const E_=4.48,ic=(u,a,b)=>u>a+.3&&u<b-.3,kap=u=>Math.abs(u-zk)<wk+.02;
 const nW=(u,y)=>kap(u)||(y<4.6&&ic(u,zk+wk+.6,zk+wk+6.7))||(y<7&&ic(u,-87.5,-78.9)),nE=(u,y)=>(y<7&&ic(u,-76.5,-66.7))||(y<4.6&&ic(u,-98,-90.6)),nB=(u,y)=>(y<4.6&&ic(u,-20.6,-13.3))||(y<7&&ic(u,4.6,11.9));
 [[F.W,nW],[F.E,nE],[F.B,nB]].forEach(([f,n])=>{run(f,0,E_,.965,n);run(f,E_,12.3,.24,n)});
 [[F.K1],[F.K2]].forEach(([f,n])=>{run(f,0,E_,.965,n);run(f,E_,11.7,.24,n)});[[zk-wk,zk-2.29],[zk+2.29,zk+wk]].forEach(([a,b])=>run(Object.assign({},F.KD,{a,b}),0,5.46,.965));run(F.KD,5.46,11.7,.3);
 run(F.W,20.6,Hr-.5,.13);run(F.E,21.5,Hr-.5,.13,u=>Math.abs(u-(H_ZD-CR.vO))<5);run(F.NU,20.6,Hr-.5,.15);run(F.BU,17,Hr-.5,.07)}

/* ---------- 2) sökük sıva: tuğlanın üstünde kalmış kalın, kırık kenarlı sıva adaları ---------- */
const harcM=std('#8d8170',1,0,{map:RS.siva.map});const sok=(f,u,y,a,b)=>{const n=46,s=rn()*99,pt=[];for(let i=0;i<n;i++){const t=i/n*2*PI,c=Math.cos(t),q=Math.sin(t),r=.72+.2*Math.sin(t*3+s)+.1*Math.sin(t*5+s*2)+(rn()-.5)*.13;pt.push(new T.Vector2(Math.sign(c)*Math.pow(Math.abs(c),.75)*a/2*r,Math.sign(q)*Math.pow(Math.abs(q),.75)*b/2*r))}
 const g=new T.ExtrudeGeometry(new T.Shape(pt),{depth:.1,bevelEnabled:true,bevelSize:.05,bevelThickness:.035,bevelOffset:-.03,bevelSegments:1});const p=P(f,u,y,.03);mesh(g,one.siva,p.x,p.y,p.z,f.ry);
 /* altta kalan ince harç katmanı */const h=mesh(new T.ExtrudeGeometry(new T.Shape(pt.map((q,i)=>{const k=1.14+.16*Math.sin(i*1.7+s)+rn()*.1;return new T.Vector2(q.x*k,q.y*k)})),{depth:.045,bevelEnabled:true,bevelSize:.03,bevelThickness:.015,bevelSegments:1}),harcM,p.x,p.y,p.z,f.ry)};
[[F.W,-62,9.6,5,3],[F.W,-77.6,8.2,3.4,4.6],[F.W,-83.5,10.4,5.4,2.2],[F.W,-94,7,3.6,3.4],[F.E,-61.5,10,4.4,2.6],[F.E,-72,9.8,6,2.6],[F.E,-80.5,6.6,3,3.4],[F.E,-91,10,5.2,2.8],[F.E,-97,5,3,3.2],[F.B,-17.5,9.4,4.6,3.2],[F.B,-9,10.6,5.2,2],[F.B,1.5,8.8,4.4,3.4],[F.B,12,10.2,6,2.4],[F.B,19.6,7,3,3.6],
 [F.W,-67,24.6,4.6,2.4],[F.W,-80,25,5.4,2],[F.W,-92,24.4,4,2.6],[F.E,-66,24.8,4.6,2.2],[F.E,-94,24.6,5,2.4],[F.NU,-15,24.6,5,2.6],[F.NU,-2,25.2,6,2],[F.NU,11,24.4,4.6,2.8],[F.BU,-13,24.8,5,2],[F.BU,4,25,5.4,1.8],[F.K1,-26.6,7.4,3.4,2.6],[F.K2,-25.4,5.9,3,2.2],[F.K2,-28.2,9.2,2.6,2.4],[F.KD,zk,8,3.6,2]].forEach(a=>sok(...a));

/* ---------- 3) dokulu sunta: kapının olduğu duvar tümüyle, niş yanları, duvar paravanları ---------- */
const osb=(f,u0,u1,y0,rows,v,c0)=>{const n=Math.max(1,Math.round((u1-u0)/1.22)),w=(u1-u0)/n;for(let i=0;i<n;i++)for(let r=0;r<rows;r++)at(f,'b','osb',u0+(i+.5)*w,y0+1.22+r*2.44,v+rn()*.012,w-.012,2.43,.03,gr(.78,1.05));};
const kus=(f,u0,u1,y,v)=>at(f,'b','wood',(u0+u1)/2,y,v,u1-u0,.1,.05,gr(.8,1.1));
{const x1=Rx-.05,rows=5;[[-x1,-15.05],[-8.95,-1.75],[1.75,8.95],[15.05,x1]].forEach(([a,b])=>{osb(F.N,a,b,0,rows,.07);[2.44,4.88,7.32,9.76].forEach(y=>kus(F.N,a,b,y,.11))});
 osb(F.N,-1.75,1.75,3.66,3,.07);for(let i=0;i<3;i++)at(F.N,'b','osb',(i-1)*1.166,11.6,.07,1.15,1.1,.03,gr(.8,1));
 /* kapının yerinde: ahşap iskeletli, çapraz kuşaklı geçici sunta kapı */
 [-1.72,1.72].forEach(x=>at(F.N,'b','wood',x,1.86,.14,.14,3.72,.12,gr(.85,1)));at(F.N,'b','wood',0,3.7,.14,3.58,.16,.12,gr(.85,1));
 [-1,1].forEach(q=>{at(F.N,'b','osb',q*.83,1.82,.1,1.62,3.56,.04,gr(.95,1.08));[.35,1.85,3.35].forEach(y=>at(F.N,'b','wood',q*.83,y,.145,1.58,.13,.045,gr(.85,1.05)));[.1,1.56].forEach(x=>at(F.N,'b','wood',q*x,1.82,.14,.1,3.5,.04,gr(.85,1.05)));
  [[1.1,1],[2.6,1]].forEach(([y,k])=>at(F.N,'b','wood',q*.83,y,.142,1.98,.11,.04,gr(.85,1.05),q*k*.74));
  [.6,3.1].forEach(y=>at(F.N,'b','kara',q*1.6,y,.18,.3,.06,.02))});
 at(F.N,'b','cel',0,1.62,.19,.36,.07,.03);at(F.N,'b','sari',0,1.5,.21,.11,.12,.05);
 const sT=RS.tex(1024,360,(g,w,h)=>{g.fillStyle='#f2c21a';g.fillRect(0,0,w,h);g.strokeStyle='#111';g.lineWidth=14;g.strokeRect(12,12,w-24,h-24);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#111';g.font='bold 104px Arial';g.fillText('GEÇİCİ KAPAMA',w/2,130,w-90);g.fillStyle='#b5121a';g.font='bold 74px Arial';g.fillText('ŞANTİYE · GİRİLMEZ',w/2,252,w-90)});
 mesh(new T.PlaneGeometry(2.3,.81),std('#ffffff',.6,0,{map:sT}),0,4.5,zK+.1);
 /* nişin iki yanındaki ahşap gövde */
 const NW={ax:'z',at:-9,n:1,ry:PI/2},NE={ax:'z',at:9,n:-1,ry:-PI/2};[NW,NE].forEach(f=>{osb(f,zA+.2,zT-.05,0,5,.03);[2.44,7.32].forEach(y=>kus(f,zA+.2,zT-.05,y,.07))})}
/* duvar paravanları */
const pano=(f,a,b,r)=>{osb(f,a,b,.02,r,.2);const n=Math.round((b-a)/1.22);for(let i=0;i<=n;i++)at(f,'b','wood',a+(b-a)*i/n,r*1.22,.15,.06,r*2.44,.06,gr(.8,1));[.1,r*2.44-.05].forEach(y=>kus(f,a,b,y,.24))};
pano(F.W,zk+wk+.6,zk+wk+6.7,2);pano(F.W,-87.5,-78.9,3);pano(F.E,-76.5,-66.7,3);pano(F.E,-98,-90.6,2);pano(F.B,-20.6,-13.3,2);pano(F.B,4.6,11.9,3);
/* duvara yaslı, yere istifli levhalar */
[[F.W,-60.2],[F.E,-64.6],[F.B,0]].forEach(([f,u],n)=>{for(let i=0;i<4;i++)at(f,'b','osb',u+i*.16-(n?.3:0),1.16,.5+i*.05,1.22,2.44,.02,gr(.8,1.05),0,-.17);});
const ist=(x,z,ry,n)=>{[-.8,0,.8].forEach(d=>put('b','wood',x+Math.sin(ry)*d,.06,z+Math.cos(ry)*d,1.2,.1,.12,ry));for(let i=0;i<n;i++)put('b','osb',x+(rn()-.5)*.05,.125+i*.027,z+(rn()-.5)*.05,1.22,2.44,.022,ry+(rn()-.5)*.02,gr(.78,1.05),PI/2);blk(x-1.3,x+1.3,z-1.3,z+1.3)};
/* merdiven gövdesine yaslı levhalar */
{const SW={ax:'z',at:-8.86,n:1,ry:PI/2},SE={ax:'z',at:8.86,n:-1,ry:-PI/2};[[SW,-92.4,5],[SW,-89.6,3],[SE,-90.4,6]].forEach(([f,u,n])=>{for(let i=0;i<n;i++)at(f,'b','osb',u+i*.22,1.17,.34+i*.05,1.22,2.44,.022,gr(.78,1.05),0,-.16);const p=P(f,u,0,.3);blk(p.x-.6,p.x+.6,u-.7,u+1.7)})}
ist(18.2,-70.2,.12,16);ist(-3.6,-94.5,1.45,9);

/* ---------- 4) iskeleler ---------- */
const isk=(f,u0,nb,v0,lf)=>{const BW=2.5,LH=2,DP=1.15,Hh=lf*LH+1,p=(u,y,v)=>P(f,u,y,v);for(let i=0;i<=nb;i++){const u=u0+i*BW;[v0,v0+DP].forEach(v=>{rod(p(u,.03,v),p(u,Hh,v),.026);at(f,'b','koyu',u,.025,v,.24,.05,.24)});for(let l=0;l<=lf;l++)rod(p(u,l*LH+.2,v0),p(u,l*LH+.2,v0+DP),.022)}
 const uE=u0+nb*BW;for(let l=1;l<=lf;l++){[v0,v0+DP].forEach(v=>rod(p(u0,l*LH,v),p(uE,l*LH,v),.022));[.5,1].forEach(h=>rod(p(u0,l*LH+h,v0+DP),p(uE,l*LH+h,v0+DP),.02));for(let k=0;k<4;k++)at(f,'b','wood',(u0+uE)/2+(rn()-.5)*.15,l*LH+.045,v0+.16+k*.27,nb*BW+.1,.045,.25,gr(.75,1.1));at(f,'b','wood',(u0+uE)/2,l*LH+.14,v0+DP,nb*BW,.15,.03,gr(.8,1.05))}
 for(let i=0;i<nb;i++)for(let l=0;l<lf;l++){const a=u0+i*BW,b=a+BW,s=(i+l)%2;rod(p(s?a:b,l*LH+.2,v0+DP),p(s?b:a,(l+1)*LH,v0+DP),.017)}
 /* merdiven */[0,.42].forEach(d=>rod(p(u0+.5+d,.05,v0+DP+.5),p(u0+.5+d,LH+1,v0+DP+.06),.022,'alu'));for(let k=1;k<9;k++){const t=k/9.6;rod(p(u0+.5,.05+t*(LH+.95),v0+DP+.5-.44*t),p(u0+.92,.05+t*(LH+.95),v0+DP+.5-.44*t),.014,'alu')}
 const a=p(u0-.15,0,v0-.2),b=p(uE+.15,0,v0+DP+.15);blk(Math.min(a.x,b.x),Math.max(a.x,b.x),Math.min(a.z,b.z),Math.max(a.z,b.z));
 /* kat üstü malzeme */at(f,'c','renk',u0+1.1,LH+.24,v0+.6,.16,.34,.16,new T.Color('#f2efe6'));at(f,'c','renk',uE-1,2*LH+.24,v0+.55,.16,.34,.16,new T.Color('#3b5d8a'))};
isk(F.B,-11.4,4,.4,4);isk(F.B,13,3,.4,3);isk(F.E,-88.6,4,.45,4);isk(F.W,-97.8,3,.45,4);

/* ---------- 5) ayaklı şantiye aydınlatmaları (çift başlı) ---------- */
const glT=RS.tex(128,128,g=>{const q=g.createRadialGradient(64,64,3,64,64,64);q.addColorStop(0,'rgba(255,235,180,.75)');q.addColorStop(.35,'rgba(255,220,150,.25)');q.addColorStop(1,'rgba(255,210,130,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}),glM=new T.SpriteMaterial({map:glT,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.8});
const proj=(x,z,ax,az,ay,li)=>{const a=Math.atan2(ax-x,az-z),c=Math.cos(a),s=Math.sin(a),t=V(x,1.15,z);for(let k=0;k<3;k++){const b=a+PI/3+k*2*PI/3;rod(V(x+Math.sin(b)*.72,.02,z+Math.cos(b)*.72),t,.022,'sari');put('b','kara',x+Math.sin(b)*.72,.025,z+Math.cos(b)*.72,.12,.05,.12,b)}
 rod(V(x,.5,z),V(x,2.55,z),.024);put('c','kara',x,1.15,z,.06,.16,.06);put('c','kara',x,1.75,z,.045,.1,.045);rod(V(x-c*.55,2.55,z+s*.55),V(x+c*.55,2.55,z-s*.55),.022,'kara');
 [-1,1].forEach(q=>{const hx=x+q*c*.42,hz=z-q*s*.42,d=V(ax-hx,ay-2.75,az-hz),yw=Math.atan2(d.x,d.z),pt=-Math.max(-.2,Math.min(.75,Math.atan2(d.y,Math.hypot(d.x,d.z)))),e=V(0,0,1).applyEuler(E0.set(pt,yw,0,'YXZ'));
  put('b','sari',hx,2.78,hz,.5,.38,.13,yw,0,pt);put('b','kara',hx+e.x*.06,2.78+e.y*.06,hz+e.z*.06,.55,.43,.04,yw,0,pt);put('b','lam',hx+e.x*.085,2.78+e.y*.085,hz+e.z*.085,.44,.32,.02,yw,0,pt);
  const sp=new T.Sprite(glM);sp.scale.set(1.7,1.7,1);sp.position.set(hx+e.x*.2,2.78+e.y*.2,hz+e.z*.2);G.add(sp)});
 blk(x-.5,x+.5,z-.5,z+.5);if(li){const l=new T.PointLight('#ffdca0',li,17,1.6);const d=V(ax-x,0,az-z).normalize();l.position.set(x+d.x*1.3,3.1,z+d.z*1.3);S.add(l);LS.push([l,li])}};
proj(-16.2,-63.2,-17,zB,5,1.5);proj(1.6,-64.4,1,zB,6,1.5);proj(17.4,-66.4,Rx,-72.5,6,1.5);proj(-17.8,-77.2,-Rx,-82.5,5.5,1.4);proj(-5.6,-88.5,-2.4,zA,5,1.5);proj(5.6,-88.5,2.4,zA,5,0);proj(4.8,-74.8,10.5,-82,6,1.3);proj(-4.8,-74.8,-10.5,-82,6,0);proj(18.6,-78.4,Rx,-84,5,1.3);
/* yerde projektör kabloları ve kablo makarası */
const kablo=(a,c)=>{const p=a.map(([x,z])=>V(x,.025,z));G.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),48,.016,5,false),c?one.tur:one.kab))};
kablo([[-16.2,-63.2],[-13,-65],[-8,-63.8],[-3,-66],[1.6,-64.4]],1);kablo([[1.6,-64.4],[4,-68],[2.4,-72],[4.8,-74.8],[3,-80],[6.8,-84],[5.6,-88.5]],0);kablo([[-5.6,-88.5],[-2,-90],[1,-87.5],[5.6,-88.5]],1);kablo([[17.4,-66.4],[12,-68],[8,-66.5],[4,-68]],0);
{const x=2.9,z=-67.2;[-.17,.17].forEach(d=>put('c','sari',x,.36,z+d,.36,.03,.36,0,0,PI/2));put('c','tur',x,.36,z,.23,.3,.23,0,0,PI/2);put('b','kara',x,.04,z,.5,.06,.5);blk(x-.4,x+.4,z-.3,z+.3)}
/* sökülen avizelerin yerine çıplak ampul: balkon altı ve giriş koridoru */
const ampul=(x,y0,z,y1)=>{rod(V(x,y0,z),V(x,y1,z),.012,'kab');put('c','kab',x,y1-.04,z,.035,.12,.035);put('s','amp',x,y1-.17,z,.075,.1,.075);const sp=new T.Sprite(glM);sp.scale.set(1,1,1);sp.position.set(x,y1-.17,z);G.add(sp)};
[-6,6].forEach(x=>ampul(x*.62,12.6,zA+zB-(zB-3)+3.4,9.4));ampul(-Rx-6.4,Hc,zk,7.6);

/* ---------- 6) malzeme: palet, moloz, kum, sökülen parke ve lambri, el arabası, betoniyer ---------- */
const palet=(x,z,ry)=>{const c=Math.cos(ry),s=Math.sin(ry);[-.45,0,.45].forEach(d=>put('b','wood',x+s*d,.07,z+c*d,1.25,.1,.12,ry));for(let i=-3;i<=3;i++)put('b','wood',x+c*i*.19,.135,z-s*i*.19,.14,.025,1.05,ry,gr(.75,1.05))};
const cimento=(x,z,ry,n)=>{palet(x,z,ry);const c=Math.cos(ry),s=Math.sin(ry);for(let l=0;l<n;l++)[-.31,.31].forEach(d=>put('q','cim',x+c*d+(rn()-.5)*.04,.25+l*.19,z-s*d+(rn()-.5)*.04,.3,.1,.46,ry+(rn()-.5)*.12,gr(.85,1.05)));blk(x-.75,x+.75,z-.75,z+.75)};
cimento(-18.9,-66.4,.1,5);cimento(-17.2,-66.1,-.08,3);cimento(12.4,-62.6,.2,4);
const tugla=(x,z,ry)=>{palet(x,z,ry);const c=Math.cos(ry),s=Math.sin(ry),R_=['#9a4a33','#86402f','#a85a3e','#72362a','#b06a48'];for(let l=0;l<6;l++)for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(l===5&&rn()>.45)continue;const a=(i-1.5)*.28,b=(j-1.5)*.24;put('b','renk',x+c*a+s*b,.2+l*.115,z-s*a+c*b,.262,.105,.22,ry+(rn()-.5)*.05,new T.Color(R_[rn()*5|0]))}blk(x-.75,x+.75,z-.75,z+.75)};
tugla(15,-69.4,.3);tugla(-12.2,-67.6,-.25);tugla(7.4,-92.6,.1);
const molozM=std('#8f867a',1),moloz=(x,z,r,h,n)=>{const g=new T.ConeGeometry(r,h,30,7),a=g.attributes.position;for(let i=0;i<a.count;i++){const f=.8+rn()*.35;a.setX(i,a.getX(i)*f);a.setZ(i,a.getZ(i)*f);if(a.getY(i)>-h/2+.01)a.setY(i,a.getY(i)+(rn()-.5)*h*.12)}g.computeVertexNormals();mesh(g,molozM,x,h/2-.01,z);
 for(let i=0;i<n;i++){const t=rn()*6.3,q=Math.pow(rn(),.7)*1.35,y=Math.max(0,(1-q)*h),s=.05+rn()*.13,c=rn();put('i','renk',x+Math.cos(t)*q*r,y+s*.35,z+Math.sin(t)*q*r,s*(1+rn()),s*.8,s*(1+rn()),rn()*3,c<.45?new T.Color('#9a4a33'):c<.75?gr(.55,.75):gr(.3,.45),rn()*3)}blk(x-r*.85,x+r*.85,z-r*.85,z+r*.85)};
moloz(-6.6,-60.7+-1.6,1.5,.85,110);moloz(20.2,-101.2,1.3,.8,80);moloz(-19.9,-101.5,1.4,.9,80);
/* duvar diplerinde dökülmüş sıva ve tuğla kırıkları */
[[F.W,zA+1,-75.5],[F.W,-66.5,zB-.6],[F.E,zA+1,zB-.6],[F.B,-Rx+1,Rx-1]].forEach(([f,a,b])=>{for(let u=a;u<b;u+=.17){if(rn()>.6)continue;const s=.02+Math.pow(rn(),2.4)*.12,c=rn(),p=P(f,u,s*.4,.1+Math.pow(rn(),2)*1.3);put('i','renk',p.x,p.y,p.z,s*(1+rn()),s,s*(1+rn()),rn()*3,c<.4?new T.Color('#9a4a33'):c<.8?gr(.6,.8):gr(.35,.45),rn()*3)}});
{const x=9.6,z=-63.4,g=new T.ConeGeometry(1.15,.75,36,7),a=g.attributes.position;for(let i=0;i<a.count;i++){const f=1+(rn()-.5)*.12;a.setX(i,a.getX(i)*f);a.setZ(i,a.getZ(i)*f)}g.computeVertexNormals();mesh(g,std('#b79b6c',1),x,.37,z);rod(V(x+.1,.5,z+.2),V(x+.75,1.6,z+.7),.02,'wood');put('b','cel',x+.02,.42,z+.13,.26,.34,.02,.8,0,-.5);blk(x-1,x+1,z-1,z+1)}
/* sökülen parke yığını (eski zeminden) */
{const pm=std('#ffffff',.6,0,{map:(()=>{const t=new T.CanvasTexture(starCanvas);t.encoding=T.sRGBEncoding;t.repeat.set(.5,.5);return t})()}),n=54,im=new T.InstancedMesh(GE.b,pm,n),m=new T.Matrix4();for(let i=0;i<n;i++){const st=i<30,k=st?i%3:0,l=st?Math.floor(i/3):0;if(st)m.compose(V(-8.6+k*.78+(rn()-.5)*.06,.04+l*.052,-70.6+(rn()-.5)*.06),Q0.setFromEuler(E0.set(0,(rn()-.5)*.14,0)),V(.7,.045,.7));else{const t=rn()*6.3,q=.9+rn()*1;m.compose(V(-7.8+Math.cos(t)*q*1.3,.06+rn()*.12,-70.6+Math.sin(t)*q),new T.Quaternion().setFromEuler(E0.set((rn()-.5)*.4,rn()*3,(rn()-.5)*.4)),V(.7,.04,rn()>.5?.7:.16))}im.setMatrixAt(i,m)}im.frustumCulled=false;G.add(im);blk(-9.4,-6.2,-71.6,-69.6)}
/* sökülen bordo lambri panoları: duvara yaslı */
[[F.W,-76.1],[F.E,-79.4],[F.B,2.4],[F.E,-62.4]].forEach(([f,u])=>[0,1].forEach(i=>{const v=.36+i*.08,o=u+i*.2;at(f,'b','bordo',o,.6,v,1.3,1.16,.05,0,0,-.16);[-1,1].forEach(q=>{at(f,'b','bordo2',o,.6+q*.42,v+.035-q*.067,1.1,.05,.03,0,0,-.16);at(f,'b','bordo2',o+q*.54,.6,v+.035,.05,.86,.03,0,0,-.16)})}));
/* el arabası */
{const x=-9.8,z=-64.6,ry=.7,g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;G.add(g);const b=(m,sx,sy,sz,px,py,pz,rz,rx)=>{const o=new T.Mesh(GE.b,m);o.scale.set(sx,sy,sz);o.position.set(px,py,pz);if(rz)o.rotation.z=rz;if(rx)o.rotation.x=rx;g.add(o)},yl=std('#2c7a3f',.5,.3);
 b(yl,.95,.04,.5,0,.46,0);[-1,1].forEach(q=>{b(yl,1.05,.36,.03,0,.62,q*.3,0,q*.25);b(one.wood,1.9,.045,.045,-.42,.44,q*.3,-.09);b(one.kara,.04,.42,.04,-.36,.21,q*.27)});b(yl,.03,.38,.6,.53,.62,0,-.35);b(yl,.03,.34,.6,-.5,.6,0,.2);const w=new T.Mesh(new T.TorusGeometry(.17,.05,8,18),one.kara);w.position.set(.72,.22,0);g.add(w);
 for(let i=0;i<26;i++){const o=new T.Mesh(GE.i,i%3?one.siva:one.brick);o.scale.setScalar(.06+rn()*.07);o.position.set((rn()-.5)*.8,.68+rn()*.12,(rn()-.5)*.42);o.rotation.set(rn()*3,rn()*3,0);g.add(o)}blk(x-.8,x+.8,z-.7,z+.7)}
/* betoniyer */
{const x=16.6,z=-61.2,g=new T.Group();g.position.set(x,0,z);g.rotation.y=-.6;G.add(g);const or=std('#e2661a',.5,.25),b=(m,a,c,r)=>{const d=c.clone().sub(a),o=new T.Mesh(GE.t,m);o.scale.set(r,d.length(),r);o.position.copy(a).lerp(c,.5);o.quaternion.setFromUnitVectors(UP_,d.normalize());g.add(o)};
 const dr=new T.Mesh(new T.LatheGeometry([[.16,-.5],[.42,-.42],[.5,-.1],[.5,.1],[.3,.5],[.33,.53],[.27,.5],[.45,.08]].map(a=>new T.Vector2(...a)),24),std('#e2661a',.5,.25,{side:2}));dr.position.y=1.15;dr.rotation.z=-.75;g.add(dr);const ri=new T.Mesh(new T.TorusGeometry(.51,.025,8,28),one.kara);ri.position.y=1.15;ri.rotation.set(PI/2,.75,0);g.add(ri);
 [-1,1].forEach(q=>{b(or,V(-.5,.15,q*.5),V(0,1.15,q*.56),.03);b(or,V(.5,.05,q*.5),V(0,1.15,q*.56),.03);const w=new T.Mesh(new T.TorusGeometry(.17,.045,8,18),one.kara);w.position.set(-.5,.2,q*.56);g.add(w)});b(or,V(-.5,.15,-.5),V(-.5,.15,.5),.03);b(or,V(.5,.1,-.5),V(.5,.1,.5),.03);const mo=new T.Mesh(GE.b,one.kara);mo.scale.set(.34,.42,.3);mo.position.set(-.42,.75,.5);g.add(mo);blk(x-.8,x+.8,z-.8,z+.8)}
/* testere sehpası + kalas, boya kovaları, koniler, katlanır merdiven */
const sehpa=(x,z,ry)=>{const c=Math.cos(ry),s=Math.sin(ry),w=(a,b)=>[x+c*a+s*b,z-s*a+c*b];[-.85,.85].forEach(a=>{const q=w(a,0);put('b','wood',q[0],.78,q[1],.1,.09,.9,ry);[-1,1].forEach(b=>{const t=w(a,b*.18),e=w(a,b*.42);rod(V(t[0],.76,t[1]),V(e[0],0,e[1]),.03,'wood')})});[-.25,0,.24].forEach((b,i)=>{const q=w(.1*i,b);put('b',i?'wood':'osb',q[0],.85,q[1],2.7,.045,.2,ry+(i-1)*.02,gr(.85,1.1))});blk(x-1.1,x+1.1,z-.8,z+.8)};
sehpa(8.2,-70.6,.25);sehpa(-1.2,-99.5+2.2,0);
[[-14.8,-64.6],[-14.3,-64.3],[6.6,-64.8],[18.6,-74.2],[19,-74.7],[-19.6,-76.2],[4,-93.4],[4.5,-93.1],[10.4,-60.6]].forEach(([x,z],i)=>{put('c','renk',x,.18,z,.16,.36,.16,0,new T.Color(['#f2efe6','#c9a24a','#3b5d8a','#d8d4c8'][i%4]));put('c','cel',x,.365,z,.15,.012,.15)});
[[-18.3,-75.2],[-18.3,-67.2],[-13.2,-70],[10.6,-67.4],[13,-71.6],[-3.4,-63.2],[3.8,-61.6]].forEach(([x,z])=>{put('b','kara',x,.02,z,.4,.04,.4,rn());put('k','tur',x,.38,z,.16,.7,.16);put('c','bey',x,.36,z,.098,.12,.098)});
{const x=-12.6,z=-61.9;[-1,1].forEach(q=>{[-1,1].forEach(a=>rod(V(x+a*.28,0,z+q*.6),V(x+a*.2,2.3,z+q*.05),.022,'alu'));for(let k=1;k<7;k++){const t=k/7.4;put('b','alu',x,t*2.3,z+q*(.6-.55*t),.52,.03,.07)}});put('b','sari',x,2.32,z,.46,.05,.3)}
/* yer koruma naylonları: kırışık, küçük parçalar */
{const dm=std('#dfe8ea',.22,0,{transparent:true,opacity:.42,side:2,depthWrite:false});[[-15.6,-60.6,6,3.4,.1],[8,-61.2,5.4,3,-.15],[19.4,-84,3.6,7,.05],[-2,-87.6,6,3.6,.3]].forEach(([x,z,w,d,ry],n)=>{const g=new T.PlaneGeometry(w,d,50,36),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i),v=a.getY(i),rd=(s,k)=>1-Math.abs(2*RS.vn(u*s+50+n*9,v*s+50,4096,k)-1);a.setZ(i,Math.pow(rd(.9,3),5)*.12+Math.pow(rd(2.2,5),4)*.05);a.setX(i,u+.12*Math.sin(v*2+n));a.setY(i,v+.12*Math.sin(u*1.7+n))}g.rotateX(-PI/2);g.computeVertexNormals();const o=mesh(g,dm,x,.03,z,ry);o.renderOrder=2})}
/* salon içi uyarı levhaları */
{const uT=(a,b,c,bg)=>std('#ffffff',.6,0,{map:RS.tex(768,512,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle=bg;g.fillRect(0,0,w,150);for(let x=-80;x<w+80;x+=80){g.fillStyle='#111';g.beginPath();g.moveTo(x,h);g.lineTo(x+40,h);g.lineTo(x+90,h-50);g.lineTo(x+50,h-50);g.fill()}g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font='bold 96px Arial';g.fillText(a,w/2,80,w-60);g.fillStyle='#111';g.font='bold 70px Arial';g.fillText(b,w/2,245,w-60);g.font='bold 54px Arial';g.fillStyle=bg;g.fillText(c,w/2,360,w-60);g.strokeStyle='#111';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10)})});
 const lv=(f,u,y,v,m,w)=>{const p=P(f,u,y,v);mesh(new T.PlaneGeometry(w,w*.667),m,p.x,p.y,p.z,f.ry)};
 const m1=uT('DİKKAT','RESTORASYON ALANI','BARET TAKINIZ','#c4151c'),m2=uT('İŞ GÜVENLİĞİ','İSKELE ALTINDA','DURMAYINIZ','#14459a');lv(F.B,8.2,4.2,.23,m1,2.2);lv(F.E,-71.6,4.2,.23,m2,2.2);lv(F.W,-83.2,4.2,.23,m1,2.2);lv(F.W,zk+wk+3.6,3.2,.23,m2,1.7)}
/* v224: giriş koridoru şantiyeye katıldı: beton zemin, tuğla kapı duvarı, birkaç malzeme */
{const w=-Rx-kx+.02,o=mesh(new T.PlaneGeometry(w,2*wk).rotateX(-PI/2),RS.beton(w,2*wk),kx+w/2,.045,zk);
 const bb=(y0,y1,z0,z1)=>mesh(new T.BoxGeometry(.04,y1-y0,z1-z0),one.brick,kx+.02,(y0+y1)/2,(z0+z1)/2);bb(0,Hc-.3,zk-wk,zk-2.27);bb(0,Hc-.3,zk+2.27,zk+wk);bb(5.35,Hc-.3,zk-2.27,zk+2.27);
 for(let i=0;i<3;i++)at(F.K2,'b','osb',-24.2+i*.17,1.2,.36+i*.05,1.22,2.44,.022,gr(.8,1.05),0,-.15);SH.push([-24,zk-wk+.35,2.2,1,.056]);
 [[-23.2,zk+2.45],[-23.6,zk+2.6]].forEach(([x,z],i)=>{put('c','renk',x,.225,z,.16,.36,.16,0,new T.Color(i?'#c9a24a':'#f2efe6'));put('c','cel',x,.41,z,.15,.012,.15);SH.push([x,z,.6,.6,.056])});
 [F.K1,F.K2].forEach(f=>{for(let u=kx+1;u<-Rx-.1;u+=.16){if(rn()>.55)continue;const s=.015+Math.pow(rn(),2.4)*.07,p=P(f,u,.045+s*.4,.12+Math.pow(rn(),2)*.6),c=rn();put('i','renk',p.x,p.y,p.z,s*(1+rn()),s,s*(1+rn()),rn()*3,c<.45?new T.Color('#8d4c3a'):gr(.5,.75),rn()*3)}})}
/* v224: yerde küçük, ayaklı künye tabelası: salona girince karşıda */
if(window.__kunye){const x=-14.4,z=-68.7,ry=Math.atan2(-.93,-.36),g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;G.add(g);const gal=std('#7d8590',.4,.8),b=(m,sx,sy,sz,px,py,pz,rx)=>{const o=new T.Mesh(GE.b,m);o.scale.set(sx,sy,sz);o.position.set(px,py,pz);if(rx)o.rotation.x=rx;g.add(o)};
 const pn=new T.Mesh(new T.PlaneGeometry(2.7,1.44),window.__kunye);pn.position.set(0,1.85,.045);g.add(pn);b(std('#14459a',.5),2.78,1.52,.06,0,1.85,0);
 [-1.05,1.05].forEach(q=>{b(gal,.07,2.6,.07,q,1.32,-.07);b(gal,.07,.05,.95,q,.04,-.07);b(gal,.045,.75,.045,q,.34,.13,-.55);b(gal,.045,.75,.045,q,.34,-.27,.55);b(one.cim,.42,.14,.28,q,.13,-.38)});b(gal,2.1,.05,.05,0,.75,-.07);blk(x-.55,x+.55,z-1.3,z+1.3)}
/* yumuşak temas gölgeleri + duvar diplerinde kararma */
{const bt=RS.tex(64,64,g=>{const q=g.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'rgba(0,0,0,.72)');q.addColorStop(.5,'rgba(0,0,0,.42)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}),gt=RS.tex(4,64,g=>{const q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'rgba(0,0,0,.7)');q.addColorStop(.35,'rgba(0,0,0,.3)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,4,64)});gt.wrapS=gt.wrapT=T.ClampToEdgeWrapping;
 const sm=t=>new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),pg=new T.PlaneGeometry(1,1).rotateX(-PI/2),im=new T.InstancedMesh(pg,sm(bt),SH.length),m=new T.Matrix4();
 SH.forEach(([x,z,w,d,y],i)=>{m.compose(V(x,y,z),Q0.set(0,0,0,1),V(w,1,d));im.setMatrixAt(i,m)});im.frustumCulled=false;im.renderOrder=1;G.add(im);
 const st=[],se=(f,a,b,v,d,y)=>{const p=P(f,(a+b)/2,y||.013,v+d/2);st.push(new T.Matrix4().compose(p,new T.Quaternion().setFromAxisAngle(UP_,f.ry),V(Math.abs(b-a),1,d)))};
 se(F.W,zA,zk-wk,0,1.7);se(F.W,zk+wk,zB,0,1.7);se(F.E,zA,zB,0,1.7);se(F.B,-Rx,Rx,0,1.7);se(F.N,-Rx,Rx,0,1.7);se(F.K1,kx,-Rx,0,1.1,.052);se(F.K2,kx,-Rx,0,1.1,.052);
 [[-15.12,-1],[-8.88,1],[8.88,-1],[15.12,1]].forEach(([x,n])=>se({ax:'z',at:x,n,ry:n*PI/2},zA+.2,zbw,0,1.3));
 const i2=new T.InstancedMesh(pg,sm(gt),st.length);st.forEach((q,i)=>i2.setMatrixAt(i,q));i2.frustumCulled=false;i2.renderOrder=1;G.add(i2)}
/* --- toplu ağlar --- */
Object.keys(L).forEach(k=>{const[g,m]=k.split('|'),l=L[k],im=new T.InstancedMesh(GE[g],mt[m],l.length),w=new T.Color(1,1,1);l.forEach(([M4,c],i)=>{im.setMatrixAt(i,M4);im.setColorAt(i,c||w)});im.frustumCulled=false;im.userData.noMap=1;G.add(im)});
mv();
/* havada duran tablo: koridor ağzında duvarın bittiği yere taşan çerçeve kaldırıldı */
arts.forEach((a,i)=>{if(a.wx>HX+14&&a.wx<9e3){const g=a.im&&a.im.parent;if(g&&g!==S)g.visible=false;if(a.im)a.im.visible=false;[rings,picks].forEach(l=>l.forEach(o=>{if(o.userData.i===i&&o.userData.k!=='rec'&&o.userData.k!=='door'&&o.userData.k!=='spin'){o.visible=false;o.position.set(1e4,0,1e4)}}));a.x=a.z=a.wx=a.wz=1e4}});
if(window.__recollect)window.__recollect();
}catch(e){console.error('v223 orta salon şantiyesi:',e)}})();

/* ===== v221: sol yan kapı kilitli (restorasyon): kapı hiç açılmaz; önüne pirinç dikmeli bordo halat bariyer + ayaklı pirinç bilgi panosu ===== */
if(performance.now()-__nt>40)await __nefes(0.963);try{{
const dL=doors.find(d=>d.x<-HX*.9&&Math.abs(d.z-H_ZD)<1&&Math.abs(d.nx)>.5);
if(dL){
 dL.locked=true;dL.force=false;
 /* ---- pano metni: buradan değiştirilir ---- */
 const LEVHA={baslik:'RESTORASYON ÇALIŞMASI',satirlar:['Bu bölüm geçici olarak','ziyarete kapalıdır.'],alt:'Anlayışınız için teşekkür ederiz',...(opts.doorSign||{})};
 const G=new T.Group();G.userData.noMap=1;S.add(G);
 const zc=dL.z,xB=dL.x+1.5,xS=dL.x+2.9;               /* bariyer ve pano: kapının (portalın) önünde, salon tarafında */
 const brass=(typeof mBrass!=='undefined')?mBrass:new T.MeshStandardMaterial({color:'#c9a24a',roughness:.3,metalness:.8});
 const velv=new T.MeshStandardMaterial({color:'#6e1220',roughness:.85,metalness:0});
 const dark=new T.MeshStandardMaterial({color:'#1c1511',roughness:.5,metalness:.2});
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const put=(ge,m,x,y,z)=>{const o=new T.Mesh(ge,m);o.position.set(x,y,z);G.add(o);return o};
 /* --- dikmeler: salondaki mevcut pirinç dikmelerin aynısı --- */
 const postG=new T.LatheGeometry([[0,0],[.19,0],[.19,.025],[.16,.035],[.165,.055],[.11,.075],[.075,.1],[.05,.13],[.062,.15],[.046,.17],[.032,.2],[.036,.45],[.052,.47],[.052,.495],[.034,.515],[.03,.8],[.05,.825],[.04,.845],[.058,.87],[.058,.93],[.04,.945],[.025,.96],[.045,.985],[.056,1.015],[.045,1.045],[.016,1.065],[.012,1.085],[.022,1.1],[0,1.12]].map(a=>new T.Vector2(a[0],a[1])),24);
 const HALF=2.6,N=2,zs=[];for(let i=0;i<=N;i++)zs.push(zc-HALF+2*HALF*i/N);
 zs.forEach(z=>put(postG,brass,xB,0,z));
 for(let i=0;i<N;i++){const A=V(xB,.9,zs[i]),B=V(xB,.9,zs[i+1]),d=B.clone().sub(A).normalize(),A2=A.clone().addScaledVector(d,.07),B2=B.clone().addScaledVector(d,-.07),m=A.clone().lerp(B,.5);m.y=.61;
  G.add(new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(A2,m,B2),18,.032,8),velv));
  [A2,B2].forEach(p=>{const c=new T.Mesh(new T.CylinderGeometry(.04,.04,.09,10),brass);c.position.copy(p);c.quaternion.setFromUnitVectors(V(0,1,0),d);G.add(c)})}
 W.push({x1:xB-.2,x2:xB+.2,z1:zc-HALF-.2,z2:zc+HALF+.2});
 /* kapı arkasındaki sol kanat tamamen kapalı: oradaki lambalar duvardan geçip salon zeminini parlatmasın diye kaldırılır */
 S.updateMatrixWorld(true);{const rm=[],wp=new T.Vector3();S.traverse(o=>{if(o.isPointLight||o.isSpotLight){o.getWorldPosition(wp);if(wp.x<dL.x-.3&&wp.y<12)rm.push(o)}});rm.forEach(o=>o.parent&&o.parent.remove(o));if(window.__recollect)window.__recollect()}
 const pw=.86,ph=.6;
 const cv=document.createElement('canvas');cv.width=1024;cv.height=720;const g=cv.getContext('2d');
 const tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;
 const fit=(s,y,px,fam,col,mw,pre)=>{let p=px;g.font=(pre||'')+p+'px '+fam;while(g.measureText(s).width>mw&&p>14){p*=.94;g.font=(pre||'')+p+'px '+fam}g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,512,y)};
 function draw(){const L=LEVHA,gold='#d6b25a';
  g.fillStyle='#1c1511';g.fillRect(0,0,1024,720);
  g.strokeStyle=gold;g.lineWidth=7;g.strokeRect(26,26,972,668);g.lineWidth=2;g.strokeRect(46,46,932,628);
  const dm=(x,y,r)=>{g.fillStyle=gold;g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.fill()};
  [[46,46],[978,46],[46,674],[978,674]].forEach(a=>dm(a[0],a[1],12));
  fit(String(L.baslik||'').toLocaleUpperCase('tr'),170,84,'Georgia,serif',gold,820,'bold ');
  g.fillStyle=gold;g.fillRect(332,250,360,3);dm(512,251,13);
  const sa=L.satirlar||[];sa.forEach((t,i)=>fit(t,340+i*74,56,'Georgia,serif','#eadfc8',840,'italic '));
  if(L.alt)fit(L.alt,600,36,'Georgia,serif','#b79a58',800,'');
  tx.needsUpdate=true}
 draw();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);
 window.__kapiLevhaYaz=(baslik,satirlar,alt)=>{if(baslik!=null)LEVHA.baslik=baslik;if(satirlar!=null)LEVHA.satirlar=satirlar;if(alt!=null)LEVHA.alt=alt;draw()};
 const pm=new T.MeshStandardMaterial({map:tx,roughness:.55,metalness:0,emissive:new T.Color('#ffffff'),emissiveMap:tx,emissiveIntensity:.3});
 const pg=new T.PlaneGeometry(pw,ph),sg=[new T.CylinderGeometry(.24,.27,.035,32),new T.CylinderGeometry(.16,.24,.05,32),new T.CylinderGeometry(.075,.12,.09,24),new T.CylinderGeometry(.022,.026,1.65,14),new T.TorusGeometry(.04,.012,8,16),new T.SphereGeometry(.045,14,10),new T.CylinderGeometry(.034,.026,.07,14),new T.BoxGeometry(.06,.05,.46),new T.BoxGeometry(.035,ph+.06,pw+.06),new T.BoxGeometry(.03,ph+.02,pw+.02)];/* v230: iki pano ortak geometri kullanır */
 const mkSign=sz=>{
 /* --- ayaklı pirinç bilgi panosu (müze tipi, eğimli levha) --- */
 put(sg[0],brass,xS,.018,sz);
 put(sg[1],brass,xS,.06,sz);
 put(sg[2],brass,xS,.13,sz);
 put(sg[3],brass,xS,.985,sz);
 [.3,1.45].forEach(y=>put(sg[4],brass,xS,y,sz).rotation.x=Math.PI/2);
 put(sg[5],brass,xS,.46,sz);
 put(sg[6],brass,xS,1.8,sz);
 put(sg[7],brass,xS-.02,1.84,sz);                 /* levha taşıyıcı kol */
 /* levha: eğik, pirinç çerçeveli, koyu zemin üzerine altın yazı; yüzü salona (+x) bakar */
 const PL=new T.Group();PL.position.set(xS+.02,1.95,sz);PL.rotation.z=.5;G.add(PL);
 const fr=new T.Mesh(sg[8],brass);PL.add(fr);
 const bk=new T.Mesh(sg[9],dark);bk.position.x=.006;PL.add(bk);
 const plate=new T.Mesh(pg,pm);plate.rotation.y=Math.PI/2;plate.position.x=.03;PL.add(plate);
 W.push({x1:xS-.3,x2:xS+.3,z1:sz-.3,z2:sz+.3})};
 [zc-1.45,zc+1.45].forEach(mkSign);
}}}catch(e){console.error('v221 sol kapı kilidi:',e)}

/* ===== v227: koridor kapısı üstündeki ahşap dekorun iki spotu gerçekten ışık verir ===== */
if(performance.now()-__nt>40)await __nefes(0.966);(()=>{try{S.updateMatrixWorld(true);const b=new T.Box3(),c=new T.Vector3();(window.__goz||[]).forEach(e=>{b.setFromObject(e);b.getCenter(c);const l=new T.SpotLight('#ffd9a0',3.4,c.y+5,.62,.85,1.2);l.position.set(c.x,c.y-.03,c.z);l.target.position.set(c.x*2.6,0,c.z+.1);S.add(l,l.target);LS.push([l,3.4])});if(window.__recollect)window.__recollect()}catch(e){console.error('v227 spot:',e)}})();
/* ===== v229: tablolar ve pano duvara tam oturur; lambaları duvara bağlı; abajur iskeleti; görünmeyen kalıntılar silinir ===== */
if(performance.now()-__nt>40)await __nefes(0.969);(()=>{try{S.updateMatrixWorld(true);const pp=paper(),duv=[],rc=new T.Raycaster(),V=(x,y,z)=>new T.Vector3(x,y,z);S.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.visible&&o.material===pp)duv.push(o)});
 const yuz=(x,y,z,nx,nz)=>{rc.set(V(x+nx*2.5,y,z+nz*2.5),V(-nx,0,-nz));const h=rc.intersectObjects(duv,false).find(h=>h.distance>1);return h&&h.distance<4?h.point:null};
 const kol=new T.CylinderGeometry(.012,.012,.36,8).rotateX(Math.PI/2),pul=new T.CylinderGeometry(.045,.05,.025,16).rotateX(Math.PI/2);
 arts.forEach((a,i)=>{if(Math.abs(a.wx)>60)return;const g=a.im.parent,h=yuz(a.wx,a.y+2.9,a.wz,a.nx,a.nz);if(!h)return;a.wx=h.x;a.wz=h.z;if(Math.abs(a.nx)>.5){a.wz=g.position.z;g.position.x=h.x}else{a.wx=g.position.x;g.position.z=h.z}
  const by=2.28/2+.52;[-1,1].forEach(s=>{const k=new T.Mesh(kol,mCerA);k.position.set(s*.63,by,.17);g.add(k);const p=new T.Mesh(pul,mCerA);p.position.set(s*.63,by,.012);g.add(p)});g.updateMatrixWorld(true);
  picks.forEach(o=>{if(o.userData.k==='art'&&o.userData.i===i&&o.parent===S){o.position.x=a.wx+a.nx*2.6;o.position.z=a.wz+a.nz*2.6}})});
 const pano=S.children.filter(o=>o.isMesh&&o.geometry.parameters&&(Math.abs(o.geometry.parameters.width-7.11)<.01||Math.abs(o.geometry.parameters.width-6.84)<.01)),k=pano.find(o=>o.geometry.parameters.depth);if(k){const h=yuz(0,7.5,k.position.z,0,1);if(h){const d=h.z+k.geometry.parameters.depth/2-k.position.z;pano.forEach(o=>o.position.z+=d)}}
 {const br=mBrass,r=(x,y,z,l,rx,rz)=>{const m=new T.Mesh(new T.CylinderGeometry(.006,.006,l,8),br);m.position.set(x,y,z);m.rotation.set(rx,0,rz);S.add(m)};r(5.1,1.53,5.96,.42,0,0);[0,1,2].forEach(i=>{const a=i*2.094,m=new T.Mesh(new T.CylinderGeometry(.004,.004,.17,6),br);m.position.set(5.1+Math.cos(a)*.085,1.685,5.96+Math.sin(a)*.085);m.rotation.set(0,-a,Math.PI/2,'YXZ');S.add(m)})}
 /* kalıntılar: tavanın 11 m üstünde unutulmuş kiriş süsleri, gizlenmiş eski tablolar ve oyulan eski duvar blokları */
 const M=new T.Matrix4(),yuksek=o=>{if(o.isInstancedMesh){for(const i of [0,o.count>>1,o.count-1]){o.getMatrixAt(Math.max(0,i),M);if(M.elements[13]+o.position.y<34)return false}return o.count>0}return false};
 S.children.slice().forEach(o=>{if(yuksek(o)||(o.isMesh&&!o.visible&&o.material===pp)){S.remove(o);o.geometry.dispose()}});arts.forEach(a=>{if(Math.abs(a.wx)>9e3&&a.im.parent&&a.im.parent.parent===S)S.remove(a.im.parent)});[...rings,...picks].forEach(o=>{if(o.position.y<-50&&o.parent===S)S.remove(o)});
}catch(e){console.error('v229:',e)}})();
/* ===== v228: ana salon ışığı: 26 küçük/büyük lamba yerine bütün salonu kaplayan 7 sabit ışık ===== */
if(performance.now()-__nt>40)await __nefes(0.971);(()=>{try{S.updateMatrixWorld(true);const v=new T.Vector3(),sil=[];S.traverse(l=>{if(!l.isPointLight||l.userData.isVinylSystemLight)return;l.getWorldPosition(v);if(Math.abs(v.x)<52&&v.z<6&&v.y>2&&((v.z<-.5&&v.z>-58)||l.distance>=40))sil.push(l);else if(v.x>52&&((v.x<60&&v.y>8&&v.y<10&&Math.abs(v.z+25)<2)||(l.userData.os&&Math.abs(v.z+38)<3)))l.userData.sabit=2});
sil.forEach(l=>{l.parent.remove(l);const i=LS.findIndex(q=>q[0]===l);if(i>=0)LS.splice(i,1)});
(turntableState.libraryFillLights||[]).forEach(l=>{l.intensity*=.6;if(l.userData._origIntensity)l.userData._origIntensity*=.6});
LS.forEach(q=>{const l=q[0];if(!l.parent||l.isSpotLight&&l.position.y>3.5)return;l.getWorldPosition(v);if(Math.abs(v.x)<52&&v.z<27){q[1]*=v.z>.3&&v.z<10?.56:.8;if(q.b)q.b=q[1]}});
[[-26,17,-13,.31],[26,17,-13,.31],[-26,17,-38,.31],[26,17,-38,.31],[0,6.5,-27,.25],[-37,6.5,-26,.25],[37,6.5,-26,.25]].forEach(([x,y,z,i])=>{const l=new T.PointLight('#ffedd2',i,95,1.15);l.position.set(x,y,z);l.userData.sabit=1;S.add(l);LS.push([l,i])});
if(window.__recollect)window.__recollect()}catch(e){console.error('v228 ışık:',e)}})();
/* ===== v228: kemer içi tavanlar: mevcut çıtalar, rozetler ve avizeler aynen; aralarına kabartma kaset dizisi ===== */
if(performance.now()-__nt>40)await __nefes(0.974);(()=>{try{const G=new T.Group();G.userData.noMap=1;S.add(G);const lt=new T.MeshStandardMaterial({color:'#e3dac6',roughness:.75}),dk=new T.MeshStandardMaterial({color:'#b7a88c',roughness:.85}),BX=new T.BoxGeometry(1,1,1),SP=new T.SphereGeometry(1,12,8),TO=new T.TorusGeometry(1,.16,8,28).rotateX(Math.PI/2),IN={},D=new T.Object3D(),Y=13;
const put=(k,g,m,x,y,z,sx,sy,sz,ry)=>{const o=IN[k]||(IN[k]={g,m,l:[]});D.position.set(x,y,z);D.rotation.set(0,ry||0,0);D.scale.set(sx,sy,sz);D.updateMatrix();o.l.push(D.matrix.clone())};
const AX=47.74,ZB=-53.68,run=(yan,c,a,b,av)=>{const n=Math.round((b-a)/2.3),L=(b-a)/n,p=(u,w)=>yan?[c+w,u]:[u,c+w];
 for(let i=0;i<n;i++){const u=a+(i+.5)*L;[[-2.46,1.02],[-.9,1.36],[.9,1.36],[2.46,1.02]].forEach(([w,g])=>{if(Math.abs(w)<1&&av.some(q=>Math.abs(q-u)<1.75))return;const[x,z]=p(u,w),l=L-.34,S2=(a1,b1)=>yan?[b1,a1]:[a1,b1];
  const[fx,fz]=S2(l,g);put('z',BX,dk,x,Y-.008,z,fx,.016,fz);
  const cer=(l1,g1,t,h,m,k)=>{[-1,1].forEach(q=>{let[ax,az]=S2(l1,t),[ox,oz]=S2(0,q*(g1/2-t/2));put(k,BX,m,x+ox,Y-h/2,z+oz,ax,h,az);[ax,az]=S2(t,g1-2*t);[ox,oz]=S2(q*(l1/2-t/2),0);put(k,BX,m,x+ox,Y-h/2,z+oz,ax,h,az)})};
  cer(l+.1,g+.1,.09,.075,lt,'c1');cer(l-.02,g-.02,.035,.1,mCerA,'c2');cer(l-.3,g-.3,.045,.05,lt,'c3');
  put('t1',TO,lt,x,Y-.035,z,.24,.3,.24);put('t2',TO,mCerA,x,Y-.04,z,.15,.22,.15);put('b',SP,lt,x,Y-.03,z,.085,.06,.085);
  [-1,1].forEach(q=>{const[ox,oz]=S2(q*(l*.31),0);put('k',BX,lt,x+ox,Y-.03,z+oz,.17,.05,.17,Math.PI/4);put('b2',SP,mCerA,x+ox,Y-.06,z+oz,.034,.024,.034)})});
  if(i){const[x,z]=p(a+i*L,0);if(!av.some(q=>Math.abs(q-(a+i*L))<1.2))put('r',BX,lt,x,Y-.045,z,yan?6.1:.1,.09,yan?.1:6.1)}}};
[-1,1].forEach(q=>run(1,q*AX,-50.1,-.75,[-43.9,-25.16,-6.4]));run(0,ZB,-50.7,50.7,[0,-13.9,13.9,-23.7,23.7,-36.4,36.4]);
Object.values(IN).forEach(o=>{const i=new T.InstancedMesh(o.g,o.m,o.l.length);o.l.forEach((m,k)=>i.setMatrixAt(k,m));i.frustumCulled=false;G.add(i)})}catch(e){console.error('v228 tavan:',e)}})();
/* ===== v228: Türkçe harfler: yazı tipinin ı İ ş ğ bölümü yüklenince bütün yazılar yeniden çizilir; metin kutuları yürüme tuşlarını tetiklemez ===== */
if(performance.now()-__nt>40)await __nefes(0.976);(()=>{const h='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZabcçdefgğhıijklmnoöprsştuüvyzâîû',f=document.fonts;if(!f||!f.load)return;
const ciz=()=>{try{drawBoard();drawName();setPortalSign(D.ps[0],D.ps[1]);if(window.__lhxRefresh)window.__lhxRefresh();if(window.__metinCiz)window.__metinCiz()}catch(e){}};
Promise.all(['500 40px "Cormorant Garamond"','600 40px "Cormorant Garamond"','italic 500 40px "Cormorant Garamond"','400 20px Jost'].map(q=>f.load(q,h).catch(()=>0))).then(()=>{ciz();setTimeout(ciz,700);setTimeout(ciz,3000)});
/* yazı tipi bağlantısı sonradan devreye girerse */const l=[...document.querySelectorAll('link[rel=stylesheet],link[media]')].find(q=>/fonts\.googleapis/.test(q.href));if(l)l.addEventListener('load',()=>setTimeout(()=>Promise.all(['500 40px "Cormorant Garamond"','italic 500 40px "Cormorant Garamond"'].map(q=>f.load(q,h).catch(()=>0))).then(ciz),50))})();
/* ===== v225: tablo önü koruyucular, revak bankları ===== */
if(performance.now()-__nt>40)await __nefes(0.979);(()=>{try{
const G=new T.Group();G.userData.noMap=1;S.add(G);const br=new T.MeshStandardMaterial({color:'#c79f45',roughness:.34,metalness:.62,emissive:'#3a2808',emissiveIntensity:.35}),
 kT=(()=>{const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');g.fillStyle='#6e1220';g.fillRect(0,0,64,64);for(let i=-64;i<64;i+=16){g.strokeStyle='rgba(0,0,0,.38)';g.lineWidth=5;g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.stroke();g.strokeStyle='rgba(214,150,90,.5)';g.lineWidth=2;g.beginPath();g.moveTo(i+7,0);g.lineTo(i+71,64);g.stroke()}const t=new T.CanvasTexture(c);csFix(t);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(26,2);return t})(),km=new T.MeshStandardMaterial({map:kT,roughness:.8});
 const dik=[],cap=[],pus=[],V=(x,y,z)=>new T.Vector3(x,y,z),gol=[];
 /* bükümlü kadife halat: pirinç kancadan kancaya sarkar, ucunda püskül */
 const hal=new Map(),halG=w=>{const k=w.toFixed(2);if(!hal.has(k)){const P=[];for(let i=0;i<=14;i++){const t=i/14;P.push(V(-w/2+.07+(w-.14)*t,.9-.2*Math.sin(Math.PI*t),0))}hal.set(k,{g:new T.TubeGeometry(new T.CatmullRomCurve3(P),40,.026,8,false),l:[]})}return hal.get(k)};
 const kor=(cx,cz,nx,nz,w,d,n)=>{const ux=nz,uz=-nx,bx=cx+nx*d,bz=cz+nz*d,ry=Math.atan2(nx,nz),s=w/n;for(let i=0;i<=n;i++){const u=-w/2+s*i;dik.push([bx+ux*u,bz+uz*u]);gol.push([bx+ux*u,bz+uz*u]);[-1,1].forEach(q=>{if((i===0&&q<0)||(i===n&&q>0))return;cap.push(new T.Matrix4().compose(V(bx+ux*(u+q*.075),.9,bz+uz*(u+q*.075)),new T.Quaternion().setFromEuler(new T.Euler(0,ry,Math.PI/2,'YXZ')),V(1,1,1)))})}
  for(let i=0;i<n;i++)halG(s).l.push(new T.Matrix4().compose(V(bx+ux*(-w/2+s*(i+.5)),0,bz+uz*(-w/2+s*(i+.5))),new T.Quaternion().setFromAxisAngle(V(0,1,0),ry),V(1,1,1)));
  /* v226: iki yan da duvara kadar kapalı, köşeden içeri girilemez */[-1,1].forEach(q=>{const ex=cx+ux*q*w/2,ez=cz+uz*q*w/2,L_=d-.03;halG(L_).l.push(new T.Matrix4().compose(V(ex+nx*(.03+L_/2),0,ez+nz*(.03+L_/2)),new T.Quaternion().setFromAxisAngle(V(0,1,0),ry+Math.PI/2),V(1,1,1)));[.06,d-.075].forEach(t=>cap.push(new T.Matrix4().compose(V(ex+nx*t,.9,ez+nz*t),new T.Quaternion().setFromEuler(new T.Euler(0,ry+Math.PI/2,Math.PI/2,'YXZ')),V(1,1,1))));pus.push(new T.Matrix4().compose(V(ex+nx*.036,.9,ez+nz*.036)/* v245: lambri yüzüyle aynı düzlemdeydi */,new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,ry,0,'YXZ')),V(1,1,1)))});
  const X=[bx-ux*w/2,bx+ux*w/2,cx-ux*w/2,cx+ux*w/2],Z=[bz-uz*w/2,bz+uz*w/2,cz-uz*w/2,cz+uz*w/2];W.push({x1:Math.min(...X)-.12,x2:Math.max(...X)+.12,z1:Math.min(...Z)-.12,z2:Math.max(...Z)+.12})};
 arts.forEach(a=>{if(Math.abs(a.wx)>60||!a.im.parent.visible)return;kor(a.wx,a.wz,a.nx,a.nz,5.1,1.35,2)});
 kor(0,H_ZB-7,0,1,7.8,1.5,3);/* hoş geldin panosu */
 const im=(g,m,l)=>{const q=new T.InstancedMesh(g,m,l.length);l.forEach((a,i)=>q.setMatrixAt(i,a));q.frustumCulled=false;G.add(q)};
 im(post,br,dik.map(p=>new T.Matrix4().setPosition(p[0],0,p[1])));im(new T.CylinderGeometry(.036,.044,.1,14),br,cap);im(new T.CylinderGeometry(.075,.085,.03,20),br,pus);hal.forEach(h=>im(h.g,km,h.l));
 {const t=tx(cv(64,64,g=>{const q=g.createRadialGradient(32,32,3,32,32,32);q.addColorStop(0,'rgba(0,0,0,.6)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,64,64)})),g=new T.PlaneGeometry(.8,.8).rotateX(-Math.PI/2);im(g,new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),gol.map(p=>new T.Matrix4().setPosition(p[0],.014,p[1])))}
 /* pembe sütunların arasına, salondakilerle aynı kapitone banklar: bir dolu bir boş */
 const zk=H_ZB;[-1,1].forEach(s=>{bench(s*13.85,zk,0,2.8);bench(s*36.35,zk,0,2.8);bench(s*(HX-.15),-6.45,Math.PI/2,2.8)});
}catch(e){console.error('v225 koruyucu/bank:',e)}})();
/* ===== v232: v230 görünümü aynen; duran parçalar birleştirilir, görünmeyen çizilmez, her şey yükleme ekranında ekran kartına alınır ===== */
if(performance.now()-__nt>40)await __nefes(0.982);(()=>{
const V3=T.Vector3,bekle=(ms)=>new Promise(r=>setTimeout(r,ms||0));
/* ---------- üst kat: soluk duvar kağıdı + kemer/silme beyazlarının yumuşatılması ---------- */
function ustKat(){
 const mU=new T.MeshStandardMaterial({color:'#f0f0f0',roughness:.92,map:paper().map,envMapIntensity:.1});
 mU.onBeforeCompile=sh=>{const V0='varying vec3 vWp;varying vec3 vWn;\n';
  sh.vertexShader=V0+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normalize(mat3(modelMatrix)*objectNormal);');
  sh.fragmentShader=V0+sh.fragmentShader.replace('#include <map_fragment>',`vec3 an=abs(vWn);vec2 uS=(an.x>.6?vWp.zy:an.y>.6?vWp.xz:vWp.xy)/1.36;
vec3 tk=mapTexelToLinear(texture2D(map,uS,${(MIPB-.5).toFixed(3)})).rgb;float L=dot(tk,vec3(.3,.59,.11));tk=mix(tk,vec3(L)*vec3(1.04,1.,.90),.25);
float uz=clamp(length(vViewPosition)/60.,0.,1.);tk=max(vec3(.02),mix(vec3(.74,.69,.60),tk,1.75+.4*uz))*vec3(.98,.955,.87);
/* %50 soluk: kağıdın rengi ile açık zemin yarı yarıya */diffuseColor.rgb*=mix(vec3(.70,.655,.565),tk,.5)*.95;`)};
 S.updateMatrixWorld(true);const b=new T.Box3(),c=new V3();
 S.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||!o.material.isMeshStandardMaterial||o.material.map||o.geometry.type!=='ExtrudeGeometry'||o.material.color.getHexString()!=='d8cfbb')return;b.setFromObject(o);b.getCenter(c);if(c.y<13.1||c.y>28.9||Math.abs(c.x)>56||c.z<-62||c.z>11.5)return;o.material=mU})}
/* ---------- köşe kümeleme ile sade indeks ---------- */
function temsil(P,N,K,cell,U,nk){const V=P.length/3;let sz=1;while(sz<V*2)sz<<=1;const tab=new Int32Array(sz).fill(-1),rep=new Uint32Array(V),qa=new Int32Array(V*3),qb=new Int32Array(V),msk=sz-1,ic=1/cell;
 for(let v=0;v<V;v++){const a=Math.floor(P[v*3]*ic),b=Math.floor(P[v*3+1]*ic),c=Math.floor(P[v*3+2]*ic);
  let d=(Math.round(N[v*3]*nk)+2)|((Math.round(N[v*3+1]*nk)+2)<<3)|((Math.round(N[v*3+2]*nk)+2)<<6);if(K)d=(d|(K[v]<<9))|0;if(U)d^=(Math.imul(Math.round(U[v*2]*(nk>1?4:1)),73856093)^Math.imul(Math.round(U[v*2+1]*(nk>1?4:1)),19349663))<<9;
  qa[v*3]=a;qa[v*3+1]=b;qa[v*3+2]=c;qb[v]=d;let h=(Math.imul(a,73856093)^Math.imul(b,19349663)^Math.imul(c,83492791)^Math.imul(d,2654435761|0));h=(h^(h>>>15))&msk;
  for(;;){const t=tab[h];if(t<0){tab[h]=v;rep[v]=v;break}if(qa[t*3]===a&&qa[t*3+1]===b&&qa[t*3+2]===c&&qb[t]===d){rep[v]=t;break}h=(h+1)&msk}}return rep}
const indir=(rep,I)=>{const n=I.length,out=new Uint32Array(n);let o=0;for(let i=0;i<n;i+=3){const a=rep[I[i]],b=rep[I[i+1]],c=rep[I[i+2]];if(a!==b&&b!==c&&a!==c){out[o++]=a;out[o++]=b;out[o++]=c}}return out.slice(0,o)};
const ix=(a,V)=>new T.BufferAttribute(V<65536?Uint16Array.from(a):a,1);
const lodGeo=(g,idx,V)=>{const h=new T.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(ix(idx,V));h.boundingSphere=g.boundingSphere;h.boundingBox=g.boundingBox;return h};
/* ---------- bölümler ve kapı boşlukları ---------- */
const bolum=c=>c.x>59.5?'r':c.x<-59.5?'l':(c.z>10.4&&Math.abs(c.x)<3.2&&c.y<9)?'k':(c.z>.6&&c.z<=10.4&&Math.abs(c.x)<9.7&&c.y<9)?'o':'h';
const BX=(a,b,c,d,e,f)=>new T.Box3(new V3(a,b,c),new V3(d,e,f));
const KAPI={e:BX(50.8,0,-29.2,60.2,9,-21.2),w:BX(-60.2,0,-29.2,-50.8,9,-21.2),a:BX(-3.6,0,-.9,3.6,7.6,.9),d:BX(-2.6,0,9.3,2.6,6.2,11.8)};
const CH=[],KAT=[];/* parçalar; katman ile elenen birleşmemişler */
const LD=[[20,.012,1.6],[42,.026,1.6],[75,.05,.9]];
const _a=new V3(),_b=new V3();
const bolumK=b=>{/* v239: salon ile plak odasının ortak duvarı (z≈0) iki odaya da aittir; kemer ekrandan çıkınca salonla birlikte gizlenmesin */if(b.min.z<.75&&b.max.z>-.75&&b.max.x>-10&&b.min.x<10&&b.min.y<9)return'g';const z=bolum(b.getCenter(_a)),s=.7;for(let i=0;i<8;i++){_b.set(i&1?Math.max(b.min.x,b.max.x-s):Math.min(b.max.x,b.min.x+s),i&2?Math.max(b.min.y,b.max.y-s):Math.min(b.max.y,b.min.y+s),i&4?Math.max(b.min.z,b.max.z-s):Math.min(b.max.z,b.min.z+s));if(bolum(_b)!==z)return'g'}if(b.max.x>60.2&&b.min.x<58.8||b.min.x<-60.2&&b.max.x>-58.8)return'g';if(b.min.y<9&&b.min.x<9.6&&b.max.x>-9.6&&b.max.z>1.3&&b.min.z<-.1)return'g';if(b.min.y<9&&b.max.z>11.2&&b.min.z<9.6&&b.min.x<3&&b.max.x>-3)return'g';if(z==='h'&&b.min.y<9&&b.max.z>1.3&&b.min.x<9.6&&b.max.x>-9.6)return'g';return z};
const uberMi=m=>m.type==='MeshStandardMaterial'&&!m.map&&!m.bumpMap&&!m.normalMap&&!m.roughnessMap&&!m.metalnessMap&&!m.emissiveMap&&!m.alphaMap&&!m.aoMap&&!m.lightMap&&!m.flatShading&&!m.polygonOffset&&m.depthWrite&&m.depthTest&&!m.alphaTest&&!m.wireframe&&m.onBeforeCompile===T.Material.prototype.onBeforeCompile;
const uygun=(o,xm)=>{const g=o.geometry,m=o.material;if(!g||!g.attributes.position||g.attributes.position.isInterleavedBufferAttribute||!g.attributes.position.count||Array.isArray(m)||m.transparent||!m.visible||xm.has(m)||o.renderOrder||o.userData.k||o.onBeforeRender!==T.Object3D.prototype.onBeforeRender||g.morphAttributes.position||g.drawRange.count!==Infinity)return false;
 if(m.aoMap||m.lightMap||!g.attributes.normal||!(m.isMeshStandardMaterial||m.isMeshBasicMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial))return false;return!((m.map||m.bumpMap||m.normalMap||m.roughnessMap||m.emissiveMap)&&!g.attributes.uv)};
const ucg=g=>(g.index?g.index.count:g.attributes.position.count)/3;
const xm=new Set();
function birlestir(){
 S.updateMatrixWorld(true);const X=new Set(),b=new T.Box3(),yas=o=>o&&o.traverse&&o.traverse(q=>X.add(q)),GR=new Set();
 doors.forEach(d=>d.L.forEach(l=>{yas(l);GR.add(l)}));(window.__chands||[]).forEach(q=>{yas(q.g);GR.add(q.g)});picks.forEach(yas);rings.forEach(yas);arts.forEach(a=>yas(a.im));yas(spinM);
 const HR=new Set();(window.__hareketli||[]).forEach(g=>g.traverse(q=>HR.add(q)));
 /* v250: plak odasında hareket eden ya da parlaklığı değişenler ayrı tutulur; geri kalan her şey oda içindeyken de birleşik çizilir */
 const oynar=new Set([turntableState.lampShadeMat,turntableState.lampBulbMat]);VINYL_SLOTS.forEach(v=>{[v.ledMat,v.washMat].forEach(m=>m&&oynar.add(m));[v.sleeveGroup,v.discGroup].forEach(g=>g&&g.traverse(q=>HR.add(q)))});
 ['platterGroup','tonearmPivot','armLiftPivot','lidPivot','lifterBarMesh'].forEach(k=>{const g=turntableState[k];g&&g.traverse(q=>HR.add(q))});S.traverse(q=>{if(q.isMesh&&oynar.has(q.material))HR.add(q)});
 const tsR=new Set();Object.values(turntableState).forEach(v=>{if(v&&v.isObject3D&&!v.isLight)tsR.add(v)});
 try{[aplikMats.b,aplikMats.w].forEach(m=>m&&xm.add(m))}catch(e){}
 const kok=o=>{while(o.parent&&o.parent!==S)o=o.parent;return o},rk=new Map();
 const odaOk=r=>{if(rk.has(r))return rk.get(r);let k=!!('bk' in r.userData||r.userData.portal||(r.isGroup&&Math.abs(r.position.x+5.65)<.01&&Math.abs(r.position.z-5)<.01));if(k)r.traverse(q=>{if(tsR.has(q))k=false});rk.set(r,k);return k};
 const gor=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
 const NR=new Map(),IN=[],COK=[];
 const ekle=(it,z)=>{const m=it.m,u=uberMi(m),key=(u?'U'+m.side+(m.toneMapped?1:0)+(m.envMap?'e':''):m.uuid+(m.vertexColors?'c':''))+'|'+z;let l=NR.get(key);if(!l)NR.set(key,l={u,m,z,o:[]});l.o.push(it)};
 S.traverse(o=>{if(!o.isMesh||X.has(o)||!gor(o)||o.isSkinnedMesh)return;const g=o.geometry,m=o.material;if(!g||!g.attributes.position)return;if(!g.boundingBox)g.computeBoundingBox();if(g.boundingBox.isEmpty())return;
  const ok=uygun(o,xm);
  if(HR.has(o)){/* odadayken kendisi çizilir ve hareket eder; uzaktan bakınca duran kopyası görünür */if(ok&&!o.isInstancedMesh){ekle({g,m,W:o.matrixWorld.clone()},'H');KAT.push([o,'hy'])}else KAT.push([o,'o']);return}
  if(o.isInstancedMesh){if(!o.count)return;const M=new T.Matrix4();o.getMatrixAt(0,M);b.copy(g.boundingBox).applyMatrix4(M).applyMatrix4(o.matrixWorld);const z=bolumK(b);if(z==='o'&&!odaOk(kok(o))){KAT.push([o,z]);return}
   if(!ok){if(!Array.isArray(m)&&!m.transparent&&!o.renderOrder)IN.push(o);return}
   if(ucg(g)*o.count<9000&&(uberMi(m)||!o.instanceColor)){for(let i=0;i<o.count;i++){const W=new T.Matrix4();o.getMatrixAt(i,M);W.multiplyMatrices(o.matrixWorld,M);b.copy(g.boundingBox).applyMatrix4(W);let c=null;if(o.instanceColor){c=new T.Color();o.getColorAt(i,c)}ekle({g,m,W,c},bolumK(b))}gizle(o)}else IN.push(o);return}
  b.copy(g.boundingBox).applyMatrix4(o.matrixWorld);const z=bolumK(b);
  if(!ok||(z==='o'&&!odaOk(kok(o)))){if(ucg(g)>3000&&!Array.isArray(m)&&g.attributes.normal&&!g.morphAttributes.position&&(ok||m.transparent&&z==='r'))COK.push(o);if(z==='o'&&ok){ekle({g,m,W:o.matrixWorld.clone()},'O');KAT.push([o,'oy'])}else if(z==='r'||z==='l'||z==='o'||z==='k')KAT.push([o,z]);return}
  ekle({g,m,W:o.matrixWorld.clone()},z);gizle(o)});
 S.traverse(o=>{if(o.isSprite&&!X.has(o)){o.getWorldPosition(_a);const z=bolum(_a);if(z!=='h')KAT.push([o,z])}});
 return{NR:[...NR.values()],IN,COK,GR:[...GR]}}
function gizle(o){o.layers.mask=0;o.matrixAutoUpdate=false;o.userData._bir=1}
const uberM={};
function uber(side,tm,ev){const k=side+'|'+tm+(ev?'e':'');if(uberM[k])return uberM[k];const m=new T.MeshStandardMaterial({side,envMapIntensity:ev?ev.envMapIntensity:.1,envMap:ev?ev.envMap:null});m.toneMapped=tm;GY.gor.add(m);
 m.onBeforeCompile=sh=>{sh.vertexShader='attribute vec4 aC;attribute vec4 aR;attribute vec4 aE;varying vec3 uC;varying vec2 uR;varying vec3 uE;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nuC=aC.rgb*aC.rgb;uR=aR.xy;uE=aE.rgb*aE.rgb*8.;');
  sh.fragmentShader='varying vec3 uC;varying vec2 uR;varying vec3 uE;\n'+sh.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=uC;').replace('#include <roughnessmap_fragment>','float roughnessFactor=uR.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=uR.y;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance=uE;')};
 return uberM[k]=m}
const NM=new T.Matrix3();
function paket(l){/* parçaları tek tampona dök */
 let V=0,I=0;l.o.forEach(({g})=>{V+=g.attributes.position.count;I+=g.index?g.index.count:g.attributes.position.count});
 const P=new Float32Array(V*3),Nf=new Float32Array(V*3),N=new Int16Array(V*4),ind=new Uint32Array(I),needUv=!l.u&&!!(l.m.map||l.m.bumpMap||l.m.normalMap||l.m.roughnessMap||l.m.emissiveMap),U=needUv?new Float32Array(V*2):null,vc=!l.u&&l.m.vertexColors?new Float32Array(V*3):null;
 const aC=l.u?new Uint8Array(V*4):null,aR=l.u?new Uint8Array(V*4):null,aE=l.u?new Uint8Array(V*4):null,K=l.u?new Uint32Array(V):null;let v0=0,i0=0;const s8=x=>Math.max(0,Math.min(255,Math.round(Math.sqrt(Math.max(0,x))*255)));
 l.o.forEach(({g,m,W,c:ic})=>{const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,e=W.elements,neg=W.determinant()<0,cn=p.count,gc=m.vertexColors&&g.attributes.color;NM.getNormalMatrix(W);const q=NM.elements;
  const r=m.color.r*(ic?ic.r:1),gg=m.color.g*(ic?ic.g:1),bb=m.color.b*(ic?ic.b:1),ro=l.u?Math.round(Math.min(1,m.roughness)*255):0,me=l.u?Math.round(Math.min(1,m.metalness)*255):0,ei=l.u?m.emissiveIntensity/8:0,e0=l.u?s8(m.emissive.r*ei):0,e1=l.u?s8(m.emissive.g*ei):0,e2=l.u?s8(m.emissive.b*ei):0,c0=s8(r),c1=s8(gg),c2=s8(bb);
  for(let i=0;i<cn;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),j=v0+i;P[j*3]=e[0]*x+e[4]*y+e[8]*z+e[12];P[j*3+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[j*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
   const a=n.getX(i),b=n.getY(i),c=n.getZ(i);let nx=q[0]*a+q[3]*b+q[6]*c,ny=q[1]*a+q[4]*b+q[7]*c,nz=q[2]*a+q[5]*b+q[8]*c;const L=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);nx*=L;ny*=L;nz*=L;Nf[j*3]=nx;Nf[j*3+1]=ny;Nf[j*3+2]=nz;N[j*4]=nx*32767;N[j*4+1]=ny*32767;N[j*4+2]=nz*32767;
   if(U){U[j*2]=u.getX(i);U[j*2+1]=u.getY(i)}if(vc){vc[j*3]=gc?gc.getX(i):1;vc[j*3+1]=gc?gc.getY(i):1;vc[j*3+2]=gc?gc.getZ(i):1}
   if(aC){const k=j*4;if(gc){aC[k]=s8(r*gc.getX(i));aC[k+1]=s8(gg*gc.getY(i));aC[k+2]=s8(bb*gc.getZ(i))}else{aC[k]=c0;aC[k+1]=c1;aC[k+2]=c2}aR[k]=ro;aR[k+1]=me;aE[k]=e0;aE[k+1]=e1;aE[k+2]=e2;K[j]=((aC[k]>>2)<<12)|((aC[k+1]>>2)<<6)|(aC[k+2]>>2)}}
  const ii=g.index,nn=ii?ii.count:cn;for(let i=0;i<nn;i+=3){const a=ii?ii.getX(i):i,b=ii?ii.getX(i+1):i+1,c=ii?ii.getX(i+2):i+2;ind[i0++]=v0+a;ind[i0++]=v0+(neg?c:b);ind[i0++]=v0+(neg?b:c)}v0+=cn});
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,4,true));if(U)G.setAttribute('uv',new T.BufferAttribute(U,2));if(vc)G.setAttribute('color',new T.BufferAttribute(vc,3));
 if(aC){G.setAttribute('aC',new T.BufferAttribute(aC,4,true));G.setAttribute('aR',new T.BufferAttribute(aR,4,true));G.setAttribute('aE',new T.BufferAttribute(aE,4,true))}
 return{G,P,Nf,K,U,V,ind,mat:l.u?uber(l.m.side,l.m.toneMapped,l.m.envMap?l.m:null):l.m}}
function yap(l){const q=paket(l),{G,P,Nf,K,U,V,ind,mat}=q,I=ind.length,H=l.u?26:34,HC=new Map();
 /* üçgenleri hücrelere dağıt (küçükse tek parça) */
 if(I<(l.u?7500:45000))HC.set(0,ind);else{const say=new Map(),id=new Int32Array(I/3);for(let t=0;t<I;t+=3){const a=ind[t]*3,b=ind[t+1]*3,c=ind[t+2]*3,k=(Math.floor((P[a]+P[b]+P[c])/3/H)+40)*10000+(Math.floor(((P[a+1]+P[b+1]+P[c+1])/3-.5)/13)+20)*100+Math.floor((P[a+2]+P[b+2]+P[c+2])/3/H)+40;id[t/3]=k;say.set(k,(say.get(k)||0)+3)}
  const yer=new Map();say.forEach((n,k)=>{HC.set(k,new Uint32Array(n));yer.set(k,0)});for(let t=0;t<I;t+=3){const k=id[t/3],d=HC.get(k),y=yer.get(k);d[y]=ind[t];d[y+1]=ind[t+1];d[y+2]=ind[t+2];yer.set(k,y+3)}}
 const lv=I>2400?LD.map(([d,cs,nk])=>temsil(P,Nf,K,cs,U,nk)):[];
 HC.forEach(id=>{const bx=new T.Box3();for(let i=0;i<id.length;i++){const j=id[i]*3;bx.min.x=Math.min(bx.min.x,P[j]);bx.max.x=Math.max(bx.max.x,P[j]);bx.min.y=Math.min(bx.min.y,P[j+1]);bx.max.y=Math.max(bx.max.y,P[j+1]);bx.min.z=Math.min(bx.min.z,P[j+2]);bx.max.z=Math.max(bx.max.z,P[j+2])}
  const g0=new T.BufferGeometry();for(const k in G.attributes)g0.setAttribute(k,G.attributes[k]);g0.boundingBox=bx;g0.boundingSphere=bx.getBoundingSphere(new T.Sphere());g0.setIndex(ix(id,V));
  const lod=[g0];if(id.length>900)lv.forEach(rp=>{const pr=lod[lod.length-1],x=indir(rp,id);lod.push(x.length<pr.index.count*.85?lodGeo(g0,x,V):pr)});
  const M=new T.Mesh(g0,mat);M.frustumCulled=false;M.matrixAutoUpdate=false;M.userData.noMap=1;M.userData._par=1;S.add(M);CH.push({m:M,b:bx,z:l.z==='g'?bolumK(bx):l.z,lod,k:0})})}
function grupla(G0){/* kapı kanadı, avize: kendi içinde tek parça; grup hareket etmeye devam eder */
 G0.updateMatrixWorld(true);const ters=G0.matrixWorld.clone().invert(),NR=new Map();G0.traverse(o=>{if(!o.isMesh||o===G0||o.isInstancedMesh||!uygun(o,xm)||!o.visible)return;for(let q=o.parent;q!==G0;q=q.parent)if(!q.visible)return;const m=o.material,u=uberMi(m),k=u?'U'+m.side+m.toneMapped+(m.envMap?'e':''):m.uuid;let l=NR.get(k);if(!l)NR.set(k,l={u,m,o:[],s:[]});l.o.push({g:o.geometry,m,W:new T.Matrix4().multiplyMatrices(ters,o.matrixWorld)});l.s.push(o)});
 NR.forEach(l=>{if(l.o.length<2&&ucg(l.o[0].g)<3000)return;const q=paket(l),id=q.ind.length>9000?indir(temsil(q.P,q.Nf,q.K,.0035,q.U,1.6),q.ind):q.ind;q.G.setIndex(ix(id,q.V));q.G.computeBoundingBox();q.G.computeBoundingSphere();const M=new T.Mesh(q.G,q.mat);M.userData.noMap=1;M.matrixAutoUpdate=false;l.s.forEach(gizle);G0.add(M)})}
function bolIn(o){/* çoğaltılmış parçaları hücrelere böl */
 const g=o.geometry,M=new T.Matrix4(),W=new T.Matrix4(),c=new V3(),b=new T.Box3(),s=new V3(),H=new Map(),V=g.attributes.position.count,I=g.index?g.index.count:V;let ms=0;const bol=I/3*o.count>12000;
 for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);W.multiplyMatrices(o.matrixWorld,M);b.copy(g.boundingBox).applyMatrix4(W);const z=bolumK(b);b.getCenter(c);const k=z+(bol?'|'+Math.floor(c.x/26)+','+Math.floor((c.y-.5)/13)+','+Math.floor(c.z/26):'');let h=H.get(k);if(!h)H.set(k,h={z,l:[],b:new T.Box3(),d:0});h.l.push(i);h.b.union(b);b.getSize(s);h.d=Math.max(h.d,s.x,s.y,s.z);W.decompose(new V3(),new T.Quaternion(),s);ms=Math.max(ms,Math.abs(s.x),Math.abs(s.y),Math.abs(s.z))}
 const lod=[g];if(I*o.count>1500&&I>36&&g.attributes.normal){const Pf=g.attributes.position.array,Nf=g.attributes.normal.array,U=o.material.map&&g.attributes.uv?g.attributes.uv.array:null,id=g.index?g.index.array:Uint32Array.from({length:V},(_,i)=>i);LD.forEach(([d,cs,nk])=>{const pr=lod[lod.length-1],x=indir(temsil(Pf,Nf,null,cs/ms,U,nk),id);const n0=pr.index?pr.index.count:V;lod.push(x.length>=24&&x.length<n0*.85?lodGeo(g,x,V):pr)})}
 H.forEach(h=>{const q=new T.InstancedMesh(g,o.material,h.l.length);h.l.forEach((i,j)=>{o.getMatrixAt(i,M);q.setMatrixAt(j,M)});if(o.instanceColor){const a=new Float32Array(h.l.length*3),r=o.instanceColor.array;h.l.forEach((i,j)=>{a[j*3]=r[i*3];a[j*3+1]=r[i*3+1];a[j*3+2]=r[i*3+2]});q.instanceColor=new T.InstancedBufferAttribute(a,3)}
  q.matrix.copy(o.matrixWorld);q.matrixAutoUpdate=false;q.frustumCulled=false;q.userData.noMap=1;q.userData._par=1;S.add(q);CH.push({m:q,b:h.b,z:h.z,lod,k:0,d:h.d})});gizle(o)}
/* ---------- her karede: ne görünüyor? ---------- */
const fr=new T.Frustum(),pm=new T.Matrix4();let LK=matchMedia('(pointer:coarse)').matches?.6:.82,HEP=false,ZOR=-1,KS_=-1,IZN=false;const G_={h:1,o:1,k:1,r:1,l:1,g:1,O:0,oy:0,H:0,hy:0};
/* v242: başka bir odaya yalnız kapı/kemer açıklığından bakılır; o odanın açıklığın ekrandaki çerçevesine hiç girmeyen parçaları çizilmez (hepsi ekran kartında hazır durur) */
const FZ={h:new T.Frustum(),o:new T.Frustum(),k:new T.Frustum(),r:new T.Frustum(),l:new T.Frustum()},KU={h:0,o:0,k:0,r:0,l:0},DR={e:[0,0,0,0],w:[0,0,0,0],a:[0,0,0,0],d:[0,0,0,0]},_v4=new T.Vector4(),_km=new T.Matrix4(),_c=[0,0,0,0];
function cerceve(k){const b=KAPI[k],q=DR[k];q[0]=q[1]=9;q[2]=q[3]=-9;for(let i=0;i<8;i++){_v4.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z,1).applyMatrix4(pm);if(_v4.w<.3){q[0]=q[1]=-1;q[2]=q[3]=1;return}const x=_v4.x/_v4.w,y=_v4.y/_v4.w;if(x<q[0])q[0]=x;if(y<q[1])q[1]=y;if(x>q[2])q[2]=x;if(y>q[3])q[3]=y}}
/* z odası, verilen açıklıkların hepsinden birden geçilerek görülür */
function pencere(z,a,b){const p=DR[a],q=b?DR[b]:p,e=.02;_c[0]=Math.max(-1,p[0]-e,q[0]-e);_c[1]=Math.max(-1,p[1]-e,q[1]-e);_c[2]=Math.min(1,p[2]+e,q[2]+e);_c[3]=Math.min(1,p[3]+e,q[3]+e);if(_c[2]<=_c[0]||_c[3]<=_c[1])return 0;const w=_c[2]-_c[0],h=_c[3]-_c[1];_km.set(2/w,0,0,-(_c[2]+_c[0])/w,0,2/h,0,-(_c[3]+_c[1])/h,0,0,1,0,0,0,0,1).multiply(pm);FZ[z].setFromProjectionMatrix(_km);KU[z]=1;return 1}
/* v248: orta odadayken açıklığın kendisi (duvar düzlemindeki dikdörtgen) ekrana kırpılır; duvarın arkasındaki görünmeyen salon çizilmez */
let _pa=[],_pb=[];const DK=[q=>q[2]-.02,q=>q[2]*1.02+q[0],q=>q[2]*1.02-q[0],q=>q[2]*1.02+q[1],q=>q[2]*1.02-q[1]];
function acik(k,z){const b=KAPI[k];_pa=[[b.min.x,b.min.y],[b.max.x,b.min.y],[b.max.x,b.max.y],[b.min.x,b.max.y]].map(q=>{_v4.set(q[0],q[1],z,1).applyMatrix4(pm);return[_v4.x,_v4.y,_v4.w]});
 for(const f of DK){_pb=[];for(let i=0;i<_pa.length;i++){const u=_pa[i],v=_pa[(i+1)%_pa.length],a=f(u),c=f(v);if(a>=0)_pb.push(u);if(a>=0!==c>=0){const t=a/(a-c);_pb.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t,u[2]+(v[2]-u[2])*t])}}_pa=_pb;if(!_pa.length)return false}return true}
/* v248: plak odasının birleşmemiş küçük parçaları: dışarıdan bakarken yalnız kapı açıklığına girenler çizilir; çoğaltılmış olanlar uzakta sadeleşir */
const KLOD=[],_ks=new T.Sphere();let KW=0;
function klodKur(){for(const q of KAT){const o=q[0],g=o.geometry;if(!o.isInstancedMesh||q[1]!=='o'||!o.count||!g.attributes.normal||g.attributes.position.isInterleavedBufferAttribute||Array.isArray(o.material))continue;const V=g.attributes.position.count,I=g.index?g.index.count:V;if(I*o.count<6000||I<=36)continue;
  const M=new T.Matrix4(),W=new T.Matrix4(),s=new V3();let ms=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);W.multiplyMatrices(o.matrixWorld,M).decompose(new V3(),new T.Quaternion(),s);ms=Math.max(ms,Math.abs(s.x),Math.abs(s.y),Math.abs(s.z))}
  const lod=[g],U=o.material.map&&g.attributes.uv?g.attributes.uv.array:null,id=g.index?g.index.array:Uint32Array.from({length:V},(_,i)=>i);LD.forEach(([d,cs,nk])=>{const pr=lod[lod.length-1],x=indir(temsil(g.attributes.position.array,g.attributes.normal.array,null,cs/(ms||1),U,nk),id),n0=pr.index?pr.index.count:V;lod.push(x.length>=24&&x.length<n0*.85?lodGeo(g,x,V):pr)});if(lod[3]!==g)KLOD.push({o,lod,k:0})}}
function kucukler(p,g){const pen=g.o&&KU.o;if(pen||KW){KW=pen;for(const q of KAT){const o=q[0];if(o.isInstancedMesh||o.isSprite||(q[1]!=='o'&&q[1]!=='hy'))continue;let v=!!g[q[1]];if(v&&pen){const ge=o.geometry;if(!ge.boundingSphere)ge.computeBoundingSphere();_ks.copy(ge.boundingSphere).applyMatrix4(o.matrixWorld);_ks.radius+=.15;v=FZ.o.intersectsSphere(_ks)}o.layers.mask=v?1:0}}
 const d=Math.hypot(Math.max(0,Math.abs(p.x)-9),Math.max(0,-p.z,p.z-10));for(const q of KLOD){let k=0;for(let i=0;i<3;i++)if(d>LD[i][0]*LK*(q.k>i?.94:1))k=i+1;if(ZOR>=0)k=ZOR;if(k!==q.k){q.k=k;q.o.geometry=q.lod[k]}}}
/* plak odası boştayken (plak çalmıyor, gösteri yok) duran kopyası aslıyla aynıdır: daha yakından da kullanılabilir */
const bosta=()=>turntableState.phase==='idle'&&!turntableState.cameraReturning&&!(window.__sit&&window.__sit.on);
function ele(cam){camSira(cam.position);cam.updateMatrixWorld();pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);fr.setFromProjectionMatrix(pm);const p=cam.position,f=k=>fr.intersectsBox(KAPI[k]);
 const tum=HEP||p.y>9||(st.mode==='card'&&ang!=='free'),r=p.z>10?'k':p.z>0?'o':p.x>55?'r':p.x<-55?'l':'h',g=G_;g.h=g.o=g.k=g.r=g.l=g.g=1;
 if(!tum){const e=f('e'),w=f('w'),a=f('a')&&(r!=='o'||p.z<1&&Math.abs(p.x)<3.8||acik('a',0)),d=f('d')&&(r!=='o'||p.z>9.2||acik('d',10));g.h=r==='h'||(r==='r'?e:r==='l'?w:a);g.r=r==='r'||(g.h&&e);g.l=r==='l'||(g.h&&w);g.o=r==='o'||(r==='k'?d:a);g.k=r==='k'||d&&(r==='o'||a);
  KU.h=KU.o=KU.k=KU.r=KU.l=0;cerceve('e');cerceve('w');cerceve('a');cerceve('d');
/* yan salonların duvarında kapıdan başka üst açıklıklar da var: oralarda kısıtlama yok */if(r==='k'){if(g.o)g.o=pencere('o','d');if(g.h)g.h=pencere('h','d','a');if(g.r)g.r=pencere('r','d','a');if(g.l)g.l=pencere('l','d','a')}
  else if(r==='o'){if(g.h)g.h=pencere('h','a');if(g.k)g.k=pencere('k','d');if(g.r)g.r=pencere('r','a');if(g.l)g.l=pencere('l','a')}
  else if(r==='h'){if(g.o)g.o=pencere('o','a');if(g.k)g.k=pencere('k','a','d')}}
 else KU.h=KU.o=KU.k=KU.r=KU.l=0;
 /* plak odası uzaktan: tek parça vekil */{const bo=bosta(),uz=!tum&&((r==='h'&&Math.hypot(p.x,p.z)>(bo?5:12))||(r==='k'&&p.z>(bo?11.5:17))||r==='r'||r==='l');g.O=HEP||g.o;g.H=HEP||g.o&&uz;g.hy=g.o&&!uz}
 {const k=(g.o?1:0)|(g.k?4:0)|(g.r?8:0)|(g.l?16:0)|(g.hy?32:0);if(k!==KS_){KS_=k;for(const q of KAT)q[0].layers.mask=g[q[1]]?1:0}}
 kucukler(p,g);
 const px=.00103*1080/Math.max(600,R.domElement.height||1080);
 for(const c of CH){let v=g[c.z]&&(HEP||(KU[c.z]?FZ[c.z]:(c.z==='O'||c.z==='H')&&KU.o?FZ.o:fr).intersectsBox(c.b));if(v){const d=c.b.distanceToPoint(p);if(c.d&&!HEP&&d>6&&c.d<d*px*.3)v=false;else if(c.lod.length>1){let k=0;for(let i=0;i<3;i++)if(d>LD[i][0]*LK*(c.k>i?.94:1))k=i+1;if(ZOR>=0)k=ZOR;if(k!==c.k){c.k=k;c.m.geometry=c.lod[k]}}}c.m.visible=!!v}}
/* v237: kapı camı, kameranın öbür yanında kalan saydamlardan (vitrin, naylon, vazo…) SONRA, kendi yanındakilerden ÖNCE çizilir */
const CAMK=[],camBul=()=>{CAMK.length=0;S.updateMatrixWorld(true);const b=new T.Box3(),c=new V3();S.traverse(o=>{const m=o.material;if(!o.isMesh||!m||Array.isArray(m)||m.transparent!==true||!m.isMeshStandardMaterial||m.opacity>.65)return;b.setFromObject(o);b.getCenter(c);if(Math.abs(c.z-10)<.3&&Math.abs(c.x)<3)CAMK.push([o,0]);else if(Math.abs(Math.abs(c.x)-51.3)<.6&&Math.abs(c.z+25.2)<2.5)CAMK.push([o,1])})};
const camSira=p=>{for(const q of CAMK)q[0].renderOrder=(q[1]?Math.abs(p.x)<51.3:p.z>10)?8:0};
const gl=R.getContext(),ham=R.render;let ciz=0,uc=0;
R.render=function(s,c){if(s!==S||R.getRenderTarget())return ham.call(this,s,c);if(window.__hazir===false&&!HEP&&!IZN)return;ele(c);ham.call(this,s,c);ciz=R.info.render.calls;uc=R.info.render.triangles};
/* netlik yükleme ekranında seçilir; yürürken değiştirilmez (değişmesi tek başına takılma yapıyordu). Yalnız uzun süre çok yavaşsa bir kademe iner */
const dpr=Math.min(devicePixelRatio||1,2),PA=Math.min(dpr,1),PZ=PR_;
const netlik=p=>{p=Math.round(p*20)/20;if(Math.abs(p-PR)<.01)return;PR=PRmax=p;R.setPixelRatio(p);R.setSize(innerWidth,innerHeight)};
/* v233: çözünürlük gezerken hiç değişmez */window.__olcek=()=>{};
/* v251: ekran kartı bağlamı kaybolup geri gelirse (telefonda arka plana alınca olur) yansıma haritası ve ortak parke dokusu yeniden kurulur */
R.domElement.addEventListener('webglcontextlost',()=>{clearTimeout(window.__ktT);window.__ktT=setTimeout(()=>{if(gl.isContextLost()&&window.__restToast)window.__restToast('Görüntü geri gelmedi. Sayfayı yenileyin.')},6000)});
R.domElement.addEventListener('webglcontextrestored',()=>setTimeout(()=>{try{const es=GY.env;if(es){GY.env=null;applyGraphicsPatch(R,S);S.traverse(o=>{const ms=o.material;if(ms)(Array.isArray(ms)?ms:[ms]).forEach(m=>{if(m.envMap===es)m.envMap=GY.env})})}window.__ortakKur&&window.__ortakKur()}catch(e){console.error('v251 bağlam:',e)}},0));
window.__motor=()=>({PR,parca:CH.length,ciz,uc});
/* ===== v233: grafik yaması (applyGraphicsPatch, r128 ve bu sahneye uyarlandı) =====
   yansıma yalnız mermer, cam ve metalde; zeminin parıltısı sahnenin kendi ışıklarından gelir, böylece büyük yüzeylere ek yük binmez */
const GY={env:null,gor:new WeakSet(),n:0};
function applyGraphicsPatch(renderer,scene,opts={}){
 const envInt=opts.envIntensity??.6,minR=.3,aniso=Math.min(renderer.capabilities.getMaxAnisotropy(),8);
 if(!GY.env){const E=new T.Scene(),ek=(g,c,x,y,z,s)=>{const m=new T.Mesh(g,new T.MeshBasicMaterial({color:c,side:s||T.FrontSide}));m.position.set(x,y,z);E.add(m);return m};
  ek(new T.SphereGeometry(50,32,16),0x8f8778,0,0,0,T.BackSide);/* salon duvarı tonu */
  ek(new T.CircleGeometry(49,32).rotateX(-Math.PI/2),0x3a2416,0,-8,0);/* parke */
  [[0,40,0],[30,20,20],[-30,20,-20]].forEach(p=>ek(new T.BoxGeometry(25,25,1),0xfff4e2,...p).lookAt(0,0,0));
  const pm=new T.PMREMGenerator(renderer);GY.env=pm.fromScene(E,.04).texture;pm.dispose();E.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
 scene.traverse(o=>{const ms=o.material;if(!ms)return;(Array.isArray(ms)?ms:[ms]).forEach(m=>{if(GY.gor.has(m))return;GY.gor.add(m);
  ['map','bumpMap','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap'].forEach(k=>{const t=m[k];if(t&&t.isTexture&&t.anisotropy<aniso){t.anisotropy=aniso;t.needsUpdate=true}});
  if(!m.isMeshStandardMaterial)return;
  /* z-fighting: kemer çekirdeğinin alt yüzü mermer kaplamayla aynı eğride; çekirdek derinlikte azıcık geri */if(o.isMesh&&o.geometry.type==='ExtrudeGeometry'&&!m.map&&!m.polygonOffset&&m.color.getHexString()==='bbab8c'){m.polygonOffset=true;m.polygonOffsetFactor=1;m.polygonOffsetUnits=4}
  const zemin=!!m.map&&m.map.image===starCanvas,cam=m.transparent&&m.roughness<=.3&&!m.vertexColors&&!m.normalMap,parlak=!m.transparent&&m.roughness<=.4&&!m.bumpMap;
  if(zemin)m.roughness=opts.floorRoughness??.6;
  if(m.roughness<minR)m.roughness=minR;if(m.clearcoat>0&&m.clearcoatRoughness<minR)m.clearcoatRoughness=minR;
  if(!ANAHTAR.has('noenv')&&!zemin&&(cam||parlak||m.metalness>=.5)){m.envMap=GY.env;m.envMapIntensity=cam&&m.opacity<=.65?.25:envInt;if(cam&&m.opacity<=.65)m.depthWrite=false;m.needsUpdate=true;GY.n++}})})}
window.__grafik=()=>applyGraphicsPatch(R,S);
/* v241: üst kat perdeleri: uzakta bir pikselden ince kalan kıvrımların kontrastı kademeli azalır (16 m'den yakın hiç değişmez) */
function perdeSakin(){const g=new Set();S.traverse(o=>{const m=o.material;if(!m||Array.isArray(m)||g.has(m))return;g.add(m);
 if(m.isMeshStandardMaterial&&m.map&&m.vertexColors&&Math.abs(m.roughness-.74)<.001){m.roughness=.9;m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','float kS=.35*smoothstep(16.,46.,length(vViewPosition));diffuseColor.rgb*=mix(vColor,vec3(.72,.71,.69),kS);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(mix(normal,normalize(vViewPosition),kS));')};m.customProgramCacheKey=()=>'perde241';m.needsUpdate=true}})}
/* v234: mimari beyazlar. r128 malzeme rengini doğrusal sayar; aşağıdaki değerler ekrandaki karşılıklarıyla:
   SIL #F2F0EA (silme, korniş, başlık), ARA #EDEBE3 (kemer araları, pilastr, korkuluk), GOV #E9E6DE (alt bant),
   KOL: dokulu dev kolonlar; dokusu koyulttuğu için ekranda duvardan açık kalsın diye yüksek */
function mimariBeyaz(){const SIL=[.888,.871,.823],ARA=[.847,.831,.768],GOV=[.815,.791,.73],KOL=[.95,.928,.873],
 T_={e6ddca:SIL,e6decd:SIL,e9dfca:SIL,f4efe4:SIL,bbab8c:ARA,cfc2ab:ARA,e8e1cf:ARA,cfc6b4:KOL,d3c9b6:GOV};
 const av=new Set(),kl=new Map(),b=new T.Box3(),c=new T.Vector3(),M=new T.Matrix4();(window.__chands||[]).forEach(q=>q.g.traverse(o=>av.add(o)));S.updateMatrixWorld(true);
 S.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||av.has(o))return;const m=o.material,g=o.geometry;if(!m.isMeshStandardMaterial||m.transparent)return;const h=m.color.getHexString(),k=T_[h];if(!k)return;
  if(!g.boundingBox)g.computeBoundingBox();b.copy(g.boundingBox);if(o.isInstancedMesh){if(!o.count)return;o.getMatrixAt(0,M);b.applyMatrix4(M)}b.applyMatrix4(o.matrixWorld);b.getCenter(c);
  if(Math.abs(c.x)>56)return;/* şantiye bölümlerine dokunma */
  if(h==='e8e1cf'&&!o.isInstancedMesh&&g.type==='CylinderGeometry'&&b.max.x-b.min.x<.2)return;/* avize mumları */
  let q=kl.get(m);if(!q){q=m.clone();q.onBeforeCompile=m.onBeforeCompile;q.color.setRGB(k[0],k[1],k[2]);q.roughness=Math.max(q.roughness,.75);kl.set(m,q)}o.material=q})}
/* ---------- yükleme ekranı işleri ---------- */
/* gölgelendiriciler parça parça derlenir: her parçadan sonra tarayıcıya nefes aldırılır, "sayfa yanıt vermiyor" uyarısı çıkmaz */
async function parcaDerle(ilerle){const L=[];S.traverse(o=>{if(o.material)L.push(o)});const IS=[];S.traverseVisible(o=>{if(o.isLight)IS.push(o)});const vek=Object.create(S);let dilim=[];vek.traverse=f=>{for(const o of dilim)f(o)};vek.traverseVisible=f=>{for(const o of IS)f(o)};
 const n0=R.info.programs.length;let i=0,t=performance.now();
 while(i<L.length){const bas=i;let yeni=R.info.programs.length;dilim=[];
  /* yeni program çıkana kadar parça ekle; her görevde en çok birkaç program derlenir */
  while(i<L.length&&performance.now()-t<40){dilim=[L[i++]];R.compile(vek,C);if(R.info.programs.length>yeni){yeni=R.info.programs.length}}
  ilerle(i/L.length);await bekle();t=performance.now()}
 window.__derlenen=R.info.programs.length-n0}
window.__hazirla=async()=>{const t0=performance.now();const EV=window.__evre||(window.__evre={});let _tp=t0;const evre=k=>{const n=performance.now();EV[k]=Math.round(n-_tp);_tp=n};window.__hazir=false;const ilerle=opts.onProgress||(()=>{});ilerle(.3);
/* v251: sağ salonda içinden geçilebilen şantiye eşyaları (tabela, projektör ayağı, levhalar, koniler, naylon kenarı) */
[[60.1,60.5,-14.8,-13.1],[103.3,103.7,-19.5,-15.6],[81,82.7,-12.5,-12.2],[83.6,85.1,-12.3,-12.1],[57.1,58.6,-27.9,-27.6],[60.1,60.2,-30.8,-29.3],[80.1,83.7,-59.4,-59.3],[69,69.6,-16.4,-15.4],[61.6,61.9,-51.4,-50.8],[63.5,63.7,-29.3,-29.1],[68.6,68.8,-24.1,-23.9],[92.4,92.6,-21.5,-21.3],[94.8,95,-25.7,-25.5],[78.4,78.6,-17.3,-17.1],[85.6,85.8,-15.7,-15.5],[73.4,73.5,-34.1,-33],[97.3,97.5,-34.8,-32.7]].forEach(b=>W.push({x1:b[0],x2:b[1],z1:b[2],z2:b[3]}));
/* v251: iki yan kapının altında iki zemin arasında 14 cm boşluk kalmıştı: ahşap eşik */
[-1,1].forEach(q=>{const e=new T.Mesh(new T.BoxGeometry(.34,.03,4.02),M('#3a2314',.6,.05));e.position.set(q*51.405,.014,H_ZD);S.add(e)});
/* sahne kurulurken ertelenen işler eskiden olduğu gibi burada çalışır */(PORT.sonra||[]).splice(0).forEach(f=>{try{f()}catch(e){console.error(e)}});await bekle(120);try{window.__prune&&window.__prune()}catch(e){}
 try{ustKat()}catch(e){console.error('v232 üst kat:',e)}try{window.__grafik()}catch(e){console.error('v233 grafik:',e)}try{mimariBeyaz()}catch(e){console.error('v234 beyaz:',e)}try{perdeSakin()}catch(e){console.error('v241 perde:',e)}evre('yamalar');await bekle(20);
 try{const q=birlestir();let t=performance.now();const nefes=async()=>{if(performance.now()-t>60){await bekle();t=performance.now()}};for(const l of q.NR){yap(l);await nefes()}for(const o of q.IN){bolIn(o);await nefes()}
  try{klodKur()}catch(e){console.error('v248 sade:',e);KLOD.length=0}q.GR.forEach(grupla);await bekle();q.COK.forEach(o=>{const g=o.geometry;if(!g.userData._sd){const V=g.attributes.position.count,I=g.index?g.index.array:Uint32Array.from({length:V},(_,i)=>i),x=indir(temsil(g.attributes.position.array,g.attributes.normal.array,null,(o.material.transparent?.03:.003)/o.matrixWorld.getMaxScaleOnAxis(),g.attributes.uv&&o.material.map?g.attributes.uv.array:null,o.material.transparent?.9:1.6),I);g.userData._sd=x.length<I.length*.8?lodGeo(g,x,V):g}o.geometry=g.userData._sd})
 }catch(e){console.error('v232 birleştirme:',e)}evre('birlestirme');
 /* v234: birleştirilmiş parçaların asılları sahneden çıkar: her karede boşuna gezilmezler, bellekleri geri verilir */
 try{const L=[],U=new Set();S.traverse(o=>{if(o.userData._bir&&!o.children.length&&o.parent)L.push(o)});/* v251: plak odasının birleşik kopyası hep kullanıldığından asılları da çıkar */for(let i=KAT.length-1;i>=0;i--)if(KAT[i][1]==='oy'){const o=KAT[i][0];KAT.splice(i,1);o.layers.mask=0;if(!o.children.length&&o.parent)L.push(o)}
 const A=new Set(L);A.forEach(o=>U.add(o.parent));U.forEach(p=>{p.children=p.children.filter(c=>!A.has(c))});L.forEach(o=>{o.parent=null});
 /* içi boşalan gruplar */let bos=[...U];while(bos.length){const p=bos.pop();if(p&&p!==S&&p.isGroup&&!p.children.length&&p.parent&&!Object.keys(p.userData).some(k=>k!=='noMap')){const u=p.parent;u.remove(p);bos.push(u)}}
 /* aynı malzeme hem tekil hem çoğaltılmış parçada kullanılınca her karede gölgelendirici yeniden seçiliyordu */const k1=new Map();S.traverse(o=>{const m=o.material;if(!o.isMesh||!m||Array.isArray(m))return;const e=k1.get(m)||k1.set(m,[[],0]).get(m);if(o.isInstancedMesh)e[0].push(o);else e[1]++});k1.forEach((e,m)=>{if(!e[0].length||!e[1]||m.transparent)return;const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;e[0].forEach(o=>{o.material=c})})}catch(e){console.error('v234 ayıklama:',e)}
 try{window.__plakHazirla()}catch(e){console.error('v234 plak:',e)}try{window.__oturHazirla&&window.__oturHazirla()}catch(e){}await bekle(20);
 try{window.__grafik()}catch(e){}/* sonradan eklenenler */try{camBul()}catch(e){console.error('v237 cam:',e)}
 const sv=[C.position.clone(),C.quaternion.clone()],kl=[],gz=[];const geri=()=>{HEP=IZN=false;ZOR=-1;kl.forEach(o=>o.frustumCulled=true);gz.forEach(o=>o.visible=false);kl.length=gz.length=0};
 try{const an=Math.min(16,R.capabilities.getMaxAnisotropy()||1),go=new Set();S.traverse(o=>{const ms=o.material;if(ms)(Array.isArray(ms)?ms:[ms]).forEach(m=>['map','bumpMap','roughnessMap','emissiveMap','normalMap'].forEach(k=>{const t=m[k];if(t&&t.isTexture&&!go.has(t)){go.add(t);if(t.anisotropy<an){t.anisotropy=an;t.needsUpdate=true}}}))});
  R.debug.checkShaderErrors=!!window.__hata;window.__recollect&&window.__recollect();ilerle(.5);evre('ayiklama');try{window.__isikAyarla&&window.__isikAyarla()}catch(e){}await parcaDerle(k=>ilerle(.5+.1*k));evre('derleme');await bekle(30);ilerle(.6);
  /* bütün dokular ve bütün parçalar bir kez çizilir: gezerken ekran kartına yeni bir şey gitmez */
  /* v245: parke kanvası 25 ayrı dokuda kullanılıyor; yalnız tekrar/kaydırma değeri farklı. Ekran kartına bir kez yüklenir, ötekiler aynı kopyayı gösterir (≈130 MB kazanç, görüntü aynı) */
  const ORT=[],ayni=(a,b)=>['wrapS','wrapT','magFilter','minFilter','anisotropy','format','type','encoding','flipY','generateMipmaps','premultiplyAlpha','unpackAlignment'].every(k=>a[k]===b[k]);
  const paylas=t=>{if(t.image!==starCanvas||!R.properties)return false;const a=ORT.find(q=>ayni(q,t));if(!a){ORT.push(t);return false}t.dispose();/* önceden yüklenmiş kendi kopyası varsa silinir */Object.assign(R.properties.get(t),R.properties.get(a),{__version:t.version});return true};window.__ortakKur=()=>{ORT.length=0;go.forEach(t=>{if(t.image!==starCanvas)return;const a=ORT.find(q=>ayni(q,t));if(!a){ORT.push(t);R.initTexture(t)}else Object.assign(R.properties.get(t),R.properties.get(a),{__version:t.version})})};
  let i=0;for(const t of go){if(t.image&&!paylas(t))R.initTexture(t);if(++i%8===0){ilerle(.6+.25*i/go.size);await bekle()}}evre('dokular');
  S.traverse(o=>{if((o.isMesh||o.isSprite||o.isLine)&&!o.userData._par&&!o.userData._bir){if(o.frustumCulled){o.frustumCulled=false;kl.push(o)}if(!o.visible&&o.isMesh&&o.layers.mask){o.visible=true;gz.push(o)}}});
  /* ısıtma: amaç yalnız her şeyi ekran kartına bir kez göndermek; tek piksellik alana çizilir, ekran kartı boyamaya vakit harcamaz */HEP=true;R.setScissorTest(true);R.setScissor(0,0,1,1);try{for(let k=3;k>=0;k--){ilerle(.97-.03*k);ZOR=k;R.render(S,C);gl.finish();await bekle(20)}}finally{R.setScissorTest(false)}geri();evre('isitma');
  {const b4=new Uint8Array(4);netlik(PA);let en=0;for(const a of [[0,1.65,-2,0,4,-50],[50,1.65,-25.2,-50,5,-25],[-42,1.65,-5,40,8,-50]]){C.position.set(a[0],a[1],a[2]);C.lookAt(a[3],a[4],a[5]);let m=1e9;IZN=true;for(let i=0;i<4;i++){const t=performance.now();R.render(S,C);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b4);m=Math.min(m,performance.now()-t);if(m>400)break}IZN=false;en=Math.max(en,m);await bekle();if(en>400)break}
   window.__olcum=en;if(en>20)LK*=.65;}evre('olcum');/* v248: yavaş telefonda netlik bir kez, yükleme ekranında seçilir; 1,5'in altına inmez */{const n=window.__olcum||0;netlik(DOK_&&PZ>1.5&&n>7?Math.max(1.5,Math.min(PZ,PZ*Math.sqrt(7/n))):PZ)}/* v233: ölçüm yalnız uzak parça sadeliğini seçer, çözünürlüğü düşürmez */
 }catch(e){console.error('v232 ısıtma:',e);geri()}
 C.position.copy(sv[0]);C.quaternion.copy(sv[1]);if(st.mode==='intro')st.ia=0;window.__recollect&&window.__recollect();KARE.son=KARE.n=KARE.i=0;window.__hazir=true;window.__sureHazir=performance.now()-t0;EV.program=R.info.programs.length}
})();

/* ===== v235: ORTAK ARAYÜZ DİLİ. Renk ve ölçüler tek yerden; her grup kendi kalıbında =====
   1 sahne butonları (cam)  2 ana eylem (dolu)  3 ikincil eylem (çizgili)  4 seçim (çip)  5 yuvarlak kapatma
   pencereler: A tablo inceleme  B lahit ve duvar vitrini  C bilgilendirme/soru */
if(performance.now()-__nt>40)await __nefes(0.984);{const c=document.createElement('style');c.id='arayuz';c.textContent=`
:root{--altin:#c9a24a;--yazi:#efe3c6;--cizgi:rgba(233,217,184,.34);--cam:rgba(20,13,9,.5);--dolu:#e9d9b8;--koyu:#2a1c16;--pencere:linear-gradient(160deg,#241811f7,#150f0bfa);--bf:Jost,system-ui,sans-serif}
#muzikara{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 26px);transform:translate(-50%,-10px);z-index:9999;display:flex;flex-direction:column;gap:5px;align-items:center;text-align:center;width:max-content;max-width:88vw;opacity:0;pointer-events:none;transition:opacity .9s ease,transform .9s ease;background:rgba(20,13,9,.62)!important}#muzikara.on{opacity:1;transform:translate(-50%,0)}#muzikara b{font-weight:500;letter-spacing:.16em;color:#e9c877}#muzikara span{opacity:.88}
/* v248 */#hud button,#look,#go,#sback,#vinyl-skip-hud,.sb,.bilgi{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}#hud{animation:belir .8s ease both}#joy{animation:belir .8s ease both}@keyframes belir{from{opacity:0}to{opacity:1}}
/* 1 sahne butonları */
.sb,#hud button,#look,#go,#vinyl-skip-hud,#sback{font:400 12px/1.2 var(--bf)!important;letter-spacing:.17em!important;text-transform:uppercase!important;padding:9px 15px 9px 17px!important;border-radius:2px!important;border:1px solid var(--cizgi)!important;background:var(--cam)!important;color:var(--yazi)!important;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);box-shadow:none!important;white-space:nowrap;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .3s,color .3s,border-color .3s}
#hud button svg,#sback svg{width:14px;height:14px;vertical-align:-2px;margin-right:7px}
/* 2 ve 3: pencere ve menü içi eylemler */
.ana,#out .sira button{font:400 12px/1.2 var(--bf)!important;letter-spacing:.12em!important;text-transform:uppercase!important;padding:11px 18px!important;border-radius:2px!important;border:1px solid var(--cizgi)!important;background:transparent!important;color:var(--yazi)!important;text-decoration:none;cursor:pointer;touch-action:manipulation;box-sizing:border-box;text-align:center}
.ana{background:var(--dolu)!important;color:var(--koyu)!important;border-color:var(--dolu)!important}
/* 4 seçim çipleri */
#angles button{font:400 12px/1.2 var(--bf);letter-spacing:.04em;padding:9px 12px;border-radius:2px;border:1px solid var(--cizgi);background:var(--cam);color:var(--yazi);white-space:nowrap;flex:none;cursor:pointer}
#angles button.on{background:var(--dolu);color:var(--koyu);border-color:var(--dolu)}
/* 5 kapatma */
#x,.lhx-x{width:40px!important;height:40px!important;border-radius:50%!important;border:1px solid var(--cizgi)!important;background:rgba(27,19,15,.8)!important;color:var(--yazi)!important;font:300 24px/1 var(--bf)!important;padding:0!important;display:flex;align-items:center;justify-content:center;cursor:pointer}
@media(hover:hover){.sb:hover,#hud button:hover,#look:hover,#go:hover,#vinyl-skip-hud:hover,#sback:hover,#angles button:hover,#out .sira button:hover,#x:hover,.lhx-x:hover{background:var(--dolu)!important;color:var(--koyu)!important}}
:is(button,a,input,textarea,select):focus-visible{outline:2px solid var(--altin);outline-offset:2px}
/* A tablo inceleme */
#insp{background:radial-gradient(ellipse at center,rgba(12,9,7,.6),rgba(6,4,3,.86))}
#card{background:var(--pencere);border:1px solid var(--cizgi);box-shadow:0 30px 80px #000a;padding:clamp(10px,1.8vh,18px);box-sizing:border-box}
#pol{box-shadow:inset 0 0 0 2px #1d120a}#pol img{max-width:calc(88vw - 36px);max-height:56vh}
#info{background:none;padding:14px 18px 6px}
#itag,.lhx-tag{font:400 12px/1.3 var(--bf);letter-spacing:.24em;color:var(--altin)}.lhx-tag{color:var(--ac)}
#ititle{font-size:clamp(24px,3.2vw,36px);font-weight:500;letter-spacing:.03em;margin:8px 0}#inote{color:#e9d9bddd}
/* B lahit ve duvar vitrini */
.lhx-card{background:var(--pencere);border-color:var(--cizgi)}
.lhx .lhx-x{animation:none!important}
#cnote{width:100%;box-sizing:border-box;background:#efece614;border:1px solid var(--cizgi);border-radius:2px;color:var(--cream);padding:9px;margin:4px 0 10px;font:400 16px/1.35 var(--bf);-webkit-user-select:text;user-select:text}
/* C bilgilendirme ve sorular */
.bilgi{box-sizing:border-box;padding:12px 18px!important;border:1px solid var(--cizgi)!important;border-radius:2px!important;background:rgba(20,13,9,.72)!important;color:var(--yazi)!important;font:400 13px/1.45 var(--bf)!important;letter-spacing:.04em!important;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
.bilgi span{font:400 12px/1.3 var(--bf)!important;letter-spacing:.17em!important;opacity:1!important;padding-left:.17em}.bilgi .r{display:flex;gap:8px;justify-content:center}
/* uyarı: aynı kalıp, bordo-kırmızı zemin */
.bilgi.uyari{background:rgba(112,22,28,.95)!important;border-color:#d6a866!important;color:#fbeedd!important}
/* fotoğraf stüdyosu */
#studio{inset:0;padding:0;background:none;overflow:hidden;pointer-events:none;--s:min(100vw - 24px,100vh - 400px)}
#vf{position:absolute;left:50%;top:calc(58px + env(safe-area-inset-top,0px));width:var(--s);height:var(--s);transform:translateX(-50%);box-sizing:border-box;border:1px solid #fffc;box-shadow:0 0 0 200vmax rgba(12,8,6,.62)}
#sback{position:absolute;left:12px;top:calc(12px + env(safe-area-inset-top,0px));pointer-events:auto}
#srig{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;gap:10px;padding:0 12px calc(16px + env(safe-area-inset-bottom,0px))}
#angles,#arow{display:flex;flex-wrap:nowrap;gap:6px;justify-content:flex-start;width:100%;overflow-x:auto;touch-action:pan-x;pointer-events:auto;scrollbar-width:none}#angles::-webkit-scrollbar,#arow::-webkit-scrollbar{display:none}
#asec{display:none;width:100%}#studio.tablo #asec{display:block}#aad{display:block;text-align:center;font:500 20px/1.2 "Cormorant Garamond",Georgia,serif;margin-bottom:8px;color:var(--yazi)}
#arow button{flex:none;padding:2px;border:1px solid transparent;background:none;border-radius:2px;line-height:0;cursor:pointer;opacity:.7}#arow button.on{border-color:var(--dolu);opacity:1}#arow canvas{display:block;position:static;width:66px;height:48px}
#studio #cnote{width:min(420px,100%);margin:0;pointer-events:auto;background:var(--cam);text-align:center}
#shut{width:60px;height:60px;border-radius:50%;border:3px solid #fff;background:var(--dolu);box-shadow:inset 0 0 0 3px #1b130f;pointer-events:auto;cursor:pointer;padding:0;flex:none}#shut:active{transform:scale(.94)}
body.cm #joy{bottom:calc(196px + env(safe-area-inset-bottom,0px));z-index:2}
@media(orientation:landscape){#studio{--s:min(100vh - 24px,100vw - 430px)}#vf{top:50%;transform:translate(-50%,-50%)}#sback{left:calc(12px + env(safe-area-inset-left,0px))}
 #srig{left:calc(50% + var(--s)/2 + 10px);right:env(safe-area-inset-right,0px);top:0;justify-content:center;padding:10px 10px 10px 0}
 #angles{flex-wrap:wrap;overflow:hidden auto;touch-action:pan-y;max-height:calc(100vh - 150px)}#angles button{flex:1 1 calc(50% - 6px);padding:8px 4px;font-size:11.5px;letter-spacing:0}
 #asec{position:fixed;left:calc(12px + env(safe-area-inset-left,0px));right:calc(50% + var(--s)/2 + 10px);top:calc(60px + env(safe-area-inset-top,0px));bottom:12px;width:auto!important}
 #studio.tablo #asec{display:flex;flex-direction:column}#arow{flex-wrap:wrap;overflow:hidden auto;touch-action:pan-y;align-content:flex-start;min-height:0}#arow canvas{width:56px;height:41px}#aad{font-size:17px}
 body.cm #joy{bottom:calc(18px + env(safe-area-inset-bottom,0px))}}
/* Polaroid */
#out{z-index:50;background:radial-gradient(ellipse at center,#3a3029,#14100d);gap:20px}#out .sira{display:flex;gap:10px}
#pola{position:relative;line-height:0;filter:drop-shadow(0 18px 30px #000a)}#out #oimg{display:block;max-width:86vw;max-height:calc(100vh - 130px);box-shadow:none;-webkit-touch-callout:default}
#pola i{position:absolute;left:5.08%;top:5.14%;width:89.84%;height:73.9%;background:linear-gradient(160deg,#a9a28f,#7f7a6c);opacity:0;pointer-events:none}
#out.on #pola{animation:pCik .9s cubic-bezier(.3,.7,.3,1) both}#out.on #pola i{animation:pBelir 3.4s .5s ease-in-out both}
@keyframes pCik{from{transform:translateY(-110vh)}to{transform:none}}@keyframes pBelir{from{opacity:1}to{opacity:0}}
@media(prefers-reduced-motion:reduce){#out.on #pola,#out.on #pola i{animation:none}}
/* yerleşim düzeltmeleri */
#out .sira{position:relative;z-index:1}
@media(orientation:landscape){#pol img{max-height:calc(94vh - 190px)}#sitq,#soru2{bottom:calc(20px + env(safe-area-inset-bottom,0px))!important}}
`;document.body.appendChild(c)}/* gövdedeki eski stillerden sonra gelmeli */

/* ===== uygulamaya açılan kapı ===== */
if(performance.now()-__nt>40)await __nefes(0.987);const aci=(x,z,yaw,pitch=0)=>{if(st.mode!=='play'||st.open||turntableState.cameraOverride||turntableState.cameraReturning)return false;P.position.x=x;P.position.z=z;st.yaw=yaw;st.pitch=pitch;st.ry=st.rp=0;MV.x=MV.z=0;window.__recollect&&window.__recollect();return true};
if(performance.now()-__nt>40)await __nefes(0.990);const kaydir=()=>{const[r,b]=PORT.pay||[0,0];if(st.mode==='card')return;if(r||b)C.setViewOffset(innerWidth,innerHeight,r/2,b/2,innerWidth,innerHeight);else C.clearViewOffset()};if(performance.now()-__nt>40)await __nefes(0.992);addEventListener('resize',()=>setTimeout(kaydir,140));
/* doku, ilk bakışta değil hemen ekran kartına gönderilir: gezerken takılma olmaz */if(performance.now()-__nt>40)await __nefes(0.995);const gpu=t=>{if(t&&t.image)R.initTexture(t)};
if(PORT.dongu)requestAnimationFrame(loop);if(performance.now()-__nt>40)await __nefes(0.997);return{
 ready:()=>window.__hazirla(),
 /** giriş yürüyüşünü atlayıp kapının içinden başlar (düzenleme modu) */
 enter(){if(st.mode==='play')return;st.mode='play';st.yaw=st.pitch=st.ry=st.rp=0;doors[0].force=false;P.position.set(0,0,7);$('#intro').style.display='none';$('#hud').style.display='flex';$('#joy').style.display='block'},
 setTexts(d){const a=D.arts;Object.assign(D,d,{arts:a});(d.arts||[]).forEach((q,i)=>a[i]&&Object.assign(a[i],{tag:q.tag,t:q.t,n:q.n}));setIntro();setPortalSign(D.ps[0],D.ps[1]);drawBoard();drawName();window.__lhxRefresh&&window.__lhxRefresh();window.__metinCiz&&window.__metinCiz()},
 setDoorSign(s){window.__kapiLevhaYaz&&window.__kapiLevhaYaz(s.baslik,s.satirlar,s.alt)},
 setPainting(i,el,bekle){const a=D.arts[i];if(!a)return;a.el=el||null;a.bekle=!!bekle;eserCiz(i);arts[i]&&gpu(arts[i].im.material.map)},
 setLounge(el){D.rpicEl=el||null;PORT.lounge&&PORT.lounge(el)},
 setMosaic(el){D.rugEl=el||null;haliCiz();gpu(rugT)},
 setVinyl(i,o){const s=VINYL_SLOTS[i];if(!s)return;if('melody' in o)s.melody=o.melody;const q={};if('title' in o)q.title=o.title;if('audioUrl' in o)q.audioUrl=o.audioUrl;if('cover' in o)q.coverImgSrc=o.cover||null;window.updateVinylSlotData(i,q);if(q.coverImgSrc!==undefined)[s.sleeveMesh,s.discMesh].forEach(m=>m&&gpu(m.material.map))},
 setTombImage(url){PORT.lahit().img=url||'';window.__lhxRefresh&&window.__lhxRefresh()},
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
