// ═══════════════════════════════════════════════
//  PRAKASHA VIMARSHA · App Engine
// ═══════════════════════════════════════════════

// Merge all card categories into one master array
const ALL_CARDS = [...PLANETS, ...SIGNS, ...HOUSES, ...NAKSHATRAS];

// ── State ──
let currentIdx = 0;
let currentView = 'deck';
let selectedCards = [];
let spreadMode = null;

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  generateStars();
  buildDeckView();
  buildNavSelect();
  showView('deck');
  setupKeyboard();
  setupIlluminate();
});

// ── Stars ──
function generateStars() {
  const el = document.getElementById('stars');
  if (!el) return;
  let html = '';
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const s = Math.random() * 2 + 0.5;
    const d = (Math.random() * 4 + 2).toFixed(1);
    const op = (Math.random() * 0.5 + 0.15).toFixed(2);
    const delay = (Math.random() * 5).toFixed(1);
    html += `<div class="star" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;--d:${d}s;--op:${op};animation-delay:${delay}s"></div>`;
  }
  el.innerHTML = html;
}

// ── View switching ──
function showView(name) {
  currentView = name;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.hbtn').forEach(b => b.classList.remove('active'));
  const view = document.getElementById(`view-${name}`);
  if (view) view.classList.add('active');
  const btn = document.getElementById(`btn-${name}`);
  if (btn) btn.classList.add('active');
  if (name === 'card') renderCard(currentIdx);
  if (name === 'spread') renderSpread();
}

// ── DECK VIEW ──
function buildDeckView() {
  const categories = [
    { key: 'planet', label: 'Navagraha · Nine Planets', cards: PLANETS },
    { key: 'sign',   label: 'Rashi · Twelve Signs',    cards: SIGNS },
    { key: 'house',  label: 'Bhava · Twelve Houses',   cards: HOUSES },
    { key: 'nakshatra', label: 'Nakshatra · Twenty-Seven Lunar Mansions', cards: NAKSHATRAS }
  ];

  const deck = document.getElementById('deck-grid');
  if (!deck) return;
  deck.innerHTML = '';

  categories.forEach(cat => {
    const sec = document.createElement('div');
    sec.className = 'cat-section';
    sec.innerHTML = `<div class="cat-header"><span>${cat.label}</span></div>`;
    const grid = document.createElement('div');
    grid.className = 'cards-grid';

    cat.cards.forEach(card => {
      const el = document.createElement('div');
      el.className = 'mini-card';
      el.dataset.id = card.id;

      const hasImage = !card.image.includes('placeholder') &&
                       card.image !== '' &&
                       !card.image.includes('undefined');

      if (hasImage) {
        el.innerHTML = `
          <img src="${card.image}" alt="${card.name}" loading="lazy"
               onerror="this.parentElement.classList.add('img-err')">
          <div class="mini-overlay">
            <span class="mini-name">${card.name}</span>
            <span class="mini-title">${card.title}</span>
          </div>
          <div class="select-check">✓</div>`;
      } else {
        el.classList.add('placeholder');
        el.innerHTML = `
          <div class="ph-inner">
            <span class="ph-num">${card.numeral}</span>
            <span class="ph-name">${card.name}<br><em style="font-size:10px;color:var(--gold)">${card.title}</em></span>
            <span class="ph-soon">Coming Soon</span>
          </div>`;
      }

      el.addEventListener('click', () => {
        if (selectedCards.length > 0) {
          toggleSelect(card.id, el);
        } else {
          openCard(card.id);
        }
      });
      el.addEventListener('contextmenu', e => {
        e.preventDefault();
        toggleSelect(card.id, el);
      });

      grid.appendChild(el);
    });

    sec.appendChild(grid);
    deck.appendChild(sec);
  });
}

function openCard(id) {
  const idx = ALL_CARDS.findIndex(c => c.id === id);
  if (idx === -1) return;
  currentIdx = idx;
  showView('card');
}

function toggleSelect(id, el) {
  const idx = selectedCards.indexOf(id);
  if (idx === -1) {
    selectedCards.push(id);
    el.classList.add('selected');
  } else {
    selectedCards.splice(idx, 1);
    el.classList.remove('selected');
  }
  updateSpreadBar();
}

