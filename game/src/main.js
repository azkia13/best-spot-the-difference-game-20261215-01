// Harbour of Two Dawns — game state, rendering loop and player input.
// Two canvases show the same procedural scene; the right one carries the
// level's hidden differences. Finds ring BOTH panels so the eye can verify.
import { LEVELS, SCENE_W, SCENE_H, totalDifferences } from './levels.js';
import { paintScene } from './scenes.js';
import { playFound, playWrong, playHint, playFanfare, playClick } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [
  { canvas: $('left'), twin: false },
  { canvas: $('right'), twin: true },
];
panels.forEach((p) => { p.g = p.canvas.getContext('2d'); });

const state = {
  levelIndex: 0,
  found: new Set(),
  foundAt: new Map(),
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  score: 0,
  scoreAtLevelStart: 0,
  startedAt: performance.now(),
  frozenElapsed: null,
  hint: null,          // { x, y, until }
  wrongMark: null,     // { x, y, twin, until }
  finished: false,
  stars: [],
  message: '',
};

const level = () => LEVELS[state.levelIndex];
const elapsedSeconds = () =>
  state.frozenElapsed ?? Math.max(0, (performance.now() - state.startedAt) / 1000);
const remaining = () => level().differences.length - state.found.size;

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function setMessage(html) {
  state.message = html;
  $('message').innerHTML = html;
}

function refreshHud() {
  const total = level().differences.length;
  $('counter').innerHTML =
    `Found <b>${state.found.size} / ${total}</b> — ${remaining()} remaining`;
  $('levelPill').innerHTML = `Level <b>${state.levelIndex + 1} · ${level().name}</b>`;
  $('score').textContent = state.score;
  $('timer').textContent = formatTime(elapsedSeconds());
  const hintBtn = $('hintBtn');
  hintBtn.textContent = `💡 Hint ×${state.hintsLeft}`;
  hintBtn.disabled = state.hintsLeft <= 0 || state.finished;
  $('dots').innerHTML = level().differences
    .map((_, i) => `<i class="${state.found.has(i) ? 'on' : ''}"></i>`).join('');
}

