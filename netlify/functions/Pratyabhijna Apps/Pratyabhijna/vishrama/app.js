const STORAGE_KEY = 'stillness_practice_v2';

// ── Chant audio (standalone home practice) ──
const CHANT_AUDIO_FILE = 'kerala_priests_mahamrityunjaya.m4a';
let chantAudio = null;
let chantInterval = null;
let chantTotalDuration = 0;

function fmtChant(sec) {
  if (!isFinite(sec) || sec < 0) return '—';
  return `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(Math.floor(sec%60)).padStart(2,'0')}`;
}

function stopChant() {
  if (chantAudio) { chantAudio.pause(); chantAudio = null; }
  if (chantInterval) { clearInterval(chantInterval); chantInterval = null; }
  const btn = document.getElementById('chantPlayBtn');
  const icon = document.getElementById('chantPlayIcon');
  const label = document.getElementById('chantPlayLabel');
  if (btn) btn.classList.remove('playing');
  if (icon) icon.textContent = '▶';
  if (label) label.textContent = 'Begin chant';
  document.getElementById('chantTimer').textContent = '—';
  document.getElementById('chantProgressBar').style.width = '0%';
}

function updateChantUI() {
  if (!chantAudio) return;
  const elapsed = chantAudio.currentTime;
  const total = chantTotalDuration || chantAudio.duration || 0;
  const remaining = Math.max(0, total - elapsed);
  document.getElementById('chantTimer').textContent = fmtChant(remaining);
  document.getElementById('chantProgressBar').style.width = total > 0 ? `${Math.min(100, (elapsed/total)*100)}%` : '0%';
}

document.getElementById('chantPlayBtn').addEventListener('click', () => {
  if (chantAudio && !chantAudio.paused) {
    // Pause
    chantAudio.pause();
    if (chantInterval) { clearInterval(chantInterval); chantInterval = null; }
    const btn = document.getElementById('chantPlayBtn');
    btn.classList.remove('playing');
    document.getElementById('chantPlayIcon').textContent = '▶';
    document.getElementById('chantPlayLabel').textContent = 'Resume chant';
  } else if (chantAudio && chantAudio.paused) {
    // Resume
    chantAudio.play();
    chantInterval = setInterval(updateChantUI, 1000);
    const btn = document.getElementById('chantPlayBtn');
    btn.classList.add('playing');
    document.getElementById('chantPlayIcon').textContent = '⏸';
    document.getElementById('chantPlayLabel').textContent = 'Pause';
  } else {
    // Start fresh
    chantAudio = new Audio(CHANT_AUDIO_FILE);
    chantAudio.volume = 1;
    chantAudio.play().catch(() => {
      // File not present — show duration as 5:00 placeholder
      chantTotalDuration = 300;
    });
    chantAudio.addEventListener('loadedmetadata', () => {
      chantTotalDuration = chantAudio.duration;
    });
    chantAudio.addEventListener('ended', () => {
      stopChant();
      document.getElementById('chantPlayLabel').textContent = 'Begin chant';
    });
    chantInterval = setInterval(updateChantUI, 1000);
    const btn = document.getElementById('chantPlayBtn');
    btn.classList.add('playing');
    document.getElementById('chantPlayIcon').textContent = '⏸';
    document.getElementById('chantPlayLabel').textContent = 'Pause';
    document.getElementById('chantTimer').textContent = '…';
  }
});

const chantOpen  = { title:'Mahāmṛtyuñjaya', duration:120, cue:'Let the sound move through the jaw, the throat, the chest. Rest in its healing.', detail:'Release from the grip of the unnecessary. The cucumber released from the vine.', audio:'kerala_priests_mahamrityunjaya.m4a' };
const chantMid   = { title:'Namaḥ Śivāya', duration:120, cue:'Rest as the awareness you have always been. Let the mantra dissolve into silence.', detail:'I return to what I am.', audio:null };
const chantClose = { title:'So\'ham', duration:120, cue:'Simply notice the breath. So on the inhale. Ham on the exhale. The breath has always been saying this.', detail:'I am That. Always already.' };

