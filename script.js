/* ====== EDIT YOUR CONTENT HERE ====== */
const TOOLS = [
  { ab:'Ps',  tool:'Photoshop',   c:'#31a8ff', bg:'#001e36', lv:'90%', text:'Photo editing, retouching, social media posts and banners.',
    folders:[
      { n:'SOCIAL MEDIA POST',            c:'#2ec4b6', ratio:'auto', images:['img/social/social1.jpg','img/social/social2.jpg','img/social/social3.jpg','img/social/social4.jpg','img/social/social5.jpg'] },
      { n:'ADVERTISEMENT POST',           c:'#ff6b6b', ratio:'auto', images:['img/advertisement/ad1.jpg','img/advertisement/ad2.jpg','img/advertisement/ad3.jpg','img/advertisement/ad4.jpg','img/advertisement/ad5.jpg','img/advertisement/ad6.jpg','img/advertisement/ad7.jpg','img/advertisement/ad8.jpg','img/advertisement/ad9.jpg'] },
      { n:'FESTIVAL POST',                c:'#ffb347', ratio:'auto', images:['img/festival/fest1.jpg','img/festival/fest2.jpg','img/festival/fest3.jpg','img/festival/fest4.jpg','img/festival/fest5.jpg','img/festival/fest6.jpg','img/festival/fest7.jpg'] },
      { n:'PRODUCT AND PACKAGING DESIGN', c:'#ffd93d', ratio:'auto', images:['img/product/pro1.jpg','img/product/pro2.jpg','img/product/pro3.jpg','img/product/pro4.jpg','img/product/pro5.jpg','img/product/pro6.jpg'] },
      { n:'SLIDER POST',                  c:'#6bcb77', ratio:'auto', images:['img/slider/slide1.jpg','img/slider/slide2.jpg','img/slider/slide3.jpg','img/slider/slide4.jpg','img/slider/slide5.jpg'] },
      { n:'WEB BANNER',                   c:'#4d96ff', ratio:'auto', cols:1, images:['img/banner/banner1.jpg','img/banner/banner2.jpg','img/banner/banner3.jpg','img/banner/banner4.jpg','img/banner/banner5.jpg'] },
      { n:'TYPOGRAPHY',                   c:'#a66cff', ratio:'auto', images:['img/typography/typo1.jpg','img/typography/typo2.jpg','img/typography/typo3.jpg','img/typography/typo4.jpg','img/typography/typo5.jpg','img/typography/typo6.jpg','img/typography/typo7.jpg','img/typography/typo8.jpg','img/typography/typo9.jpg','img/typography/typo10.jpg'] },
      { n:'EFFECTS',                      c:'#ff6bd6', ratio:'auto', images:['img/effects/effect1.jpg','img/effects/effect2.jpg','img/effects/effect3.jpg','img/effects/effect4.jpg','img/effects/effect5.jpg','img/effects/effect6.jpg','img/effects/effect7.jpg','img/effects/effect8.jpg','img/effects/effect9.jpg'] }   // images:['img/ad1.jpg','img/ad2.jpg'] -> add your designs here
    ] },
  { ab:'Cdr', tool:'CorelDRAW',   c:'#5fd068', bg:'#0b2a14', lv:'85%', text:'Logos, vector layouts and print-ready designs.',
    // add CorelDRAW designs inside images, e.g. images:['img/coreldraw/VISITING CARD/card1.jpg']
    folders:[
      { n:'VISITING CARD',              c:'#ff6b6b', ratio:'auto', images:['img/coreldraw/VISITING CARD/card1.jpg','img/coreldraw/VISITING CARD/card2.jpg','img/coreldraw/VISITING CARD/card3.jpg','img/coreldraw/VISITING CARD/card4.jpg','img/coreldraw/VISITING CARD/card5.jpg'] },
      { n:'POSTER DESIGN',              c:'#ffb347', ratio:'auto', images:['img/coreldraw/POSTER DESIGN/poster1.jpg','img/coreldraw/POSTER DESIGN/poster2.jpg','img/coreldraw/POSTER DESIGN/poster3.jpg','img/coreldraw/POSTER DESIGN/poster4.jpg'] },
      { n:'LABEL DESIGN',               c:'#ffd93d', ratio:'auto', cols:2, images:['img/coreldraw/LABEL DESIGN/label1.jpg','img/coreldraw/LABEL DESIGN/label2.jpg','img/coreldraw/LABEL DESIGN/label3.jpg','img/coreldraw/LABEL DESIGN/label4.jpg'] },
      { n:'MENU CARD',                  c:'#6bcb77', ratio:'auto', images:['img/coreldraw/MENU CARD/menu1.jpg','img/coreldraw/MENU CARD/menu2.jpg','img/coreldraw/MENU CARD/menu3.jpg','img/coreldraw/MENU CARD/menu4.jpg','img/coreldraw/MENU CARD/menu5.jpg']},
      { n:'PRINTING MEDIA',             c:'#4d96ff', ratio:'auto', folders:[
        { n:'CATALOGUE',          c:'#ff6b6b', ratio:'auto', cols:2, images:['img/coreldraw/PRINTING MEDIA/CATALOGUE/cat1.jpg','img/coreldraw/PRINTING MEDIA/CATALOGUE/cat2.jpg','img/coreldraw/PRINTING MEDIA/CATALOGUE/cat3.jpg','img/coreldraw/PRINTING MEDIA/CATALOGUE/cat4.jpg','img/coreldraw/PRINTING MEDIA/CATALOGUE/cat5.jpg'] },
        { n:'BROCHURE',           c:'#ffb347', ratio:'auto', cols:2, images:['img/coreldraw/PRINTING MEDIA/BROCHURE/brochure1.jpg','img/coreldraw/PRINTING MEDIA/BROCHURE/brochure2.jpg'] },
        { n:'STANDEE BANNER',     c:'#ffd93d', ratio:'auto', images:['img/coreldraw/PRINTING MEDIA/STANDEE BANNER/stand1.jpg','img/coreldraw/PRINTING MEDIA/STANDEE BANNER/stand2.jpg','img/coreldraw/PRINTING MEDIA/STANDEE BANNER/stand3.jpg','img/coreldraw/PRINTING MEDIA/STANDEE BANNER/stand4.jpg'] },
        { n:'INVITATION CARD',    c:'#6bcb77', ratio:'auto', images:['img/coreldraw/PRINTING MEDIA/INVITATION CARD/invite1.jpg','img/coreldraw/PRINTING MEDIA/INVITATION CARD/invite2.jpg','img/coreldraw/PRINTING MEDIA/INVITATION CARD/invite3.jpg','img/coreldraw/PRINTING MEDIA/INVITATION CARD/invite4.jpg','img/coreldraw/PRINTING MEDIA/INVITATION CARD/invite5.jpg'] },
        { n:'CERTIFICATE DESIGN', c:'#4d96ff', ratio:'auto', cols:2, images:['img/coreldraw/PRINTING MEDIA/CERTIFICATE DESIGN/cert1.jpg','img/coreldraw/PRINTING MEDIA/CERTIFICATE DESIGN/cert2.jpg','img/coreldraw/PRINTING MEDIA/CERTIFICATE DESIGN/cert3.jpg','img/coreldraw/PRINTING MEDIA/CERTIFICATE DESIGN/cert4.jpg','img/coreldraw/PRINTING MEDIA/CERTIFICATE DESIGN/cert5.jpg'] },
        { n:'LETTER HEAD',        c:'#a66cff', ratio:'auto', images:['img/coreldraw/PRINTING MEDIA/LETTER HEAD/letter1.jpg'] },
        { n:'TIME TABLE',         c:'#ff6bd6', ratio:'auto', cols:2, images:['img/coreldraw/PRINTING MEDIA/TIME TABLE/time1.jpg','img/coreldraw/PRINTING MEDIA/TIME TABLE/time2.jpg','img/coreldraw/PRINTING MEDIA/TIME TABLE/time3.jpg'] },
        { n:'RECEIPT DESIGN',     c:'#2ec4b6', ratio:'auto', cols:2, images:['img/coreldraw/PRINTING MEDIA/RECEIPT DESIGN/receipt1.jpg','img/coreldraw/PRINTING MEDIA/RECEIPT DESIGN/receipt2.jpg'] }
      ] }
    ] },
  { ab:'Ai',  tool:'Illustrator', c:'#ff9a00', bg:'#330000', lv:'88%', text:'Icons, illustrations and brand identity.',
    folders:[
      { n:'VECTOR',            c:'#ff6b6b', ratio:'auto', images:['img/illustrator/VECTOR/vec1.jpg','img/illustrator/VECTOR/vec2.jpg','img/illustrator/VECTOR/vec3.jpg','img/illustrator/VECTOR/vec4.jpg','img/illustrator/VECTOR/vec5.jpg','img/illustrator/VECTOR/vec6.jpg'] },
      { n:'LOGO',              c:'#ffd93d', ratio:'1/1', images:['img/illustrator/LOGO/logo1.jpg','img/illustrator/LOGO/logo2.jpg','img/illustrator/LOGO/logo3.jpg','img/illustrator/LOGO/logo4.jpg','img/illustrator/LOGO/logo5.jpg','img/illustrator/LOGO/logo6.jpg'] },
      { n:'ICON',              c:'#6bcb77', ratio:'1/1', images:['img/illustrator/ICON/icon1.jpg','img/illustrator/ICON/icon2.jpg','img/illustrator/ICON/icon3.jpg','img/illustrator/ICON/icon4.jpg','img/illustrator/ICON/icon5.jpg'] },
      { n:'BOOK COVER DESIGN', c:'#4d96ff', ratio:'auto', cols:2, images:['img/illustrator/BOOK COVER DESIGN/book1.jpg','img/illustrator/BOOK COVER DESIGN/book2.jpg','img/illustrator/BOOK COVER DESIGN/book3.jpg'] },
      { n:'VISITING CARD',     c:'#a66cff', ratio:'auto', images:['img/illustrator/VISITING CARD/vcard1.jpg','img/illustrator/VISITING CARD/vcard2.jpg','img/illustrator/VISITING CARD/vcard3.jpg'] }
    ] }
];
const DATA = [
  { name:'Work', color:'#e0a238', html: TOOLS.map((d, n) => `
      <div class="tool${d.folders ? ' click' : ''}" ${d.folders ? `data-t="${n}"` : ''} style="--i:${n};--c:${d.c};--bg:${d.bg};--glow:${d.c}88">
        <div class="badge">${d.ab}</div>
        <h4>${d.tool}</h4>
        <p>${d.text}</p>
        <i class="bar"><u style="--lv:${d.lv}"></u></i>
        ${d.folders ? '<span class="open">Open folders →</span>' : ''}
      </div>`).join(''), wide:true },
  { name:'Resume', color:'#3a9aa6', cls:'cv', html:`
    <div class="cv-head">
      <div class="cv-av">OF</div>
      <div><h4>Om Findoliya</h4><small>Graphic Designer</small></div>
    </div>
    <p class="cv-about">Hello! I'm a creative graphic designer passionate about creating unique, modern and eye-catching designs. I love transforming ideas into beautiful visuals through creativity and imagination.</p>
    <blockquote>Creativity is my passion, and design is my language.</blockquote>

    <div class="cv-grid">
      <div>
        <h5>Experience</h5>
        <div class="cv-row"><b>Fresher</b><span>Graphic Design Training</span></div>
        <div class="cv-row"><b>Graphic Design Course</b><span>NCIT Institute</span></div>

        <h5>Education</h5>
        <div class="cv-row"><i>2025 – 26</i><b>12th H.S.C.</b><span>Tapovan School</span></div>
        <div class="cv-row"><i>2023 – 24</i><b>10th S.S.C.</b><span>Tapovan School</span></div>

        <h5>Languages</h5>
        <div class="chips"><u>Gujarati</u><u>Hindi</u><u>English</u></div>
      </div>
      <div>
        <h5>Projects</h5>
        <div class="cv-row"><b>Social Media &amp; Festival Creatives</b><span>Practice designs for festive occasions and promotional themes, focusing on colour, typography and composition.</span></div>
        <div class="cv-row"><b>Packaging &amp; Label Design</b><span>Product packaging layouts, label design and mockup presentation for food and lifestyle products.</span></div>
        <div class="cv-row"><b>Branding &amp; Logo Concepts</b><span>Simple brand identity and logo concepts with attention to visual consistency.</span></div>

        <h5>Skills</h5>
        <div class="chips"><u>Adobe Photoshop</u><u>Adobe Illustrator</u><u>CorelDRAW</u><u>Canva</u><u>Claude AI</u><u>AI Tools</u></div>
      </div>
    </div>
    <a class="cv-dl" href="resume/OM-FINDOLIYA-RESUME.pdf" download>⬇ Download resume (PDF)</a>` },
  { name:'Contact', color:'#4a7fc4', cls:'ct', html:`
    <div class="ct-card">
      <div class="ct-pill ct-name">OM FINDOLIYA</div>
      <div class="ct-title"><span class="ct-c">CONTACT</span><span class="ct-d">DETAILS</span></div>
      <a class="ct-pill ct-row" href="tel:+918401670644">📞 +91 84016 70644</a>
      <a class="ct-pill ct-row" href="mailto:omfindoliya15@gmail.com">✉️ omfindoliya15@gmail.com</a>
      <a class="ct-pill ct-row" href="https://www.google.com/maps/search/A-223+Yogeshwer+Society+Nana+Varachha+Surat" target="_blank" rel="noopener">📍 A-223 Yogeshwer soc. nana varacha<br>surat</a>
      <div class="ct-foot">CONNECT WITH ME!</div>
    </div>` }
];
/* =================================== */