function updateSpreadBar() {
  const bar = document.getElementById('spread-bar');
  const count = document.getElementById('spread-count');
  const hint = document.getElementById('spread-hint');
  if (!bar) return;

  if (selectedCards.length === 0) {
    bar.classList.remove('visible');
    return;
  }

  bar.classList.add('visible');
  count.textContent = `${selectedCards.length} card${selectedCards.length > 1 ? 's' : ''} selected`;

  const hints = {
    1: 'Single card reading',
    2: 'Two-card reflection',
    3: 'Three-card spread',
    5: 'Five-card spread',
    7: 'Seven-card spread'
  };
  hint.textContent = hints[selectedCards.length] || `${selectedCards.length}-card spread`;
}

function clearSelection() {
  selectedCards = [];
  document.querySelectorAll('.mini-card.selected').forEach(el => el.classList.remove('selected'));
  updateSpreadBar();
}

function openSpread() {
  showView('spread');
}

// ── CARD VIEW ──
function buildNavSelect() {
  const sel = document.getElementById('card-select');
  if (!sel) return;
  sel.innerHTML = '';
  const groups = {
    'Navagraha · Planets': ALL_CARDS.filter(c => c.category === 'planet'),
    'Rashi · Signs': ALL_CARDS.filter(c => c.category === 'sign'),
    'Bhava · Houses': ALL_CARDS.filter(c => c.category === 'house'),
    'Nakshatra': ALL_CARDS.filter(c => c.category === 'nakshatra')
  };
  Object.entries(groups).forEach(([label, cards]) => {
    const og = document.createElement('optgroup');
    og.label = label;
    cards.forEach(card => {
      const opt = document.createElement('option');
      opt.value = ALL_CARDS.indexOf(card);
      opt.textContent = `${card.name} · ${card.title}`;
      og.appendChild(opt);
    });
    sel.appendChild(og);
  });
}

function renderCard(idx) {
  const card = ALL_CARDS[idx];
  if (!card) return;

  const sel = document.getElementById('card-select');
  if (sel) sel.value = idx;

  const counter = document.getElementById('card-counter');
  if (counter) counter.textContent = `${idx + 1} of ${ALL_CARDS.length}`;

  const scene = document.getElementById('card-scene');
  if (!scene) return;
  scene.classList.remove('flipped');

  // Apply category colour variables
  scene.style.setProperty('--cc', card.cc);
  scene.style.setProperty('--cg', card.cg);

  // Front
  const frontImg = document.getElementById('front-img');
  if (frontImg) {
    frontImg.src = card.image;
    frontImg.alt = card.name;
  }
  setText('front-cat', card.catLabel);
  setText('front-cat', card.catLabel);
  setText('front-sanskrit', card.sanskrit);
  setText('front-name', card.name);
  setText('front-title', card.title);
  setText('front-num', card.numeral);

  // Front cat colour
  const catEl = document.getElementById('front-cat');
  if (catEl) catEl.style.color = card.cc;

  // Back
  setText('back-cat', card.catLabel);
  setText('back-name', card.name);
  setText('back-sub', card.title);

  const glyphsEl = document.getElementById('back-glyphs');
  if (glyphsEl && card.glyphs) {
    glyphsEl.innerHTML = card.glyphs.map(g =>
      `<div class="glyph"><span class="g-sym">${g.s}</span><span class="g-lbl">${g.l}</span></div>`
    ).join('');
  }

  const kwEl = document.getElementById('back-keywords');
  if (kwEl && card.keywords) {
    kwEl.innerHTML = card.keywords.map(k =>
      `<span class="kw" style="color:${card.cc};border-color:${card.cc}33">${k}</span>`
    ).join('');
  }

  const descEl = document.getElementById('back-desc');
  if (descEl) descEl.innerHTML = card.desc || '';

  const attrsEl = document.getElementById('back-attrs');
  if (attrsEl && card.attrs) {
    attrsEl.innerHTML = card.attrs.map(a =>
      `<div class="attr"><span class="attr-val">${a.v}</span><span class="attr-lbl">${a.l}</span></div>`
    ).join('');
  }

  const essEl = document.getElementById('back-essence');
  if (essEl) essEl.textContent = card.essence || '';

  // Back border colour
  const cardBack = document.getElementById('card-back-face');
  if (cardBack) {
    cardBack.style.borderColor = card.cc;
    cardBack.style.boxShadow = `0 0 50px rgba(0,0,0,.8), 0 0 80px ${card.cg}`;
  }
  const backCatEl = document.getElementById('back-cat');
  if (backCatEl) backCatEl.style.color = card.cc;
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val || '';
}