const routines = {
  8: [
    chantOpen,
    { title:'Arrival', duration:60, cue:'Close the eyes. Feel the breath. Let the face soften.', detail:'Settle. Let the exhale lengthen.' },
    { title:'Forehead Release', duration:60, cue:'Place the palms on the forehead and gently draw the skin down.', detail:'Soften the frontalis. Let the brows rest.' },
    { title:'Jaw Release', duration:60, cue:'Massage the jaw slowly. Let the teeth separate.', detail:'Lips soft. Teeth apart. Tongue light.' },
    { title:'Side Neck Release', duration:90, cue:'Gently roll the rope-like side-neck muscle between your fingers.', detail:'Easy pressure only. No forcing.' },
    { title:'Grounding Breath', duration:90, cue:'Inhale through the nose. Let the belly expand. Exhale slowly.', detail:'Keep the shoulders quiet.' },
    { title:'Crown Lift', duration:90, cue:'Lift the back of the crown. Let the chin soften slightly.', detail:'Broad collarbones. Jaw soft.' },
    { title:'Śaiva Rest', duration:90, cue:'Rest as the awareness in which sensation appears and dissolves.', detail:'Nothing to fix. Simply notice.' },
    chantMid,
    chantClose
  ],
  12: [
    chantOpen,
    { title:'Arrival', duration:90, cue:'Close the eyes. Feel the breath. Let the face soften.', detail:'Arrive fully.' },
    { title:'Forehead Release', duration:90, cue:'Palms on the forehead. Gently soften the brow downward.', detail:'Release the habit of lifting.' },
    { title:'Eyes and Temples', duration:60, cue:'Soften the eyes and temples. Let the gaze rest inward.', detail:'No strain behind the eyes.' },
    { title:'Jaw Release', duration:90, cue:'Massage the jaw and let the teeth part.', detail:'The tongue rests lightly on the palate.' },
    { title:'Side Neck Release', duration:120, cue:'Gently release the side neck. Easy pressure only.', detail:'Let the ears float back and up.' },
    { title:'Heart Lift', duration:90, cue:'Interlace the fingers behind you or hold elbows gently. Open across the chest.', detail:'Small lift through the breastbone, no strain.' },
    { title:'Grounding Breath', duration:120, cue:'Nasal breathing. Belly rises first. Exhale longer than the inhale.', detail:'Let the breath descend.' },
    { title:'Crown Lift', duration:90, cue:'Lift through the crown. Soften the jaw, brow, and throat.', detail:'Effortless verticality.' },
    { title:'Śaiva Rest', duration:120, cue:'Rest as awareness itself. Sensation moves within stillness.', detail:'Aham. Simple presence.' },
    chantMid,
    chantClose
  ],
  15: [
    chantOpen,
    { title:'Arrival', duration:120, cue:'Close the eyes. Feel the breath. Let the face soften.', detail:'Light the candle within attention.' },
    { title:'Forehead Release', duration:90, cue:'Palms on the forehead. Gently soften the brow downward.', detail:'Release subtle effort.' },
    { title:'Eyes and Temples', duration:90, cue:'Relax the eyes, temples, and bridge of the nose.', detail:'Let seeing rest.' },
    { title:'Jaw Release', duration:120, cue:'Massage the jaw slowly. Let the teeth separate and the tongue soften.', detail:'No gripping.' },
    { title:'Side Neck Release', duration:150, cue:'Release the side neck with patient, gentle touch.', detail:'Soften the ear-jaw-neck triangle.' },
    { title:'Upper Back Opening', duration:120, cue:'Interlace the fingers or hold a strap. Open the chest lightly and broaden the collarbones.', detail:'Lengthen the back of the neck.' },
    { title:'Grounding Breath', duration:150, cue:'Slow nasal breathing. Belly first, chest second. Exhale gently long.', detail:'Let the shoulders stay soft.' },
    { title:'Crown Lift', duration:120, cue:'Lift through the back of the crown and soften the chin.', detail:'Stand or sit in quiet dignity.' },
    { title:'Śaiva Rest', duration:180, cue:'Rest as the luminous field in which breath, body, and sound appear.', detail:'Nothing is outside awareness.' },
    chantMid,
    chantClose
  ]
};

const defaultState = {
  selectedMinutes: 12,
  practiceCount: 0,
  streak: 0,
  lastPracticeDate: null,
  hydrationToday: 0,
  hydrationGoal: 6,
  weeklySymptoms: []
};

function loadState() {
  try { return { ...defaultState, ...(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}) }; }
  catch { return { ...defaultState }; }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function todayString() { return new Date().toISOString().slice(0,10); }
