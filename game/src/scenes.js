// Procedural picture-book scenes. Each painter draws one panel; `twin` is
// false for the original (left) and true for the altered copy (right), and
// every `twin ? a : b` branch below is one of the level's listed differences.
// A seeded generator keeps sparkles, stars and flowers identical in both.
import { SCENE_W, SCENE_H } from './levels.js';

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function circle(g, x, y, r, fill) {
  g.fillStyle = fill;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}
function ellipse(g, x, y, rx, ry, fill) {
  g.fillStyle = fill;
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
}
function rect(g, x, y, w, h, fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); }
function rrect(g, x, y, w, h, r, fill) {
  g.fillStyle = fill;
  g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
}
function poly(g, pts, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath(); g.fill();
}
function line(g, x1, y1, x2, y2, stroke, w = 3) {
  g.strokeStyle = stroke; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}
function cloud(g, x, y, s, fill) {
  ellipse(g, x, y, 42 * s, 17 * s, fill);
  ellipse(g, x - 26 * s, y + 5 * s, 27 * s, 13 * s, fill);
  ellipse(g, x + 28 * s, y + 5 * s, 29 * s, 14 * s, fill);
  ellipse(g, x + 2 * s, y - 11 * s, 26 * s, 15 * s, fill);
}
function gull(g, x, y, s, stroke) {
  g.strokeStyle = stroke; g.lineWidth = 3.2 * s; g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x - 15 * s, y + 4 * s);
  g.quadraticCurveTo(x - 6 * s, y - 7 * s, x, y);
  g.quadraticCurveTo(x + 6 * s, y - 7 * s, x + 15 * s, y + 4 * s);
  g.stroke();
}
function cat(g, x, y, s, body) {
  ellipse(g, x, y + 10 * s, 17 * s, 13 * s, body);            // haunches
  circle(g, x - 9 * s, y - 8 * s, 11 * s, body);              // head
  poly(g, [[x - 18 * s, y - 14 * s], [x - 16 * s, y - 26 * s], [x - 8 * s, y - 17 * s]], body);
  poly(g, [[x - 6 * s, y - 17 * s], [x - 1 * s, y - 27 * s], [x + 2 * s, y - 14 * s]], body);
  g.strokeStyle = body; g.lineWidth = 5 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x + 14 * s, y + 16 * s);
  g.quadraticCurveTo(x + 30 * s, y + 12 * s, x + 26 * s, y - 6 * s); g.stroke(); // tail
  circle(g, x - 13 * s, y - 9 * s, 1.8 * s, '#20303c');
  circle(g, x - 5 * s, y - 9 * s, 1.8 * s, '#20303c');
}
function windowPane(g, x, y, lit) {
  rrect(g, x - 11, y - 14, 22, 28, 3, lit ? '#ffe08a' : '#33506e');
  g.strokeStyle = '#5b3a22'; g.lineWidth = 2.5;
  g.strokeRect(x - 11, y - 14, 22, 28);
  line(g, x, y - 14, x, y + 14, '#5b3a22', 2);
  line(g, x - 11, y, x + 11, y, '#5b3a22', 2);
}
function text(g, str, x, y, size, fill, font = 'Georgia') {
  g.fillStyle = fill;
  g.font = `bold ${size}px ${font}, serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(str, x, y);
}
export function paintHarbour(g, twin) {
  const rnd = seeded(712367);
  const sky = g.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, '#7fb2e5'); sky.addColorStop(0.55, '#f7c98b'); sky.addColorStop(1, '#ffe3ae');
  rect(g, 0, 0, SCENE_W, 345, sky);
  // sun — difference: smaller and pinker in the twin
  circle(g, 104, 92, twin ? 27 : 40, twin ? '#ff9db0' : '#ffb703');
  circle(g, 104, 92, twin ? 19 : 29, twin ? '#ffc2cc' : '#ffd60a');
  cloud(g, 232, 128, 0.85, '#ffffffd9');
  cloud(g, 548, 150, 0.7, '#fff3e0d9');
  if (twin) cloud(g, 438, 64, 1.05, '#ffffff'); // difference: extra cloud
  // gulls — difference: one missing in the twin
  const flock = [[252, 62], [292, 74], [332, 58], [276, 96], [318, 94]];
  flock.forEach(([x, y], i) => { if (!(twin && i === 1)) gull(g, x, y, 1, '#33506e'); });
  // far hills
  poly(g, [[0, 300], [90, 238], [190, 292], [300, 246], [420, 300], [620, 262], [620, 345], [0, 345]], '#8fb99699');
  // harbour houses
  const houses = [
    { x: 34, w: 84, h: 118, wall: '#f6bd60', roof: '#bc4749' },
    { x: 122, w: 76, h: 140, wall: '#f7ede2', roof: '#386641' },
    { x: 202, w: 80, h: 108, wall: '#84a98c', roof: '#6a4c93' },
    { x: 286, w: 78, h: 132, wall: '#f28482', roof: '#264653' },
    { x: 368, w: 72, h: 112, wall: '#f6e7c1', roof: '#bc4749' },
  ];
  houses.forEach((h, i) => {
    const top = 338 - h.h;
    rect(g, h.x, top, h.w, h.h, h.wall);
    // middle roof repainted in the twin (house index 3 roof sits near 352,232)
    const roof = twin && i === 3 ? '#f4a259' : h.roof;
    poly(g, [[h.x - 7, top + 4], [h.x + h.w / 2, top - 34], [h.x + h.w + 7, top + 4]], roof);
    rect(g, h.x + h.w - 22, top - 30, 13, 26, '#8d6e63');
    windowPane(g, h.x + 22, top + 34, i % 2 === 0);
    windowPane(g, h.x + h.w - 22, top + 34, i % 2 === 1);
    rrect(g, h.x + h.w / 2 - 13, 338 - 44, 26, 44, 10, '#5b3a22');
    circle(g, h.x + h.w / 2 + 7, 338 - 22, 3, '#ffd60a');
  });
  windowPane(g, 150, 268, !twin); // difference: this window dark in the twin
  // bunting between the houses
  for (let s = 0; s < 3; s++) {
    const x0 = 60 + s * 140, y0 = 196 + (s % 2) * 14;
    g.strokeStyle = '#5b3a22'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 60, y0 + 30, x0 + 120, y0); g.stroke();
    const cols = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#f78c6b'];
    for (let f = 0; f < 5; f++) {
      const t = 0.12 + f * 0.19;
      const bx = x0 + 120 * t, by = y0 + 2 * 30 * t * (1 - t) + 2;
      poly(g, [[bx - 8, by], [bx + 8, by], [bx, by + 17]], cols[(f + s) % 5]);
    }
  }
  // sea
  const sea = g.createLinearGradient(0, 338, 0, SCENE_H);
  sea.addColorStop(0, '#2a9d8f'); sea.addColorStop(1, '#14666e');
  rect(g, 0, 338, SCENE_W, SCENE_H - 338, sea);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * 600 + 8, y = 350 + rnd() * 78;
    line(g, x, y, x + 16 + rnd() * 22, y, '#ffffff55', 3);
  }
  ellipse(g, 104, 372, 52, 8, '#ffd60a66'); // sun glitter
  ellipse(g, 104, 398, 38, 6, '#ffd60a44');
  // lighthouse on its rocks
  poly(g, [[478, 392], [512, 338], [556, 338], [592, 392], [600, 430], [470, 430]], '#6c757d');
  poly(g, [[500, 345], [508, 150], [548, 150], [556, 345]], '#f8f9fa');
  const stripe = twin ? '#119da4' : '#d90429'; // difference: stripe colour
  poly(g, [[504, 292], [552, 292], [550, 246], [506, 246]], stripe);
  poly(g, [[507, 208], [549, 208], [548, 168], [508, 168]], stripe);
  rect(g, 500, 132, 56, 20, '#343a40');
  rrect(g, 512, 104, 32, 30, 4, '#ffe08a');
  g.strokeStyle = '#343a40'; g.lineWidth = 3; g.strokeRect(512, 104, 32, 30);
  poly(g, [[504, 106], [528, 78], [552, 106]], '#343a40');
  line(g, 528, 78, 528, 58, '#343a40', 3.5);
  poly(g, [[528, 58], [562, 68], [528, 80]], twin ? '#06d6a0' : '#ef476f'); // difference: flag
  rrect(g, 518, 306, 20, 38, 9, '#343a40');
  // big sailboat — difference: sail colour
  line(g, 205, 262, 205, 392, '#5b3a22', 5);
  poly(g, [[212, 272], [212, 380], [282, 380]], twin ? '#ffd60a' : '#ffffff');
  poly(g, [[198, 288], [198, 380], [140, 380]], '#ffe8d6');
  poly(g, [[205, 262], [232, 272], [205, 282]], '#ef476f');
  poly(g, [[128, 388], [292, 388], [262, 420], [156, 420]], '#9d4edd');
  rect(g, 128, 388, 164, 9, '#5a189a');
  ellipse(g, 210, 428, 86, 7, '#ffffff44');
  // little rowing boat
  poly(g, [[322, 414], [404, 414], [384, 438], [340, 438]], '#bc4749');
  line(g, 352, 410, 330, 388, '#5b3a22', 4);
  line(g, 376, 410, 398, 390, '#5b3a22', 4);
  circle(g, 363, 402, 11, '#f2c29b');
  poly(g, [[346, 398], [380, 398], [363, 382]], '#ffd166');
  // pier sign — difference: the number
  line(g, 430, 368, 430, 448, '#5b3a22', 7);
  rrect(g, 386, 314, 88, 46, 8, '#fff3d6');
  g.strokeStyle = '#5b3a22'; g.lineWidth = 4; g.strokeRect(386, 314, 88, 46);
  text(g, twin ? 'PIER 3' : 'PIER 7', 430, 338, 27, '#7a2e1d');
  // foreground dock
  rect(g, 0, 448, SCENE_W, 72, '#8a5a33');
  for (let x = 0; x < SCENE_W; x += 62) line(g, x, 448, x, 520, '#6f4525', 3);
  rect(g, 0, 448, SCENE_W, 9, '#a9713f');
  // dock lantern — difference: lit or dark
  line(g, 66, 500, 66, 392, '#343a40', 7);
  line(g, 66, 392, 92, 392, '#343a40', 6);
  if (!twin) circle(g, 96, 410, 30, '#ffd60a55');
  rrect(g, 82, 394, 28, 34, 6, twin ? '#495057' : '#ffe08a');
  g.strokeStyle = '#343a40'; g.lineWidth = 3.5; g.strokeRect(82, 394, 28, 34);
  poly(g, [[78, 396], [96, 380], [114, 396]], '#343a40');
  // crates, rope, gull on a post
  rrect(g, 150, 462, 54, 46, 4, '#b07d4f');
  line(g, 150, 462, 204, 508, '#8a5a33', 4); line(g, 204, 462, 150, 508, '#8a5a33', 4);
  rrect(g, 214, 478, 44, 34, 4, '#c08b57');
  g.strokeStyle = '#e9d8a6'; g.lineWidth = 5;
  g.beginPath(); g.arc(300, 488, 24, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(300, 488, 14, 0, Math.PI * 2); g.stroke();
  line(g, 352, 512, 352, 452, '#6f4525', 10);
  ellipse(g, 352, 442, 17, 11, '#f8f9fa');
  circle(g, 366, 432, 8, '#f8f9fa');
  poly(g, [[373, 432], [386, 436], [373, 439]], '#f4a259');
  circle(g, 368, 430, 2, '#20303c');
  // harbour cat — difference: present or gone
  if (!twin) cat(g, 452, 452, 1.15, '#3d405b');
  // barrels — difference: an extra one in the twin
  const barrel = (x) => {
    rrect(g, x - 19, 420, 38, 58, 10, '#9c6644');
    line(g, x - 19, 438, x + 19, 438, '#5b3a22', 4);
    line(g, x - 19, 462, x + 19, 462, '#5b3a22', 4);
    ellipse(g, x, 422, 19, 6, '#b07d4f');
  };
  barrel(512);
  if (twin) barrel(558);
}
export function paintMarket(g, twin) {
  const rnd = seeded(99173);
  const sky = g.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, '#141b3d'); sky.addColorStop(0.6, '#2b2a5e'); sky.addColorStop(1, '#4a2c5a');
  rect(g, 0, 0, SCENE_W, SCENE_H, sky);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 620, y = rnd() * 240, r = rnd() * 1.8 + 0.6;
    circle(g, x, y, r, rnd() > 0.25 ? '#ffffffcc' : '#ffd98a');
  }
  // moon — difference: full, or bitten into a crescent
  circle(g, 540, 72, 34, '#ffe9b0');
  circle(g, 530, 62, 8, '#f2d492'); circle(g, 552, 84, 6, '#f2d492');
  if (twin) circle(g, 562, 58, 30, '#1a2150');
  // rooftops behind the stalls
  const roofs = [[0, 150, 130], [118, 118, 110], [400, 132, 120], [508, 168, 112]];
  roofs.forEach(([x, top, w]) => {
    rect(g, x, top, w, 260, '#232046');
    poly(g, [[x - 6, top], [x + w / 2, top - 34], [x + w + 6, top]], '#191638');
  });
  for (let i = 0; i < 14; i++) {
    const x = 16 + rnd() * 580, y = 150 + rnd() * 90;
    if (Math.abs(x - 70) > 34 || Math.abs(y - 152) > 40) rrect(g, x, y, 15, 20, 2, rnd() > 0.4 ? '#ffd98a99' : '#3a3a6e');
  }
  windowPane(g, 70, 152, twin); // difference: lit only in the twin
  // strings of bulbs across the lane
  const bulbCols = ['#ffd166', '#ef476f', '#06d6a0', '#4cc9f0', '#f78c6b'];
  const string = (x0, y0, x1, y1, sag, skipIndex) => {
    g.strokeStyle = '#0d0d24'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(x0, y0);
    g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); g.stroke();
    for (let i = 1; i < 9; i++) {
      const t = i / 9;
      const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
      const by = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
      if (i === skipIndex) continue;
      line(g, bx, by, bx, by + 7, '#0d0d24', 2);
      circle(g, bx, by + 15, 12, bulbCols[i % 5] + '44');
      circle(g, bx, by + 15, 7.5, bulbCols[i % 5]);
    }
  };
  string(-10, 66, 300, 44, 66, twin ? 5 : -1); // difference: a bulb missing near 190,98
  string(320, 40, 630, 84, 60, -1);
  string(-10, 150, 250, 128, 52, -1);
  // big centre lantern — difference: gone in the twin
  if (!twin) {
    line(g, 330, 0, 330, 34, '#0d0d24', 3);
    circle(g, 330, 68, 44, '#ff596444');
    ellipse(g, 330, 68, 30, 34, '#ff5964');
    ellipse(g, 330, 68, 17, 34, '#ff8fa3');
    rect(g, 314, 32, 32, 8, '#ffd166'); rect(g, 314, 96, 32, 8, '#ffd166');
    line(g, 330, 104, 330, 128, '#ffd166', 4);
    text(g, '福', 330, 68, 30, '#fff3d6');
  }
  // cobbled lane
  rect(g, 0, 448, SCENE_W, 72, '#3b3355');
  for (let i = 0; i < 40; i++) ellipse(g, rnd() * 620, 456 + rnd() * 56, 22 + rnd() * 18, 6, '#4a4170');
  ellipse(g, 310, 492, 260, 20, '#ffd98a22');
  // a market stall: posts, striped awning, counter of goods
  const stall = (x, w, awnA, awnB, counter) => {
    rect(g, x + 6, 252, 9, 210, '#5b3a22');
    rect(g, x + w - 15, 252, 9, 210, '#5b3a22');
    for (let i = 0; i < 6; i++) {
      const sx = x - 8 + (i * (w + 16)) / 6;
      poly(g, [[sx, 262], [sx + (w + 16) / 6, 262], [sx + (w + 16) / 6 - 12, 206], [sx + 12, 206]],
        i % 2 ? awnA : awnB);
    }
    for (let i = 0; i < 6; i++) circle(g, x + 6 + (i * (w - 4)) / 5, 264, 10, i % 2 ? awnA : awnB);
    rect(g, x, 368, w, 94, counter);
    rect(g, x - 6, 358, w + 12, 16, '#8a5a33');
    for (let i = 0; i < 4; i++) line(g, x + 14 + i * (w / 4), 374, x + 14 + i * (w / 4), 462, '#00000033', 3);
  };
  // left stall — difference: awning stripes re-coloured in the twin
  stall(28, 196, twin ? '#06d6a0' : '#ef476f', '#fff3d6', '#7a3b2e');
  // centre stall and its sign — difference: the dish named
  stall(238, 200, '#f4a259', '#7a2e1d', '#5e503f');
  rrect(g, 252, 156, 116, 50, 9, '#fff3d6');
  g.strokeStyle = '#7a2e1d'; g.lineWidth = 4; g.strokeRect(252, 156, 116, 50);
  text(g, twin ? 'DUMPLINGS' : 'NOODLES', 310, 182, twin ? 17.5 : 24, '#7a2e1d', 'Verdana');
  // right stall
  stall(452, 150, '#118ab2', '#caf0f8', '#403d39');
  // goods: jars and bowls on the left counter
  const jarCols = ['#ffd166', '#06d6a0', '#ef476f', '#4cc9f0'];
  jarCols.forEach((c, i) => {
    rrect(g, 48 + i * 44, 318, 32, 42, 7, c);
    rect(g, 52 + i * 44, 308, 24, 12, 3, '#5b3a22');
    circle(g, 64 + i * 44, 338, 8, '#ffffff88');
  });
  // steaming soup pot — difference: its colour
  ellipse(g, 300, 398, 52, 12, '#00000055');
  rrect(g, 262, 356, 76, 58, 12, twin ? '#9d4edd' : '#2a9d8f');
  ellipse(g, 300, 358, 38, 10, twin ? '#c77dff' : '#57cc99');
  ellipse(g, 300, 356, 30, 7, '#ffe9b0');
  g.strokeStyle = '#ffffffaa'; g.lineWidth = 4; g.lineCap = 'round';
  [282, 300, 318].forEach((x) => {
    g.beginPath(); g.moveTo(x, 340);
    g.quadraticCurveTo(x - 8, 324, x, 310);
    g.quadraticCurveTo(x + 8, 296, x, 284); g.stroke();
  });
  // bowls and skewers on the centre counter
  [366, 404].forEach((x) => {
    poly(g, [[x - 20, 344], [x + 20, 344], [x + 12, 362], [x - 12, 362]], '#caf0f8');
    ellipse(g, x, 344, 20, 5, '#f4a259');
  });
  for (let i = 0; i < 4; i++) {
    line(g, 468 + i * 16, 356, 478 + i * 16, 306, '#e9d8a6', 3);
    circle(g, 476 + i * 16, 318, 8, '#bc4749');
    circle(g, 473 + i * 16, 334, 8, '#f4a259');
  }
  // parasol over the right stall — difference: violet in the twin
  line(g, 520, 392, 520, 300, '#5b3a22', 6);
  poly(g, [[448, 306], [520, 238], [592, 306], [556, 292], [520, 306], [484, 292]],
    twin ? '#9d4edd' : '#ffd166');
  circle(g, 520, 236, 7, '#ef476f');
  // balloons tied to the centre stall — difference: one gone
  const balloons = [[424, 128, '#ef476f'], [452, 152, '#ffd166'], [478, 124, '#06d6a0'], [450, 104, '#4cc9f0']];
  balloons.forEach(([x, y, c], i) => {
    if (twin && i === 1) return;
    line(g, x, y + 26, 438, 262, '#e9d8a6', 2);
    ellipse(g, x, y, 21, 26, c);
    ellipse(g, x - 7, y - 9, 6, 10, '#ffffff77');
  });
  // fruit crate — difference: oranges become green apples
  rrect(g, 386, 398, 92, 58, 5, '#8a5a33');
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) {
    const x = 404 + i * 20, y = 398 - r * 17;
    circle(g, x, y, 12, twin ? '#80b918' : '#fb8500');
    ellipse(g, x + 5, y - 11, 6, 3.5, '#386641');
  }
  line(g, 386, 424, 478, 424, '#6f4525', 4);
  // shoppers, simple and cheerful
  const shopper = (x, coat, skin, hat) => {
    circle(g, x, 398, 13, skin);
    poly(g, [[x - 16, 398], [x + 16, 398], [x, 374]], hat);
    rrect(g, x - 16, 410, 32, 56, 12, coat);
    line(g, x - 14, 424, x - 30, 448, coat, 9);
    line(g, x + 14, 424, x + 28, 442, coat, 9);
    rrect(g, x + 22, 440, 24, 28, 4, '#e9d8a6');
  };
  shopper(150, '#118ab2', '#f2c29b', '#ffd166');
  shopper(560, '#bc4749', '#c68642', '#06d6a0');
  // market cat on a crate — difference: present or gone
  rrect(g, 58, 446, 76, 40, 4, '#6f4525');
  line(g, 58, 446, 134, 486, '#54341c', 4); line(g, 134, 446, 58, 486, '#54341c', 4);
  if (!twin) cat(g, 96, 420, 1.05, '#f4a259');
  // hanging paper lanterns on the stalls
  [[52, 292], [210, 292], [466, 292], [590, 292]].forEach(([x, y], i) => {
    circle(g, x, y, 20, bulbCols[i % 5] + '44');
    ellipse(g, x, y, 13, 16, bulbCols[i % 5]);
    line(g, x, y + 16, x, y + 30, '#ffd166', 3);
  });
}
export function paintPark(g, twin) {
  const rnd = seeded(424242);
  const sky = g.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#4cc9f0'); sky.addColorStop(1, '#caf0f8');
  rect(g, 0, 0, SCENE_W, 310, sky);
  circle(g, 66, 62, 30, '#ffd60a');
  circle(g, 66, 62, 40, '#ffd60a33');
  cloud(g, 268, 66, 0.9, '#ffffff');
  cloud(g, 452, 52, 0.7, '#ffffffdd');
  gull(g, 330, 112, 0.8, '#33506e');
  gull(g, 366, 96, 0.65, '#33506e');
  // kite — difference: its colour
  g.strokeStyle = '#33506e'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(150, 118);
  g.quadraticCurveTo(128, 168, 108, 216); g.stroke();
  poly(g, [[150, 48], [184, 86], [150, 124], [116, 86]], twin ? '#06d6a0' : '#ef476f');
  poly(g, [[150, 48], [184, 86], [150, 86]], twin ? '#ffd166' : '#ffd166');
  line(g, 116, 86, 184, 86, '#ffffff88', 2.5);
  [0, 1, 2].forEach((i) => {
    const x = 140 - i * 12, y = 140 + i * 26;
    poly(g, [[x - 9, y], [x + 9, y], [x, y + 13]], ['#ffd166', '#4cc9f0', '#ef476f'][i]);
  });
  // city skyline behind the trees
  const towers = [[196, 150, 52], [254, 118, 44], [304, 164, 58], [420, 138, 48]];
  towers.forEach(([x, top, w]) => {
    rect(g, x, top, w, 310 - top, '#90a8c8');
    for (let wy = top + 14; wy < 292; wy += 26)
      for (let wx = x + 9; wx < x + w - 10; wx += 18)
        rect(g, wx, wy, 10, 14, rnd() > 0.35 ? '#eaf6ff' : '#6d8ab0');
  });
  // clock tower — difference: the hour it tells
  rect(g, 494, 150, 54, 190, '#c08552');
  poly(g, [[486, 152], [521, 104], [556, 152]], '#7a3b2e');
  circle(g, 521, 122, 0, '#000'); // (roof peak anchor, invisible)
  circle(g, 521, 186, 27, '#fff8e7');
  g.strokeStyle = '#5b3a22'; g.lineWidth = 4;
  g.beginPath(); g.arc(521, 186, 27, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(g, 521 + Math.sin(a) * 21, 186 - Math.cos(a) * 21, 2.2, '#5b3a22');
  }
  const hourA = ((twin ? 4 : 10) / 12) * Math.PI * 2;
  line(g, 521, 186, 521 + Math.sin(hourA) * 15, 186 - Math.cos(hourA) * 15, '#343a40', 5);
  line(g, 521, 186, 521 + 8, 186 - 19, '#343a40', 3.5);
  circle(g, 521, 186, 3.5, '#bc4749');
  rrect(g, 508, 292, 26, 48, 12, '#5b3a22');
  windowPane(g, 521, 248, true);
  // lawn and winding path
  const lawn = g.createLinearGradient(0, 300, 0, 520);
  lawn.addColorStop(0, '#74c69d'); lawn.addColorStop(1, '#40916c');
  rect(g, 0, 300, SCENE_W, 220, lawn);
  poly(g, [[252, 520], [300, 392], [322, 392], [392, 520]], '#e9d8a6');
  poly(g, [[0, 386], [196, 352], [210, 378], [0, 424]], '#e9d8a6aa');
  for (let i = 0; i < 60; i++) {
    const x = rnd() * 620, y = 316 + rnd() * 196;
    line(g, x, y, x + 3, y - 8, '#2d6a4f', 2.5);
    if (rnd() > 0.72) circle(g, x + 6, y - 4, 3.4, ['#ffd166', '#ffffff', '#ff8fa3'][i % 3]);
  }
  // trees; the big one — difference: its apples
  const tree = (x, y, s, apples) => {
    poly(g, [[x - 9 * s, y], [x + 9 * s, y], [x + 5 * s, y - 74 * s], [x - 5 * s, y - 74 * s]], '#7f5539');
    circle(g, x, y - 104 * s, 46 * s, '#2d6a4f');
    circle(g, x - 38 * s, y - 78 * s, 33 * s, '#40916c');
    circle(g, x + 38 * s, y - 80 * s, 35 * s, '#35805c');
    circle(g, x + 4 * s, y - 128 * s, 34 * s, '#40916c');
    if (apples) {
      const spots = [[-30, -96], [18, -122], [36, -72], [-6, -82], [-44, -66], [8, -146]];
      spots.forEach(([dx, dy]) => {
        circle(g, x + dx * s, y + dy * s, 8.5 * s, '#e63946');
        ellipse(g, x + dx * s + 6 * s, y + dy * s - 8 * s, 6 * s, 3.5 * s, '#74c69d');
      });
    }
  };
  tree(108, 348, 1.12, !twin);
  tree(596, 356, 0.92, false);
  tree(404, 330, 0.72, false);
  // path sign — difference: its wording
  line(g, 252, 300, 252, 226, '#5b3a22', 7);
  rrect(g, 196, 230, 112, 42, 8, '#fff3d6');
  g.strokeStyle = '#386641'; g.lineWidth = 4; g.strokeRect(196, 230, 112, 42);
  text(g, twin ? 'ROSE WAY' : 'ROSE WALK', 252, 252, 18.5, '#386641', 'Verdana');
  poly(g, [[238, 228], [252, 210], [266, 228]], '#386641');
  // balloon bunch by the fountain — difference: one gone
  const bunch = [[356, 128, '#ef476f'], [380, 150, '#ffd166'], [404, 126, '#4cc9f0'], [380, 104, '#9d4edd']];
  bunch.forEach(([x, y, c], i) => {
    if (twin && i === 1) return;
    line(g, x, y + 24, 382, 252, '#33506e', 2);
    ellipse(g, x, y, 20, 25, c);
    ellipse(g, x - 6, y - 8, 5.5, 9, '#ffffff77');
  });
  circle(g, 382, 262, 11, '#c68642');
  rrect(g, 366, 272, 32, 48, 11, '#f4a259');
  // fountain — difference: side jets in the original only
  ellipse(g, 310, 402, 96, 24, '#90e0ef');
  ellipse(g, 310, 398, 96, 24, '#caf0f8');
  g.strokeStyle = '#5e8ca8'; g.lineWidth = 5;
  g.beginPath(); g.ellipse(310, 398, 96, 24, 0, 0, Math.PI * 2); g.stroke();
  rect(g, 300, 332, 20, 62, '#adb5bd');
  ellipse(g, 310, 334, 44, 13, '#ced4da');
  ellipse(g, 310, 330, 44, 13, '#caf0f8');
  g.strokeStyle = '#48cae4'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(310, 330); g.quadraticCurveTo(310, 268, 310, 252); g.stroke();
  g.beginPath(); g.moveTo(310, 262); g.quadraticCurveTo(272, 292, 262, 330); g.stroke();
  g.beginPath(); g.moveTo(310, 262); g.quadraticCurveTo(348, 292, 358, 330); g.stroke();
  if (!twin) {
    g.beginPath(); g.moveTo(272, 334); g.quadraticCurveTo(232, 362, 228, 396); g.stroke();
    g.beginPath(); g.moveTo(348, 334); g.quadraticCurveTo(388, 362, 392, 396); g.stroke();
  }
  circle(g, 310, 248, 7, '#90e0ef');
  // picnic blanket — difference: checks or stripes
  g.save();
  g.translate(150, 352); g.rotate(-0.06);
  rrect(g, -58, -30, 116, 62, 6, '#fff8e7');
  g.beginPath(); g.roundRect(-58, -30, 116, 62, 6); g.clip();
  if (twin) {
    for (let i = 0; i < 6; i++) rect(g, -58 + i * 20, -30, 10, 62, '#118ab2');
  } else {
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++)
      if ((i + j) % 2 === 0) rect(g, -58 + i * 20, -30 + j * 21, 20, 21, '#ef476f');
  }
  g.restore();
  rrect(g, 104, 330, 34, 24, 5, '#b07d4f'); // basket
  line(g, 104, 330, 138, 330, '#7f5539', 5);
  circle(g, 168, 340, 11, '#ffd166');
  circle(g, 186, 356, 9, '#e63946');
  // bench with a reader
  rect(g, 428, 338, 96, 10, '#7f5539');
  rect(g, 428, 362, 96, 10, '#7f5539');
  rect(g, 434, 372, 9, 30, '#343a40'); rect(g, 509, 372, 9, 30, '#343a40');
  circle(g, 466, 322, 12, '#f2c29b');
  poly(g, [[448, 320], [484, 320], [466, 300]], '#ffd166');
  rrect(g, 450, 334, 32, 34, 10, '#6a4c93');
  poly(g, [[472, 340], [498, 332], [498, 354], [472, 360]], '#fff8e7');
  // lamppost — difference: lit early in the twin
  line(g, 566, 402, 566, 292, '#343a40', 7);
  if (twin) circle(g, 566, 276, 34, '#ffd60a55');
  rrect(g, 552, 260, 28, 34, 7, twin ? '#ffe08a' : '#caf0f8');
  g.strokeStyle = '#343a40'; g.lineWidth = 3.5; g.strokeRect(552, 260, 28, 34);
  poly(g, [[548, 262], [566, 244], [584, 262]], '#343a40');
  // pond with ducks — difference: one duck fewer
  ellipse(g, 472, 452, 118, 42, '#48cae4');
  ellipse(g, 472, 446, 108, 36, '#90e0ef');
  for (let i = 0; i < 8; i++) line(g, 392 + rnd() * 150, 428 + rnd() * 44, 420 + rnd() * 150, 428 + rnd() * 44, '#ffffff77', 3);
  const duck = (x, y, s) => {
    ellipse(g, x, y, 24 * s, 14 * s, '#ffffff');
    circle(g, x + 20 * s, y - 13 * s, 10 * s, '#ffffff');
    poly(g, [[x + 28 * s, y - 14 * s], [x + 42 * s, y - 10 * s], [x + 28 * s, y - 7 * s]], '#fb8500');
    circle(g, x + 23 * s, y - 15 * s, 2 * s, '#20303c');
    poly(g, [[x - 22 * s, y - 4 * s], [x - 34 * s, y - 16 * s], [x - 12 * s, y - 12 * s]], '#e9ecef');
    ellipse(g, x - 2 * s, y - 3 * s, 13 * s, 7 * s, '#dee2e6');
  };
  duck(452, 430, 1);
  if (!twin) duck(520, 462, 0.8);
  ellipse(g, 408, 472, 20, 7, '#40916c');
  circle(g, 408, 466, 7, '#ff8fa3');
  // little dog — difference: present or run off
  if (!twin) {
    ellipse(g, 180, 448, 27, 16, '#c08552');
    circle(g, 206, 434, 14, '#c08552');
    ellipse(g, 200, 424, 7, 13, '#7f5539');
    ellipse(g, 218, 440, 10, 7, '#e6ccb2');
    circle(g, 226, 438, 3.5, '#343a40');
    circle(g, 210, 432, 2.4, '#20303c');
    line(g, 156, 440, 138, 420, '#c08552', 7);
    line(g, 162, 460, 162, 480, '#a9713f', 8);
    line(g, 196, 460, 196, 480, '#a9713f', 8);
    circle(g, 176, 442, 9, '#7f5539');
    rect(g, 194, 442, 20, 7, '#e63946');
  }
  // tulip bed — difference: the flower colour
  ellipse(g, 330, 478, 86, 26, '#5e503f');
  const tulip = twin ? '#9d4edd' : '#e63946';
  for (let i = 0; i < 9; i++) {
    const x = 268 + i * 16, y = 466 + (i % 2) * 12;
    line(g, x, y + 16, x, y, '#2d6a4f', 3.5);
    poly(g, [[x - 8, y - 14], [x - 3, y - 4], [x, y - 15], [x + 3, y - 4], [x + 8, y - 14], [x + 6, y + 2], [x - 6, y + 2]], tulip);
  }
}

const PAINTERS = { harbour: paintHarbour, market: paintMarket, park: paintPark };

export function paintScene(g, level, twin) {
  g.clearRect(0, 0, SCENE_W, SCENE_H);
  PAINTERS[level.id](g, twin);
}