function navigate(dir) {
  currentIdx = (currentIdx + dir + ALL_CARDS.length) % ALL_CARDS.length;
  renderCard(currentIdx);
  const scene = document.getElementById('card-scene');
  if (scene) {
    scene.style.animation = 'none';
    scene.offsetHeight;
    scene.style.animation = 'cardReveal .5s ease forwards';
  }
}

function selectCard(idx) {
  currentIdx = parseInt(idx);
  renderCard(currentIdx);
}

function flipCard() {
  const scene = document.getElementById('card-scene');
  if (scene) scene.classList.toggle('flipped');
}

function randomCard() {
  currentIdx = Math.floor(Math.random() * ALL_CARDS.length);
  renderCard(currentIdx);
  const scene = document.getElementById('card-scene');
  if (scene) scene.classList.remove('flipped');
}

// ── ILLUMINATE ──
function setupIlluminate() {}

function openIlluminate() {
  const card = ALL_CARDS[currentIdx];
  if (!card) return;
  const overlay = document.getElementById('il-overlay');
  if (!overlay) return;

  document.getElementById('il-cat').textContent = card.catLabel;
  document.getElementById('il-name').textContent = card.name;
  document.getElementById('il-sub').textContent = card.title;
  document.getElementById('il-body').innerHTML = card.illuminate || '<p>Inner Teaching coming soon.</p>';
  document.getElementById('il-cat').style.color = card.cc;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeIlluminate() {
  const overlay = document.getElementById('il-overlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ── SPREAD VIEW ──
function renderSpread() {
  const track = document.getElementById('spread-track');
  if (!track) return;

  const cards = selectedCards.length > 0
    ? selectedCards.map(id => ALL_CARDS.find(c => c.id === id)).filter(Boolean)
    : [ALL_CARDS[currentIdx]];

  const labels = getSpreadLabels(cards.length);

  track.innerHTML = '';
  cards.forEach((card, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'spread-card-wrap';
    wrap.innerHTML = `
      <div class="spread-pos-label" style="font-family:'Cinzel',serif;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--text-dim);margin-bottom:8px">${labels[i] || `Position ${i+1}`}</div>
      <div class="card-scene" id="spread-scene-${i}" style="--cc:${card.cc};--cg:${card.cg}">
        <div class="card-inner">
          <div class="card-face card-front">
            <img src="${card.image}" alt="${card.name}" style="width:100%;height:100%;object-fit:cover">
            <div class="front-strip">
              <span class="fs-cat" style="color:${card.cc}">${card.catLabel}</span>
              <span class="fs-sanskrit">${card.sanskrit}</span>
              <span class="fs-name">${card.name}</span>
              <span class="fs-title">${card.title}</span>
            </div>
            <div class="card-num">${card.numeral}</div>
          </div>
          <div class="card-face card-back" id="spread-back-${i}" style="border-color:${card.cc}">
            <div class="back-header">
              <span class="bh-cat" style="color:${card.cc}">${card.catLabel}</span>
              <span class="bh-name">${card.name}</span>
              <span class="bh-sub">${card.title}</span>
            </div>
            <div class="back-desc">${card.desc || ''}</div>
            <div class="essence" style="color:${card.cc}">${card.essence || ''}</div>
          </div>
        </div>
      </div>
      <button onclick="document.getElementById('spread-scene-${i}').classList.toggle('flipped')"
        style="margin-top:12px;background:none;border:1px solid var(--gold-dim);color:var(--gold);font-family:'Cinzel',serif;font-size:9px;letter-spacing:2px;text-transform:uppercase;padding:8px 16px;border-radius:14px;cursor:pointer">
        Reveal
      </button>`;
    track.appendChild(wrap);
  });
}

function getSpreadLabels(n) {
  const spreads = {
    1: ['The Mirror'],
    2: ['What Is', 'What Is Becoming'],
    3: ['Past', 'Present', 'Future'],
    4: ['Earth', 'Water', 'Fire', 'Air'],
    5: ['Situation', 'Challenge', 'Hidden', 'Advice', 'Outcome'],
    7: ['Self', 'Desire', 'Fear', 'Foundation', 'Recent Past', 'Near Future', 'Outcome']
  };
  return spreads[n] || Array.from({length:n}, (_,i) => `Card ${i+1}`);
}

// ── KEYBOARD ──
function setupKeyboard() {
  document.addEventListener('keydown', e => {
    if (currentView !== 'card') return;
    if (e.target.tagName === 'SELECT') return;
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
    if (e.key === ' ') { e.preventDefault(); flipCard(); }
    if (e.key === 'i' || e.key === 'I') openIlluminate();
    if (e.key === 'Escape') closeIlluminate();
  });
}