const $ = s => document.querySelector(s);
const TAU = Math.PI * 2, A = 60, B = 36, TW = 7;
const gateT = [3.6, 5.1, 0.7];
let t = 2.6, v = 0, dark = false, sound = false, near = -1, open = false;
const keys = {};

/* ---------- Page 1 -> Page 2 ---------- */
$('#go').onclick = () => {
  $('#start').classList.remove('on'); $('#ride').classList.add('on'); resize();
  sound = true; $('#snd').textContent = '🔊'; $('#tip').classList.add('off');   // sound shuru thi j ON
  ring.load();                                                               // browser ne ring taiyar rakhva kaho
  startMusic();                                                              // background music chalu
};

/* ---------- Cycle ring: chale tyare ane ubhi rahe tyare vage ---------- */
const ring = new Audio('sound/RING.mp3');
ring.preload = 'auto';
ring.volume = .8;
let riding = false, lastRing = 0;
function playRing() {
  if (!sound) return;
  const now = performance.now();
  if (now - lastRing < 700) return;          // bahu jaldi-jaldi vaarvaar na vage
  lastRing = now;
  ring.currentTime = 0;
  ring.play().catch(() => {});
  duckMusic();                                // ring vage tyare music thodu dhimu
}

/* ---------- Background music (khush, halku loop – koi file ni jarur nathi) ---------- */
const MUSIC_VOL = .16;
let music = null;
const hz = n => 440 * Math.pow(2, (n - 69) / 12);          // MIDI note -> frequency
// C – G – Am – F  (har chord 1 bar)
const CHORDS = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]];
// melody: har bar ma 8 notes (0 = chup)
const MELODY = [
  [72, 0, 76, 0, 79, 76, 74, 0], [74, 0, 71, 0, 74, 76, 74, 0],
  [72, 0, 76, 0, 81, 79, 76, 0], [77, 76, 74, 0, 72, 0, 0, 0],
];
function tone(freq, start, dur, vol, type, dest) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(vol, start + Math.min(.03, dur / 4));
  g.gain.exponentialRampToValueAtTime(.0001, start + dur);
  o.connect(g); g.connect(dest); o.start(start); o.stop(start + dur + .05);
}
function hat(start, dest) {
  const len = .05, buf = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = buf; f.type = 'highpass'; f.frequency.value = 7000; g.gain.value = .12;
  s.connect(f); f.connect(g); g.connect(dest); s.start(start);
}
function startMusic() {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  ac.resume && ac.resume();
  if (music) return;
  const master = ac.createGain();
  master.gain.setValueAtTime(0, ac.currentTime);
  master.gain.linearRampToValueAtTime(sound ? MUSIC_VOL : 0, ac.currentTime + 2.5);   // dhire-dhire avaj vadhe
  master.connect(ac.destination);
  const STEP = 60 / 104 / 2;                     // 104 BPM, 8th notes
  let step = 0, next = ac.currentTime + .1;
  music = { master, timer: setInterval(() => {
    while (next < ac.currentTime + .25) {
      const bar = Math.floor(step / 8) % 4, s8 = step % 8, ch = CHORDS[bar];
      if (s8 === 0) ch.slice(1).forEach(n => tone(hz(n), next, STEP * 8, .05, 'triangle', master));  // pad
      if (s8 === 0 || s8 === 4) tone(hz(ch[0]), next, STEP * 3.5, .22, 'sine', master);             // bass
      const m = MELODY[bar][s8];
      if (m) tone(hz(m), next, STEP * 1.8, .09, 'sine', master);                                    // melody
      if (s8 % 2 === 1) hat(next, master);                                                          // halku beat
      step++; next += STEP;
    }
  }, 60) };
}
function setMusic(on) {
  if (!music) return;
  const g = music.master.gain, now = ac.currentTime;
  g.cancelScheduledValues(now); g.setValueAtTime(g.value, now);
  g.linearRampToValueAtTime(on ? MUSIC_VOL : 0, now + .4);
}
function duckMusic() {
  if (!music || !sound) return;
  const g = music.master.gain, now = ac.currentTime;
  g.cancelScheduledValues(now); g.setValueAtTime(g.value, now);
  g.linearRampToValueAtTime(MUSIC_VOL * .3, now + .2);
  g.setValueAtTime(MUSIC_VOL * .3, now + 2.5);
  g.linearRampToValueAtTime(MUSIC_VOL, now + 4);
}
function checkRing() {
  const speed = Math.abs(v);
  if (!riding && speed > .03) { riding = true; }                      // saycal chalu thai (ring nahi)
  else if (riding && speed < .008) { riding = false; playRing(); }    // saycal ubhi rahi
}

