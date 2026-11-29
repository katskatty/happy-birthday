/* ===================== PASSWORD / LOCK SCREEN ===================== */
const PASSWORD = 'sayang';

function checkPassword() {
  const raw = document.getElementById('lockInput').value;
  const input = raw.trim().toLowerCase();
  const error = document.getElementById('lockError');

  if (input === PASSWORD) {
    unlockSite();
  } else {
    error.textContent = '❌ Kata sandi salah!'
  }
}

document.addEventListener('DOMContentLoaded', function() {
  var inp = document.getElementById('lockInput');
  if (inp) {
    inp.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') checkPassword();
    });
  }
});

// Add shake keyframe dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20% { transform: translateX(-10px); }
  40% { transform: translateX(10px); }
  60% { transform: translateX(-8px); }
  80% { transform: translateX(8px); }
}`;
document.head.appendChild(shakeStyle);

function unlockSite() {
  const lock = document.getElementById('lockScreen');
  const main = document.getElementById('mainContent');
  lock.style.transition = 'opacity 0.8s, transform 0.8s';
  lock.style.opacity = '0';
  lock.style.transform = 'scale(1.1)';

  // Mulai musik langsung saat user klik — ini pasti diizinkan browser
  const audio = document.getElementById('bgMusic');
  audio.volume = 0.5;
  audio.play().then(() => {
    musicPlaying = true;
    updateMusicUI();
  }).catch(err => console.log('Audio error:', err));

  setTimeout(() => {
    lock.classList.add('hidden');
    main.classList.remove('hidden');
    initSite();
  }, 800);
}

/* ===================== LOCK SCREEN BALLOONS ===================== */
const lockBalloonEmojis = ['🎈','🎀','💕','✨','🌸','🎊','💝','⭐'];
const lockBalloonContainer = document.getElementById('lockBalloons');
for (let i = 0; i < 20; i++) {
  createLockBalloon();
}
function createLockBalloon() {
  const b = document.createElement('div');
  b.className = 'lock-balloon';
  b.textContent = lockBalloonEmojis[Math.floor(Math.random() * lockBalloonEmojis.length)];
  b.style.left = Math.random() * 100 + 'vw';
  b.style.animationDuration = (8 + Math.random() * 10) + 's';
  b.style.animationDelay = (Math.random() * 15) + 's';
  b.style.fontSize = (1.5 + Math.random() * 2) + 'rem';
  lockBalloonContainer.appendChild(b);
}

/* ===================== INIT SITE ===================== */
function initSite() {
  generateBalloons();
  startConfetti();
  initGallery();
  initCake();
}

/* ===================== FLOATING BALLOONS ===================== */
const balloonEmojis = ['🎈','🎀','🎊','💕','✨','🌸','💝','⭐','🌟','🎉','🌺','💫','🎏','🎐','🎆'];

function generateBalloons() {
  const container = document.getElementById('balloonsContainer');
  for (let i = 0; i < 35; i++) {
    spawnBalloon(container, true);
  }
  setInterval(() => spawnBalloon(container, false), 1200);
}

function spawnBalloon(container, initial = false) {
  const b = document.createElement('div');
  b.className = 'balloon';
  b.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
  b.style.left = Math.random() * 100 + 'vw';
  const dur = 10 + Math.random() * 15;
  b.style.animationDuration = dur + 's';
  b.style.animationDelay = initial ? (-Math.random() * dur) + 's' : '0s';
  b.style.fontSize = (2 + Math.random() * 2.5) + 'rem';
  b.style.opacity = 0.7 + Math.random() * 0.3;
  container.appendChild(b);
  setTimeout(() => b.remove(), (dur + 2) * 1000);
}

/* ===================== CONFETTI ===================== */
const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas.getContext('2d');
let confettiPieces = [];
let confettiRunning = false;

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const confettiColors = ['#ff6eb4','#c77dff','#ffd700','#ff9f43','#48dbfb','#ff4757','#2ed573','#eccc68'];

function createConfettiPiece() {
  return {
    x: Math.random() * confettiCanvas.width,
    y: -20,
    vx: (Math.random() - 0.5) * 4,
    vy: 2 + Math.random() * 4,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.2,
    w: 8 + Math.random() * 12,
    h: 4 + Math.random() * 6,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    shape: Math.random() > 0.5 ? 'rect' : 'circle',
    alpha: 1,
    life: 1,
  };
}

function startConfetti() {
  confettiRunning = true;
  for (let i = 0; i < 120; i++) {
    const p = createConfettiPiece();
    p.y = Math.random() * confettiCanvas.height;
    confettiPieces.push(p);
  }
  animateConfetti();
  setInterval(() => {
    if (confettiPieces.length < 200) {
      for (let i = 0; i < 5; i++) confettiPieces.push(createConfettiPiece());
    }
  }, 300);
}

function burstConfetti(count = 80) {
  for (let i = 0; i < count; i++) {
    const p = createConfettiPiece();
    p.x = confettiCanvas.width / 2;
    p.y = confettiCanvas.height / 2;
    p.vx = (Math.random() - 0.5) * 14;
    p.vy = -10 + Math.random() * 8;
    confettiPieces.push(p);
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.08;
    p.angle += p.spin;
    p.vx *= 0.99;
    if (p.y > confettiCanvas.height + 20) {
      confettiPieces.splice(i, 1);
      return;
    }
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    if (p.shape === 'rect') {
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });
  if (confettiRunning) requestAnimationFrame(animateConfetti);
}

/* ===================== CAKE & CANDLES ===================== */
let blownCount = 0;
const totalCandles = 5;
let allBlown = false;

function initCake() {
  const candles = document.querySelectorAll('.candle');
  candles.forEach((c, i) => {
    c.addEventListener('click', () => blowCandle(i));
  });
}

function blowCandle(id) {
  const flame = document.getElementById('flame' + id);
  if (!flame || flame.classList.contains('blown')) return;
  flame.classList.add('blown');
  blownCount++;
  updateCandleCount();
  if (blownCount === totalCandles) onAllBlown();
}

function blowAllCandles() {
  for (let i = 0; i < totalCandles; i++) {
    setTimeout(() => blowCandle(i), i * 150);
  }
}

function updateCandleCount() {
  const remaining = totalCandles - blownCount;
  document.getElementById('candleCount').textContent = remaining;
  if (remaining === 0) {
    document.getElementById('blowHint').textContent = '🌟 Semua lilin sudah ditiup!';
    document.getElementById('blowBtn').disabled = true;
  }
}

function onAllBlown() {
  if (allBlown) return;
  allBlown = true;
  document.getElementById('wishPopup').classList.remove('hidden');
  burstConfetti(150);
  setTimeout(() => burstConfetti(100), 600);
  setTimeout(() => burstConfetti(80), 1200);
}

/* ===================== GALLERY ===================== */
const galleryData = [
  { img: 'photos/foto1.png',
    title: 'Momen Berkesan ⛰️⛰️⛰️',
    desc: 'Soalnya ini pertama kalinya kamu ke gunung, padahal malamnya masih demam... Dan aku dapat oleh-oleh pemandangan, YEAYYY...'
  },
  { img: 'photos/foto2.png',
    title: 'Game Seru 🎮🎮🎮',
    desc: 'Aku kalah di game ini, tapi kamu mau temenin aku untuk oncam sama-sama, bisa jadi ini kali pertama kamu liat aku secara langsung...'
  },
  { img: 'photos/foto3.png',
    title: 'Air Terjun 🏞️🏞️🏞️',
    desc: 'Momen saat pertama kali kamu ke air terjun, jadi kamu berkesan juga, tapi kita belum saling kenal saat ituu...'
  },
  { img: 'photos/foto4.jpeg',
    title: 'Game Seruuu 🤭🤭🤭',
    desc: 'Ini waktu kamu gendong akuu, hehehhe... Aku baru pulang kerja, capee bangett, tapi pengen main roblox, terus kamu mau gendong dehh...'
  },
  { img: 'photos/foto5.png',
    title: 'Belajar Bahasa 📖📖📖',
    desc: 'Kita belajar bahasa bareng dan asli itu aku suka banget, cuma kita udah gak pernah lagiii...'
  },
  { img: 'photos/foto6.png',
    title: 'Menanti Jawaban 😋😋😋',
    desc: 'Waktu itu, aku rasa kamu deg-degan karena nunggu jawaban akuu dan endingnnya bikiiin kamu nangiss...'
  },
  { img: 'photos/foto7.png',
    title: 'Nobar Pertama 🎬🎬🎬',
    desc: 'Ini film pertama kita kalo aku gak salahh... hihihi, senang bisaa lebih sering nonton bareng sekarang...'
  },
  { img: 'photos/foto8.jpeg',
    title: 'Jarang Mulus 🤭🤭🤭',
    desc: 'Aku kasih judul jarang mulus, karena emang sejarang itu kamu pap tanpa kumiss... Dan aku lebih suka yang tanpa kumis ginii, ganteng hihi...'
  },
  { img: 'photos/foto9.png',
    title: 'Momen Bahagia 💕💕💕',
    desc: 'Aku suka bangett momen-momen duluu, waktuu awal-awal kamu mulai deketin akuu... Rasaanyaa maniss bangett...'
  },
  { img: 'photos/foto10.jpeg',
    title: 'Iseng Pertama Kamu 👀👀👀',
    desc: 'Kamu iseng bangettt ihhh, bilang tangannya sakit, aku kan panikk, terus aku jadi senyum-senyum sendiri di rest area, tapi akuu senanggg... hihihi'
  },
  { img: 'photos/foto11.png',
    title: 'Belajar Bareng 📖📖📖',
    desc: 'Ini kita belajar bareng, akuuu sukaa bangetttt, apalagi kalo habis itu kita sama-sama sharing kayak habis ngerjain apa gituu... Kita jarang banget ceritaa.. :))'
  },
  { img: 'photos/foto12.jpeg',
    title: 'Momen Terbaikk ✨🎉✨',
    desc: 'Aku senang banget kamu keterima asah, tapi ternyataa setelah ituu asah jadi saingan akuuu, mueheheheehe... Di balik itu, aku senang dan bangga banget sama kamu bisa bagi waktu sedemikiannya...'
  },
  { img: 'photos/foto13.jpeg',
    title: 'Boneka Aku 🧸🧸🧸',
    desc: 'Aku suka bonekaa iniii, akuu mauu tapii gak mau ambill punya kamu, tapi kalo kamu kasih aku terimaa.. heheheee Tapi aku dapat penggantinya kann, boneka kuning besar ituu...'
  },
  { img: 'photos/foto14.jpeg',
    title: 'Coding Versi Kamu 🐾🐾🐾',
    desc: 'Ini pas kamu kasih jawaban lagi, aku pengen liat pas buat ultah aku bts-nya, ehhh kamu gak ingettt.. Ini nnti aku kasih liat bts aku yahhh...'
  },
  { img: 'photos/foto15.jpeg',
    title: 'Baikan Tergong sihh 🫣🫣🫣',
    desc: 'Gak tau sebanyak apa kita udah saling marahan terus baikan lagi, tapi sejauh ini maaksihhh banyakk karena kamu udah mau terus untuk memperbaikii hubungan iniii, makasii udah samaa-samaa mau saling belajar dan memahami...'
  },
  { img: 'photos/foto16.png',
    title: 'Finally ✨🎉✨',
    desc: 'Setelah sekian lama, akhirnya aku bisa juga nemenin kamu nugasss, muehehehe... Aku senang kalo dilibatkan dalam kegiatan kamu, gak harus ikut sih, tapi setidaknya kamu kasih tau hal yang udah kamu lalui, sesimple, "tadi seru banget meetingnya" gituu...'
  },
  { img: 'photos/foto17.gif',
    title: 'Hari Special 💖💖💖',
    desc: 'Kamu dikelilingi orang-orang yang sayang kamu, HAPPY BIRTHDAY MY BYYY...'
  },
];

let currentPhotoIndex = 0;

function initGallery() {
  const grid = document.getElementById('galleryGrid');
  galleryData.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'gallery-item';
    el.style.animationDelay = (i * 0.1) + 's';
    el.innerHTML = `
      <div class="gallery-photo-wrap">
        <img class="gallery-photo" src="${item.img}" alt="${item.title}"
          onerror="this.parentElement.innerHTML='<div class=gallery-emoji-photo>📷</div>'" />
      </div>
      <div class="gallery-caption">
        <strong>${item.title}</strong>
        ${item.desc}
      </div>
      <div class="gallery-overlay"><span>Klik untuk perbesar 🔍</span></div>
    `;
    el.addEventListener('click', () => openLightbox(i));
    grid.appendChild(el);
  });

  // Tengahkan item terakhir kalau sendirian di baris
  centerLastItem(grid);
  window.addEventListener('resize', () => centerLastItem(grid));
}

function centerLastItem(grid) {
  const items = grid.querySelectorAll('.gallery-item');
  if (items.length === 0) return;
  const last = items[items.length - 1];

  // Reset dulu
  last.style.gridColumn = '';
  last.style.justifySelf = '';

  // Hitung berapa kolom yang muat
  const gridWidth = grid.offsetWidth;
  const itemWidth = items[0].offsetWidth;
  const gap = 20;
  const cols = Math.floor((gridWidth + gap) / (itemWidth + gap));

  // Kalau item terakhir sendirian di barisnya
  if (items.length % cols !== 0) {
    last.style.gridColumn = '1 / -1';
    last.style.justifySelf = 'center';
    last.style.width = itemWidth + 'px';
  }
}

function openLightbox(index) {
  currentPhotoIndex = index;
  const item = galleryData[index];
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const title = document.getElementById('lightboxTitle');
  const cap = document.getElementById('lightboxCaption');
  const counter = document.getElementById('lightboxCounter');
  img.src = item.img;
  img.alt = item.title;
  title.textContent = item.title;
  cap.textContent = item.desc;
  counter.textContent = (index + 1) + ' / ' + galleryData.length;
  lb.classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
}

function prevPhoto() {
  currentPhotoIndex = (currentPhotoIndex - 1 + galleryData.length) % galleryData.length;
  openLightbox(currentPhotoIndex);
}

function nextPhoto() {
  currentPhotoIndex = (currentPhotoIndex + 1) % galleryData.length;
  openLightbox(currentPhotoIndex);
}

document.addEventListener('keydown', e => {
  if (document.getElementById('lightbox').classList.contains('hidden')) return;
  if (e.key === 'ArrowLeft') prevPhoto();
  if (e.key === 'ArrowRight') nextPhoto();
  if (e.key === 'Escape') closeLightbox();
});

/* ===================== GIFT BOX ===================== */
let giftOpened = false;

function openGift() {
  if (giftOpened) return;
  giftOpened = true;

  const box = document.getElementById('giftBox');
  box.classList.add('opened');

  const burst = document.getElementById('flowersBurst');
  burst.classList.remove('hidden');
  const flowers = ['🌸','🌺','🌼','🌻','🌹','🌷','💐','🌸','🌺','🌼','💮','🏵️','🌸','🌺'];
  for (let i = 0; i < flowers.length; i++) {
    const f = document.createElement('div');
    f.className = 'flower-particle';
    f.textContent = flowers[i];
    const angle = (i / flowers.length) * Math.PI * 2;
    const dist = 80 + Math.random() * 100;
    const tx = Math.cos(angle) * dist + 'px';
    const ty = Math.sin(angle) * dist - 60 + 'px';
    f.style.setProperty('--tx', tx);
    f.style.setProperty('--ty', ty);
    f.style.animationDelay = (Math.random() * 0.3) + 's';
    burst.appendChild(f);
  }

  setTimeout(() => {
    document.getElementById('giftMessage').classList.remove('hidden');
    burstConfetti(120);
    setTimeout(() => burstConfetti(80), 500);
  }, 1000);

  document.querySelector('.gift-click-hint').style.display = 'none';
  box.style.cursor = 'default';
}

/* ===================== MUSIC PLAYER ===================== */
const audio = document.getElementById('bgMusic');
let musicPlaying = false;

function toggleMusic() {
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
  } else {
    audio.play();
    musicPlaying = true;
  }
  updateMusicUI();
}

function updateMusicUI() {
  const btn = document.getElementById('musicToggle');
  const disc = document.getElementById('musicDisc');
  const status = document.getElementById('musicStatus');
  if (musicPlaying) {
    btn.textContent = '⏸';
    disc.classList.add('playing');
    status.textContent = '♫ Playing';
  } else {
    btn.textContent = '▶';
    disc.classList.remove('playing');
    status.textContent = '▶ Play';
  }
}

/* ===================== SPARKLE CURSOR ===================== */
document.addEventListener('mousemove', (e) => {
  if (!document.getElementById('mainContent') || document.getElementById('mainContent').classList.contains('hidden')) return;
  if (Math.random() > 0.85) {
    createSparkle(e.clientX, e.clientY);
  }
});

function createSparkle(x, y) {
  const sparkle = document.createElement('div');
  const emojis = ['✨','⭐','💫','🌟','✦'];
  sparkle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  sparkle.style.cssText = `
    position: fixed;
    left: ${x - 10}px;
    top: ${y - 10}px;
    font-size: ${10 + Math.random() * 14}px;
    pointer-events: none;
    z-index: 9000;
    animation: sparkleAnim 0.8s ease forwards;
  `;
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 800);
}

const sparkleCSS = document.createElement('style');
sparkleCSS.textContent = `
@keyframes sparkleAnim {
  0%   { transform: translateY(0) scale(1);    opacity: 1; }
  100% { transform: translateY(-30px) scale(0); opacity: 0; }
}`;
document.head.appendChild(sparkleCSS);