function drawMarker(g, diff, now) {
  const born = state.foundAt.get(diff) ?? now;
  const pop = Math.min(1, (now - born) / 260);
  const ease = 1 - (1 - pop) * (1 - pop);
  const pulse = 1 + Math.sin(now / 340) * 0.045;
  const r = (diff.r + 7) * pulse * (0.55 + 0.45 * ease);
  g.save();
  g.lineWidth = 6;
  g.strokeStyle = '#e63946';
  g.shadowColor = '#ffffff';
  g.shadowBlur = 7;
  g.beginPath(); g.arc(diff.x, diff.y, r, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 2.4;
  g.strokeStyle = '#ffffff';
  g.shadowBlur = 0;
  g.beginPath(); g.arc(diff.x, diff.y, r + 4.5, 0, Math.PI * 2); g.stroke();
  g.restore();
}

function drawHintRing(g, now) {
  if (!state.hint || now > state.hint.until) return;
  const { x, y } = state.hint;
  g.save();
  g.lineWidth = 6;
  g.strokeStyle = '#ffd60a';
  g.shadowColor = '#7a2e1d';
  g.shadowBlur = 8;
  g.setLineDash([18, 13]);
  g.lineDashOffset = -now / 28;
  g.beginPath(); g.arc(x, y, 96 + Math.sin(now / 220) * 7, 0, Math.PI * 2); g.stroke();
  g.restore();
}

function drawWrongMark(g, twin, now) {
  const w = state.wrongMark;
  if (!w || w.twin !== twin || now > w.until) return;
  const a = Math.max(0, (w.until - now) / 650);
  g.save();
  g.globalAlpha = a;
  g.strokeStyle = '#e63946';
  g.lineWidth = 7;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(w.x - 17, w.y - 17); g.lineTo(w.x + 17, w.y + 17);
  g.moveTo(w.x + 17, w.y - 17); g.lineTo(w.x - 17, w.y + 17);
  g.stroke();
  g.restore();
}

function render(now) {
  for (const panel of panels) {
    paintScene(panel.g, level(), panel.twin);
    drawHintRing(panel.g, now);
    level().differences.forEach((diff, i) => {
      if (state.found.has(i)) drawMarker(panel.g, diff, now);
    });
    drawWrongMark(panel.g, panel.twin, now);
  }
  if (Math.floor(elapsedSeconds()) !== render.lastSecond) {
    render.lastSecond = Math.floor(elapsedSeconds());
    $('timer').textContent = formatTime(elapsedSeconds());
  }
  requestAnimationFrame(render);
}
function starsForLevel() {
  const slow = elapsedSeconds() > level().par * 1.8;
  let stars = 3;
  if (state.mistakes >= 3 || state.hintsUsed >= 2) stars = 2;
  if (state.mistakes >= 7 || (slow && state.hintsUsed >= 1)) stars = 1;
  return stars;
}

function completeLevel() {
  state.finished = true;
  state.frozenElapsed = elapsedSeconds();
  const stars = starsForLevel();
  state.stars[state.levelIndex] = stars;
  const timeBonus = Math.max(0, Math.round(level().par - state.frozenElapsed)) * 2;
  state.score += timeBonus + stars * 100;
  playFanfare();
  refreshHud();
  const last = state.levelIndex === LEVELS.length - 1;
  const starHtml = [1, 2, 3]
    .map((i) => (i <= stars ? '★' : '<span class="dim">★</span>')).join('');
  const totalStars = state.stars.reduce((a, b) => a + (b || 0), 0);
  $('overlay').innerHTML = `
    <div class="card">
      <h2>${last ? '🌅 Both dawns agree at last!' : `🎉 ${level().name} complete!`}</h2>
      <div class="stars">${starHtml}</div>
      <p>Time <b>${formatTime(state.frozenElapsed)}</b> · Mistakes <b>${state.mistakes}</b> ·
         Hints <b>${state.hintsUsed}</b></p>
      <p>${last
        ? `You found all ${totalDifferences()} differences · Total score <b>${state.score}</b> · ${totalStars} of 9 stars`
        : `Time bonus +${timeBonus} · Score <b>${state.score}</b>`}</p>
      <button id="nextBtn">${last ? '↺ Play again from the harbour' : `Next: ${LEVELS[state.levelIndex + 1].name} →`}</button>
    </div>`;
  $('overlay').hidden = false;
  $('nextBtn').addEventListener('click', () => {
    playClick();
    if (last) { state.stars = []; loadLevel(0, 0); }
    else loadLevel(state.levelIndex + 1, state.score);
  });
  setMessage(last
    ? 'Every twin reconciled. Press <b>1</b> to sail again.'
    : `Level cleared with ${stars} star${stars > 1 ? 's' : ''}. Onward!`);
}

function findDifference(index, quiet = false) {
  const diff = level().differences[index];
  state.found.add(index);
  state.foundAt.set(diff, performance.now());
  state.score += 120;
  if (!quiet) playFound(state.found.size);
  setMessage(`✔ Found it — <b>${diff.label}</b>. ${remaining()} to go.`);
  refreshHud();
  if (remaining() === 0 && !quiet) completeLevel();
}

function handleSceneClick(x, y, twin) {
  if (state.finished) return 'finished';
  const diffs = level().differences;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((diff, i) => {
    if (state.found.has(i)) return;
    const d = Math.hypot(x - diff.x, y - diff.y);
    if (d <= diff.r + 12 && d < bestDist) { best = i; bestDist = d; }
  });
  if (best >= 0) {
    findDifference(best);
    return 'found';
  }
  state.mistakes += 1;
  state.score = Math.max(state.scoreAtLevelStart, state.score - 25);
  state.wrongMark = { x, y, twin, until: performance.now() + 650 };
  playWrong();
  const figure = panels[twin ? 1 : 0].canvas.closest('.panel');
  figure.classList.remove('shake');
  void figure.offsetWidth;
  figure.classList.add('shake');
  setMessage(`✘ The twins agree there — <b>−25 points</b>. ${remaining()} still hiding.`);
  refreshHud();
  return 'wrong';
}

function useHint(forceIndex = -1) {
  if (state.finished || state.hintsLeft <= 0) return false;
  const open = level().differences
    .map((diff, i) => ({ diff, i }))
    .filter(({ i }) => !state.found.has(i));
  if (!open.length) return false;
  const pick = forceIndex >= 0
    ? open.find(({ i }) => i === forceIndex) || open[0]
    : open[Math.floor(Math.random() * open.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(state.scoreAtLevelStart, state.score - 40);
  // Circle a rough neighbourhood, deliberately offset from the exact spot.
  state.hint = {
    x: Math.min(SCENE_W - 70, Math.max(70, pick.diff.x + 34)),
    y: Math.min(SCENE_H - 70, Math.max(70, pick.diff.y - 26)),
    until: performance.now() + 3200,
  };
  playHint();
  setMessage('💡 Something inside the dashed ring disagrees… (−40 points)');
  refreshHud();
  return true;
}

function loadLevel(index, keepScore) {
  state.levelIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.score = keepScore;
  state.scoreAtLevelStart = keepScore;
  state.startedAt = performance.now();
  state.frozenElapsed = null;
  state.hint = null;
  state.wrongMark = null;
  state.finished = false;
  $('overlay').hidden = true;
  setMessage(`<b>${level().name}.</b> ${level().tagline} Click either picture — H for a hint, R to restart.`);
  refreshHud();
}

panels.forEach((panel) => {
  panel.canvas.addEventListener('click', (event) => {
    const box = panel.canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * SCENE_W;
    const y = ((event.clientY - box.top) / box.height) * SCENE_H;
    handleSceneClick(x, y, panel.twin);
  });
});
$('hintBtn').addEventListener('click', () => useHint());
$('restartBtn').addEventListener('click', () => { playClick(); loadLevel(state.levelIndex, state.scoreAtLevelStart); });
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'r') loadLevel(state.levelIndex, state.scoreAtLevelStart);
  else if (['1', '2', '3'].includes(key)) { state.stars = []; loadLevel(Number(key) - 1, 0); }
  else if (key === 'n' && state.finished) $('nextBtn')?.click();
});
// Screenshot staging (?shot=1..4): real finds through the same code path a
// click takes, so the markers, counter and HUD are the game's own. A plain
// visit with no query always starts clean at 0 found.
function stageShot(which) {
  const plans = {
    1: { level: 0, finds: [0, 3, 5, 8, 10], elapsed: 84 },
    2: { level: 1, finds: [0, 4, 6, 9], elapsed: 127 },
    3: { level: 2, finds: [0, 3, 6, 8, 10], elapsed: 96 },
    4: { level: 1, finds: [1, 5, 7, 8, 10], elapsed: 143, hintOn: 4 },
  };
  const plan = plans[which];
  if (!plan) return;
  loadLevel(plan.level, 0);
  plan.finds.forEach((i) => findDifference(i, true));
  state.startedAt = performance.now() - plan.elapsed * 1000;
  if (plan.hintOn !== undefined) {
    useHint(plan.hintOn);
    state.hint.until = performance.now() + 60000;
  } else {
    setMessage(`✔ <b>${state.found.size} found · ${remaining()} remaining</b> — click either picture where the twins disagree.`);
  }
  // Back-date the markers so the screenshot catches them at rest, mid-pulse.
  const born = performance.now() - 900;
  state.foundAt.forEach((_, diff) => state.foundAt.set(diff, born));
  refreshHud();
}

// ?test=1 clicks the centre of every difference on every level through the
// real click handler and reports into #test-result for headless checking.
function runSelfTest() {
  const report = [];
  LEVELS.forEach((lvl, li) => {
    loadLevel(li, 0);
    let hits = 0;
    lvl.differences.forEach((diff) => {
      if (handleSceneClick(diff.x, diff.y, li % 2 === 1) === 'found') hits += 1;
    });
    report.push(`${lvl.id}:${hits}/${lvl.differences.length}`);
  });
  loadLevel(0, 0);
  const el = $('test-result');
  el.hidden = false;
  el.textContent = `SELFTEST ${report.join(' ')} total=${totalDifferences()}`;
}

const query = new URLSearchParams(location.search);
loadLevel(0, 0);
if (query.has('shot')) stageShot(Number(query.get('shot')));
if (query.has('test')) runSelfTest();
requestAnimationFrame(render);

// Small handle for automated play-testing in a headless browser.
window.harbourGame = { state, loadLevel, handleSceneClick, useHint, LEVELS };