/* ---------- Three.js scene ---------- */
const R = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 1, .1, 400);
function resize() {
  const W = innerWidth, H = innerHeight;
  R.setSize(W, H, false); cam.aspect = W / H;
  cam.setViewOffset(W, H, -W * .12, 0, W, H);   // rider sits a bit right, text stays left
  cam.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

const hemi = new THREE.HemisphereLight(0xffffff, 0x6fae56, .6); S.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, .5); sun.position.set(30, 60, 20); S.add(sun);
const mat = c => new THREE.MeshLambertMaterial({ color: c });

// math on the oval track
function frame3(tt) {
  const tx = -Math.sin(tt) * A, tz = Math.cos(tt) * B, l = Math.hypot(tx, tz);
  return { T: new THREE.Vector3(tx / l, 0, tz / l), N: new THREE.Vector3(tz / l, 0, -tx / l) };
}
function pt(tt, o = 0) {
  const f = frame3(tt);
  return new THREE.Vector3(Math.cos(tt) * A, 0, Math.sin(tt) * B).addScaledVector(f.N, o);
}
function strip(o1, o2, y, col) {
  const n = 240, pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const a = pt(i / n * TAU, o1), b = pt(i / n * TAU, o2);
    pos.push(a.x, y, a.z, b.x, y, b.z);
    if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: col, side: THREE.DoubleSide }));
  S.add(m); return m;
}