function isYesterday(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const y = new Date();
  y.setDate(y.getDate() - 1);
  return d.toISOString().slice(0,10) === y.toISOString().slice(0,10);
}
function fmt(sec) {
  return `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
}
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ── Symptom dot UI ──
const symKeys = ['symJaw','symNeck','symEars','symThroat','symPosture'];

function renderDots(key, val) {
  const container = document.querySelector(`.sym-dots[data-key="${key}"]`);
  if (!container) return;
  container.innerHTML = '';
  for (let i = 1; i <= 5; i++) {
    const dot = document.createElement('div');
    dot.className = 'sym-dot' + (i <= val ? ' active' : '');
    dot.textContent = i;
    dot.addEventListener('click', () => {
      document.getElementById(key).value = i;
      renderDots(key, i);
    });
    container.appendChild(dot);
  }
}

function renderAllDots() {
  symKeys.forEach(key => {
    const val = Number(document.getElementById(key).value || 3);
    renderDots(key, val);
  });
}

// ── Water glasses ──
function renderWaterGlasses() {
  const container = document.getElementById('waterGlasses');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < state.hydrationGoal; i++) {
    const g = document.createElement('div');
    g.className = 'water-glass' + (i < state.hydrationToday ? ' filled' : '');
    container.appendChild(g);
  }
}

function renderStats() {
  document.getElementById('practiceCount').textContent = state.practiceCount;
  document.getElementById('streakCount').textContent = state.streak;
  document.getElementById('hydrationText').textContent = `${state.hydrationToday} / ${state.hydrationGoal} glasses today`;
  const pct = Math.min(100, (state.hydrationToday / state.hydrationGoal) * 100);
  document.getElementById('hydrationBar').style.width = `${pct}%`;
  renderWaterGlasses();
}

function renderChart() {
  const chart = document.getElementById('symptomChart');
  chart.innerHTML = '';
  const vals = state.weeklySymptoms.slice(-10).map(x => x.average);
  if (!vals.length) return;
  const max = Math.max(...vals, 1);
  vals.forEach(v => {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = `${(v / max) * 100}%`;
    bar.title = `avg: ${v.toFixed(1)}`;
    chart.appendChild(bar);
  });
}

function updateDurationButtons() {
  document.querySelectorAll('.dur-btn').forEach(btn => {
    btn.classList.toggle('selected', Number(btn.dataset.minutes) === state.selectedMinutes);
  });
}

// ── State & Practice ──
let state = loadState();
let practice = { steps: [], index: 0, remaining: 0, running: false, interval: null };

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.9;
  u.pitch = 0.95;
  window.speechSynthesis.speak(u);
}

function loadCurrentStep() {
  const step = practice.steps[practice.index];
  document.getElementById('stepTitle').textContent = step.title;
  document.getElementById('stepCue').textContent = step.cue;
  document.getElementById('stepDetail').textContent = step.detail;
  document.getElementById('stepCounter').textContent = `${practice.index + 1} / ${practice.steps.length}`;
  document.getElementById('timerText').textContent = fmt(practice.remaining);
  updateOverallBar();

  // chant steps: try audio file, fall back to TTS only if no audio property
  if (step.audio) {
    if (practice.audio) { practice.audio.pause(); practice.audio = null; }
    const a = new Audio(step.audio);
    a.volume = 1;
    a.play().catch(() => {}); // silently ignore if file not yet present
    practice.audio = a;
  } else {
    if (practice.audio) { practice.audio.pause(); practice.audio = null; }
    speak(`${step.title}. ${step.cue}`);
  }
}

function updateOverallBar() {
  const step = practice.steps[practice.index];
  const total = practice.steps.reduce((a, s) => a + s.duration, 0);
  const elapsed = practice.steps.slice(0, practice.index).reduce((a, s) => a + s.duration, 0) + (step.duration - practice.remaining);
  document.getElementById('overallBar').style.width = `${Math.min(100, (elapsed / total) * 100)}%`;
}

function setRunning(running) {
  practice.running = running;
  document.getElementById('playPauseBtn').textContent = running ? 'Pause' : 'Resume';
  if (practice.interval) clearInterval(practice.interval);
  if (!running) return;
  practice.interval = setInterval(() => {
    practice.remaining -= 1;
    if (practice.remaining <= 0) {
      if (practice.index >= practice.steps.length - 1) { finishPractice(); return; }
      practice.index += 1;
      practice.remaining = practice.steps[practice.index].duration;
      loadCurrentStep();
      return;
    }
    document.getElementById('timerText').textContent = fmt(practice.remaining);
    updateOverallBar();
  }, 1000);
}

function startPractice() {
  practice.steps = routines[state.selectedMinutes];
  practice.index = 0;
  practice.remaining = practice.steps[0].duration;
  document.getElementById('playPauseBtn').textContent = 'Start';
  loadCurrentStep();
  showScreen('practiceScreen');
}

function finishPractice() {
  setRunning(false);
  const today = todayString();
  if (state.lastPracticeDate !== today) {
    state.practiceCount += 1;
    state.streak = isYesterday(state.lastPracticeDate) ? state.streak + 1 : 1;
    state.lastPracticeDate = today;
  }
  saveState();
  renderStats();
  showScreen('homeScreen');

  // soft completion message
  setTimeout(() => {
    const banner = document.createElement('div');
    banner.style.cssText = `position:fixed;bottom:32px;left:50%;transform:translateX(-50%);background:rgba(35,29,23,0.95);border:1px solid rgba(200,146,58,0.3);border-radius:16px;padding:16px 28px;color:#e8d8b8;font-family:'EB Garamond',serif;font-size:18px;z-index:999;backdrop-filter:blur(20px);box-shadow:0 12px 40px rgba(0,0,0,0.5);transition:opacity 0.8s ease;`;
    banner.textContent = 'Practice complete. Beautiful work.';
    document.body.appendChild(banner);
    setTimeout(() => { banner.style.opacity = '0'; setTimeout(() => banner.remove(), 800); }, 3000);
  }, 200);
}

