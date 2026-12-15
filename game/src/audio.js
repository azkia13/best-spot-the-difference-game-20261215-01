// Gentle WebAudio chimes, synthesized live — no audio files, no network.
let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = 'sine', gain = 0.12) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export function playFound(combo = 0) {
  const base = 660 + Math.min(combo, 6) * 40;
  tone(base, 0, 0.28);
  tone(base * 1.5, 0.09, 0.34);
}

export function playWrong() {
  tone(196, 0, 0.22, 'triangle', 0.09);
  tone(147, 0.1, 0.28, 'triangle', 0.08);
}
export function playHint() {
  tone(880, 0, 0.18, 'sine', 0.07);
  tone(1174, 0.14, 0.24, 'sine', 0.07);
}

export function playFanfare() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.14, 0.42, 'triangle', 0.11));
  tone(1318, 0.6, 0.6, 'sine', 0.1);
}

export function playClick() {
  tone(440, 0, 0.08, 'sine', 0.045);
}