// ground, infield, track, lanes, fence
const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), mat(0x7fcb62));
ground.rotation.x = -Math.PI / 2; S.add(ground);
const infield = new THREE.Mesh(new THREE.CircleGeometry(1, 64), mat(0xa9e08a));
infield.rotation.x = -Math.PI / 2; infield.scale.set(A - TW / 2, B - TW / 2, 1); infield.position.y = .01; S.add(infield);
strip(-TW / 2, TW / 2, .03, 0xf4a371);
for (let k = 0; k <= 6; k++) { const o = -TW / 2 + k * TW / 6, w = (k === 0 || k === 6) ? .14 : .07; strip(o - w, o + w, .05, 0xffffff); }
strip(TW / 2 + 1.1, TW / 2 + 1.25, .95, 0xffffff);
strip(TW / 2 + 1.1, TW / 2 + 1.25, .55, 0xffffff);
const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(.2, 1.1, .2), mat(0xffffff), 150);
const D = new THREE.Object3D();
for (let i = 0; i < 150; i++) { D.position.copy(pt(i / 150 * TAU, TW / 2 + 1.18)); D.position.y = .55; D.updateMatrix(); posts.setMatrixAt(i, D.matrix); }
S.add(posts);

// hills far away
for (let i = 0; i < 9; i++) {
  const h = new THREE.Mesh(new THREE.SphereGeometry(40, 16, 10), mat(i % 2 ? 0x74c35a : 0x8bd06c)), a = i / 9 * TAU;
  h.position.set(Math.cos(a) * 190, -14, Math.sin(a) * 190); h.scale.y = .55; S.add(h);
}