// ── Event Listeners ──
document.querySelectorAll('.dur-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.selectedMinutes = Number(btn.dataset.minutes);
    updateDurationButtons();
    saveState();
  });
});

// Begin Practice → go to music screen first
document.getElementById('startPracticeBtn').addEventListener('click', () => { stopChant(); showScreen('musicScreen'); });
document.getElementById('silenceBtn').addEventListener('click', startPractice);
document.getElementById('musicReadyBtn').addEventListener('click', startPractice);
document.getElementById('musicHomeBtn').addEventListener('click', () => showScreen('homeScreen'));

// Scent modal
document.getElementById('openScentBtn').addEventListener('click', () => {
  const m = document.getElementById('scentModal');
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
});
document.getElementById('closeScentBtn').addEventListener('click', () => {
  const m = document.getElementById('scentModal');
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
});
document.getElementById('scentModal').addEventListener('click', e => {
  if (e.target === document.getElementById('scentModal')) {
    document.getElementById('scentModal').classList.remove('open');
  }
});

document.getElementById('homeBtn').addEventListener('click', () => { setRunning(false); stopChant(); showScreen('homeScreen'); });
document.getElementById('playPauseBtn').addEventListener('click', () => {
  if (!practice.running && document.getElementById('playPauseBtn').textContent === 'Start') {
    setRunning(true);
  } else {
    setRunning(!practice.running);
  }
});
document.getElementById('nextBtn').addEventListener('click', () => {
  if (practice.index < practice.steps.length - 1) {
    practice.index += 1;
    practice.remaining = practice.steps[practice.index].duration;
    setRunning(false);
    document.getElementById('playPauseBtn').textContent = 'Start';
    loadCurrentStep();
  }
});
document.getElementById('backBtn').addEventListener('click', () => {
  if (practice.index > 0) {
    practice.index -= 1;
    practice.remaining = practice.steps[practice.index].duration;
    setRunning(false);
    document.getElementById('playPauseBtn').textContent = 'Start';
    loadCurrentStep();
  }
});
document.getElementById('openInfoBtn').addEventListener('click', () => showScreen('infoScreen'));
document.getElementById('infoHomeBtn').addEventListener('click', () => showScreen('homeScreen'));
document.getElementById('addWaterBtn').addEventListener('click', () => {
  state.hydrationToday = Math.min(state.hydrationGoal, state.hydrationToday + 1);
  saveState();
  renderStats();
});
document.getElementById('saveSymptomsBtn').addEventListener('click', () => {
  const jaw = Number(document.getElementById('symJaw').value || 3);
  const neck = Number(document.getElementById('symNeck').value || 3);
  const ears = Number(document.getElementById('symEars').value || 3);
  const throat = Number(document.getElementById('symThroat').value || 3);
  const posture = Number(document.getElementById('symPosture').value || 3);
  const average = (jaw + neck + ears + throat + posture) / 5;
  state.weeklySymptoms.push({ date: todayString(), jaw, neck, ears, throat, posture, average });
  saveState();
  renderChart();

  const btn = document.getElementById('saveSymptomsBtn');
  const orig = btn.textContent;
  btn.textContent = '✓ Saved';
  btn.style.color = 'var(--gold-lt)';
  setTimeout(() => { btn.textContent = orig; btn.style.color = ''; }, 2000);
});

// ── Init ──
renderStats();
renderChart();
renderAllDots();
updateDurationButtons();