// trees (instanced)
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const NT = 260;
const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.25, .32, 1.6, 6), mat(0xb4693f), NT);
const cones = new THREE.InstancedMesh(new THREE.ConeGeometry(1.7, 4, 8), mat(0x3fae66), NT);
const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(1.7, 8, 6), mat(0x4cc079), NT);
let nt = 0, nc = 0, nb = 0;
while (nt < NT) {
  const x = (rnd() - .5) * 260, z = (rnd() - .5) * 220;
  if (Math.hypot(x / (A + TW + 6), z / (B + TW + 6)) < 1.1) continue;
  const s = .8 + rnd() * .8;
  D.rotation.set(0, 0, 0); D.scale.set(s, s, s);
  D.position.set(x, .8 * s, z); D.updateMatrix(); trunks.setMatrixAt(nt, D.matrix);
  if (rnd() > .5) { D.position.set(x, 3.4 * s, z); D.updateMatrix(); cones.setMatrixAt(nc++, D.matrix); }
  else { D.position.set(x, 2.8 * s, z); D.updateMatrix(); balls.setMatrixAt(nb++, D.matrix); }
  nt++;
}
cones.count = nc; balls.count = nb; S.add(trunks, cones, balls);
D.scale.set(1, 1, 1);

// gates with banners
const bannerTex = [], banners = [], cta = [], ctaTex = [];
function paintCta(i) {
  const c = ctaTex[i].image, x = c.getContext('2d'), col = DATA[i].color;
  x.clearRect(0, 0, 512, 256);
  x.beginPath(); x.roundRect ? x.roundRect(40, 10, 432, 104, 52) : x.rect(40, 10, 432, 104);
  x.fillStyle = '#fff'; x.fill(); x.lineWidth = 8; x.strokeStyle = col; x.stroke();
  x.fillStyle = '#2b2b2b'; x.font = '58px Chewy, "Comic Sans MS", cursive'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('Click here', 256, 64);
  x.beginPath(); x.moveTo(232, 126); x.lineTo(280, 126); x.lineTo(280, 184); x.lineTo(316, 184); x.lineTo(256, 246); x.lineTo(196, 184); x.lineTo(232, 184); x.closePath();
  x.fillStyle = col; x.fill(); x.lineWidth = 8; x.strokeStyle = '#fff'; x.lineJoin = 'round'; x.stroke();
  ctaTex[i].needsUpdate = true;
}
function paintBanner(i) {
  const c = bannerTex[i].image, x = c.getContext('2d');
  x.fillStyle = DATA[i].color; x.fillRect(0, 0, 512, 128);
  x.fillStyle = '#fff'; x.font = '64px Chewy, "Comic Sans MS", cursive'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(DATA[i].name, 256, 68); bannerTex[i].needsUpdate = true;
}
gateT.forEach((g, i) => {
  const grp = new THREE.Group(), f = frame3(g);
  grp.position.copy(pt(g, 0)); grp.rotation.y = Math.atan2(f.T.x, f.T.z);
  [-1, 1].forEach(s => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, 7, 8), mat(0xf2f2f2)); p.position.set(s * (TW / 2 + .8), 3.5, 0); grp.add(p);
    const b = new THREE.Mesh(new THREE.SphereGeometry(.45, 10, 8), mat(0xb9d4f0)); b.position.set(s * (TW / 2 + .8), 7.1, 0); grp.add(b);
  });
  const cv2 = document.createElement('canvas'); cv2.width = 512; cv2.height = 128;
  bannerTex[i] = new THREE.CanvasTexture(cv2); paintBanner(i);
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(TW + 1.6, 1.9), new THREE.MeshBasicMaterial({ map: bannerTex[i], side: THREE.DoubleSide }));
  ban.position.set(0, 5.9, 0); ban.rotation.y = Math.PI; ban.userData.i = i; banners.push(ban); grp.add(ban);
  const cc = document.createElement('canvas'); cc.width = 512; cc.height = 256;
  ctaTex[i] = new THREE.CanvasTexture(cc); paintCta(i);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ctaTex[i], transparent: true, opacity: 0 }));
  sp.scale.set(5.2, 2.6, 1); sp.position.set(0, 9.4, 0); sp.visible = false; sp.userData.i = i;
  grp.add(sp); cta[i] = sp; banners.push(sp);
  S.add(grp);
});
document.fonts && document.fonts.load('64px Chewy').then(() => gateT.forEach((_, i) => { paintBanner(i); paintCta(i); }));

// rider on bike
const rider = new THREE.Group(), bike = new THREE.Group(); rider.add(bike);
const wheels = [1, -1].map(s => {
  const w = new THREE.Mesh(new THREE.TorusGeometry(.5, .07, 6, 18), mat(0x2b2b2b));
  w.rotation.y = Math.PI / 2; w.position.set(0, .55, s * .9);
  const sp = new THREE.Mesh(new THREE.BoxGeometry(.05, .95, .05), mat(0x555555)); w.add(sp); bike.add(w); return w;
});
const add = (geo, c, x, y, z) => { const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); bike.add(m); return m; };
add(new THREE.BoxGeometry(.08, .08, 1.8), 0x333333, 0, .85, 0);
add(new THREE.BoxGeometry(.7, .06, .06), 0x333333, 0, 1.15, .8);
add(new THREE.BoxGeometry(.5, .85, .4), 0xe8c04a, 0, 1.6, -.05);
add(new THREE.BoxGeometry(.42, .6, .22), 0x2f8f58, 0, 1.6, -.4);
add(new THREE.SphereGeometry(.26, 10, 8), 0xf2b38a, 0, 2.28, 0);
add(new THREE.SphereGeometry(.31, 10, 8, 0, TAU, 0, Math.PI / 2), 0xf26b3a, 0, 2.34, 0);
const blob = new THREE.Mesh(new THREE.CircleGeometry(1, 16), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .18 }));
blob.rotation.x = -Math.PI / 2; blob.scale.set(.8, 1.6, 1); blob.position.y = .06; rider.add(blob);
S.add(rider);

/* ---------- Theme ---------- */
function theme() {
  S.background = new THREE.Color(dark ? 0x0e1c33 : 0xa9d8ff);
  S.fog = new THREE.Fog(dark ? 0x0e1c33 : 0xa9d8ff, 60, 230);
  ground.material.color.set(dark ? 0x24593f : 0x7fcb62);
  hemi.intensity = dark ? .35 : .6; sun.intensity = dark ? .2 : .5;
}
theme();
$('#theme').onclick = () => { dark = !dark; document.body.classList.toggle('dark', dark); $('#theme').textContent = dark ? '☀️' : '🌙'; theme(); };

/* ---------- Input ---------- */
addEventListener('keydown', e => {
  const k = e.key.toLowerCase(); keys[k] = true;
  if (['arrowup', 'arrowdown', ' '].includes(k)) e.preventDefault();
  if (k === 'e') bell();
  if (k === ' ' && near > -1) show(near);
  if (k === 'escape') { if (lbOpen) lbClose(); else hide(); }
  if (lbOpen && k === 'arrowright') lbStep(1);
  if (lbOpen && k === 'arrowleft') lbStep(-1);
});
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

// SCROLL = ride (mouse wheel / trackpad)
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
addEventListener('wheel', e => {
  if (!$('#ride').classList.contains('on') || open) return;
  e.preventDefault(); v = clamp(v + e.deltaY * .0005, -.35, .6);
}, { passive: false });
// swipe up/down on phone
let ty0 = 0;
addEventListener('touchstart', e => { ty0 = e.touches[0].clientY; }, { passive: true });
addEventListener('touchmove', e => {
  if (!$('#ride').classList.contains('on') || open || e.target.closest('.panel,kbd,.dock')) return;
  const y = e.touches[0].clientY; v = clamp(v + (ty0 - y) * .004, -.35, .6); ty0 = y;
}, { passive: true });

// hide the scroll cue after the first ride input
const hideCue = () => { const c = $('#scrollcue'); if (c) c.classList.add('gone'); };
addEventListener('wheel', hideCue, { once: true, passive: true });
addEventListener('touchmove', hideCue, { once: true, passive: true });
addEventListener('keydown', e => { if (['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase())) hideCue(); });

/* ---------- Panel ---------- */
function show(i) {
  open = true; $('#pt').textContent = DATA[i].name;
  $('#pb').innerHTML = DATA[i].wide ? `<div class="tools">${DATA[i].html}</div>` : DATA[i].html;
  $('#panel').classList.toggle('wide', !!DATA[i].wide); $('#panel').classList.toggle('cv', DATA[i].cls === 'cv'); $('#panel').classList.toggle('ct', DATA[i].cls === 'ct'); $('#panel').hidden = false;
}
function hide() { open = false; $('#panel').hidden = true; }
$('#close').onclick = hide;
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const i = +b.dataset.go; t = gateT[i] - .1; v = 0; show(i); });

/* ---------- Sound ---------- */
let ac;
function bell() {
  if (!sound) return;
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  [1568, 2093].forEach((f, i) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = f; o.connect(g); g.connect(ac.destination);
    g.gain.setValueAtTime(.25, ac.currentTime + i * .12);
    g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + i * .12 + .5);
    o.start(ac.currentTime + i * .12); o.stop(ac.currentTime + i * .12 + .55);
  });
}
$('#snd').onclick = () => {
  sound = !sound; $('#snd').textContent = sound ? '🔊' : '🔇'; $('#tip').classList.add('off');
  if (sound) startMusic(); else ring.pause();
  setMusic(sound);
};

/* ---------- Loop ---------- */
let last = performance.now();
const camPos = new THREE.Vector3(), look = new THREE.Vector3();
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if ($('#ride').classList.contains('on')) {
    const fwd = keys.w || keys.arrowup, back = keys.s || keys.arrowdown, max = keys.shift ? .45 : .22;
    if (fwd && !open) v += (max - v) * 2 * dt;
    else if (back && !open) v += (-.15 - v) * 2 * dt;
    else v *= Math.pow(.15, dt);
    t = (t + v * dt + TAU) % TAU;
    checkRing();

    const p = pt(t, 0), f = frame3(t);
    rider.position.copy(p); rider.rotation.y = Math.atan2(f.T.x, f.T.z) + (v < -.01 ? Math.PI : 0);
    wheels.forEach(w => w.rotation.z -= v * 90 * dt);
    bike.position.y = Math.sin(now * .012) * .03 * Math.min(1, Math.abs(v) * 6);

    const want = p.clone().addScaledVector(f.T, -9.5).addScaledVector(f.N, 1.2); want.y = 4.6;
    camPos.copy(want); cam.position.lerp(camPos, 1 - Math.pow(.0005, dt));
    look.copy(p).addScaledVector(f.T, 6); look.y = 1.4; cam.lookAt(look);

    near = -1;
    gateT.forEach((g, i) => {
      const d = Math.abs(((t - g + Math.PI * 3) % TAU) - Math.PI);   // distance from this gate (radians)
      if (d < .12) near = i;
      const s = cta[i], want = (d < .35 && !open) ? 1 : 0;
      s.material.opacity += (want - s.material.opacity) * Math.min(1, dt * 6);
      s.visible = s.material.opacity > .02;
      const bob = Math.sin(now * .007);
      s.position.y = 9.4 + bob * .4; s.scale.set(5.2 * (1 + bob * .04), 2.6 * (1 + bob * .04), 1);
    });
    const h = $('#hint'), on = near > -1 && !open;
    h.textContent = on ? `Press Space to open ${DATA[near].name}` : '';
    h.classList.toggle('show', on);
    R.render(S, cam);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------- On-screen key buttons (mouse + touch) ---------- */
const fire = (type, k) => dispatchEvent(new KeyboardEvent(type, { key: k }));
document.querySelectorAll('kbd[data-k]').forEach(el => {
  const k = el.dataset.k, up = () => fire('keyup', k);
  el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture?.(e.pointerId); fire('keydown', k); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => el.addEventListener(ev, up));
});
const mark = (e, on) => document.querySelectorAll('kbd[data-k]').forEach(el => { if (el.dataset.k === e.key.toLowerCase()) el.classList.toggle('on', on); });
addEventListener('keydown', e => mark(e, true));
addEventListener('keyup', e => mark(e, false));

/* ---------- Click / tap a banner to open it ---------- */
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
function hitBanner(e) {
  mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(mouse, cam);
  const h = ray.intersectObjects(banners.filter(b => b.visible && b.material.opacity > .3))[0]; return h ? h.object.userData.i : -1;
}
R.domElement.addEventListener('click', e => { const i = hitBanner(e); if (i > -1 && !open) show(i); });
R.domElement.addEventListener('pointermove', e => { R.domElement.style.cursor = hitBanner(e) > -1 ? 'pointer' : 'default'; });

/* ---------- Work: tools -> folders -> (sub-folders) -> gallery ---------- */
const pb = $('#pb'); let cur = 0, curF = 0, curS = -1;
const folderOf = () => { const f = TOOLS[cur].folders[curF]; return curS > -1 ? f.folders[curS] : f; };
const folderTiles = (list, attr) => list.map((f, k) => `<button class="folder" ${attr}="${k}" style="--i:${k};--c:${f.c}">
      <span class="fi"><b class="fk"></b><b class="paper"></b><b class="front"></b></span><em>${f.n}</em></button>`).join('');
function viewTools() { cur = 0; curF = 0; curS = -1; $('#pt').textContent = 'Work'; pb.innerHTML = `<div class="tools">${DATA[0].html}</div>`; }
function viewFolders(n) {
  cur = n; curS = -1; const d = TOOLS[n]; $('#pt').textContent = d.tool;
  pb.innerHTML = `<button class="back" data-back="tools">← Back</button><div class="folders">${folderTiles(d.folders, 'data-f')}</div>`;
}
function renderGallery(f, backAttr, backLabel) {
  $('#pt').textContent = f.n;
  const tiles = f.images.length
    ? f.images.map((src, i) => `<div class="gal img" data-img="${i}" style="--i:${i};--ar:${f.ratio || '4/5'}"><img src="${src}" alt="${f.n} ${i + 1}" loading="lazy" onerror="this.parentNode.classList.add('missing');this.parentNode.textContent='Photo not found: ${src}'"></div>`)
    : Array.from({ length: 6 }, (_, i) => `<div class="gal soon" style="--i:${i}">Your design here</div>`);
  pb.innerHTML = `<button class="back" data-back="${backAttr}">${backLabel}</button><div class="gallery"${f.cols ? ` style="--cols:${f.cols}"` : ''}>${tiles.join('')}</div>`;
}
function viewGallery(n, k) {
  cur = n; curF = k; curS = -1; const f = TOOLS[n].folders[k];
  if (f.folders) {                       // folder that holds more folders (e.g. PRINTING MEDIA)
    $('#pt').textContent = f.n;
    pb.innerHTML = `<button class="back" data-back="folders">← Folders</button><div class="folders">${folderTiles(f.folders, 'data-s')}</div>`;
  } else renderGallery(f, 'folders', '← Folders');
}
function viewSubGallery(s) { curS = s; renderGallery(folderOf(), 'sub', '← ' + TOOLS[cur].folders[curF].n); }
pb.addEventListener('click', e => {
  const g = e.target.closest('[data-img]'); if (g) { lbShow(+g.dataset.img); return; }
  const el = e.target.closest('[data-t],[data-f],[data-s],[data-back]'); if (!el) return;
  if (el.dataset.back === 'tools') viewTools();
  else if (el.dataset.back === 'folders') viewFolders(cur);
  else if (el.dataset.back === 'sub') viewGallery(cur, curF);
  else if (el.dataset.s !== undefined) viewSubGallery(+el.dataset.s);
  else if (el.dataset.f !== undefined) viewGallery(cur, +el.dataset.f);
  else if (el.dataset.t !== undefined && TOOLS[+el.dataset.t].folders) viewFolders(+el.dataset.t);
});

/* ---------- Lightbox: click a poster to see it big ---------- */
let lbOpen = false, lbI = 0;
const lb = document.createElement('div');
lb.id = 'lb'; lb.hidden = true;
lb.innerHTML = '<button class="lbn l" aria-label="Previous"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><img alt=""><button class="lbn r" aria-label="Next"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><button class="lbx" aria-label="Close"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
document.body.appendChild(lb);
const lbImg = lb.querySelector('img');
let lbTimer;
function lbShow(i, dir = 0) {
  clearTimeout(lbTimer); lb.classList.remove('closing');
  const list = folderOf().images; lbI = (i + list.length) % list.length;
  const first = lb.hidden;
  lbImg.className = ''; lbImg.style.setProperty('--dx', dir); lbImg.src = list[lbI]; void lbImg.offsetWidth;
  lbImg.classList.add(first || !dir ? 'in' : 'slide');
  if (first) { lb.classList.remove('opening'); void lb.offsetWidth; lb.classList.add('opening'); }
  lb.hidden = false; lbOpen = true;
}
function lbClose() {
  if (!lbOpen) return; lbOpen = false; lb.classList.add('closing');
  lbTimer = setTimeout(() => { lb.hidden = true; lb.classList.remove('closing', 'opening'); }, 260);
}
function lbStep(d) { lbShow(lbI + d, d); }
lb.addEventListener('click', e => {
  if (e.target.classList.contains('l')) lbStep(-1);
  else if (e.target.classList.contains('r')) lbStep(1);
  else if (e.target !== lbImg) lbClose();
});
