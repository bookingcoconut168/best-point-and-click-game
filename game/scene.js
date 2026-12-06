// scene.js — paints Pip's cottage garden at dusk on one canvas.
// Every brush stroke is code: sky, cottage, clock tower, Pip, Marla the magpie,
// lanterns and fireflies. The scene re-paints from a small state object so the
// door, the clock and the festival lights can change as the story advances.

export const SCENE_W = 1280;
export const SCENE_H = 640;

// Fixed star and firefly positions, so every paint is the same picture twice.
const STARS = [
  [70, 60], [180, 40], [300, 90], [430, 45], [560, 70], [690, 38], [820, 62],
  [950, 42], [1080, 78], [1200, 48], [240, 130], [520, 120], [880, 118], [1150, 130],
  [140, 170], [1010, 165], [640, 150], [380, 160],
];
const FIREFLIES = [
  [150, 470], [230, 520], [420, 500], [540, 560], [700, 500], [830, 560],
  [980, 500], [1120, 540], [330, 580], [620, 600], [900, 600], [1080, 470],
];

function sky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, '#241a4d');
  g.addColorStop(0.45, '#5b3a6e');
  g.addColorStop(0.72, '#c96f3f');
  g.addColorStop(1, '#e8a54b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
  ctx.fillStyle = '#fff8d6';
  for (const [x, y] of STARS) {
    ctx.globalAlpha = 0.9;
    ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Moon, high over the village, clear of the clock tower.
  ctx.fillStyle = '#f7ecd2';
  ctx.beginPath(); ctx.arc(1160, 78, 38, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e2d3a8';
  ctx.beginPath(); ctx.arc(1148, 68, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1174, 90, 5, 0, Math.PI * 2); ctx.fill();
}

function hillsAndVillage(ctx) {
  ctx.fillStyle = '#3a2a5e';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(220, 250, 460, 320);
  ctx.quadraticCurveTo(700, 390, 940, 315);
  ctx.quadraticCurveTo(1150, 260, 1280, 320);
  ctx.lineTo(1280, 400); ctx.lineTo(0, 400); ctx.closePath(); ctx.fill();
  // Far rooftops, asleep under the dusk.
  ctx.fillStyle = '#2c2049';
  for (const [x, w, h] of [[60, 90, 46], [180, 70, 38], [1120, 80, 42], [1210, 60, 34]]) {
    ctx.fillRect(x, 330 - h, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 6, 330 - h); ctx.lineTo(x + w / 2, 330 - h - 26); ctx.lineTo(x + w + 6, 330 - h);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#ffd75e';
  ctx.fillRect(88, 306, 10, 12);
  ctx.fillRect(1150, 302, 10, 12);
}

function ground(ctx) {
  const g = ctx.createLinearGradient(0, 380, 0, SCENE_H);
  g.addColorStop(0, '#5d7a43');
  g.addColorStop(1, '#33471f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 380, SCENE_W, SCENE_H - 380);
  // Cobble path from the bottom of the frame up to the cottage door.
  ctx.fillStyle = '#8d7d66';
  ctx.beginPath();
  ctx.moveTo(560, 640); ctx.lineTo(600, 470); ctx.lineTo(660, 470); ctx.lineTo(700, 640);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,45,30,.55)'; ctx.lineWidth = 2;
  for (const [x, y] of [[590, 620], [640, 600], [615, 560], [655, 530], [625, 500]]) {
    ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.stroke();
  }
  // Flower beds flanking the path.
  for (const [x, y, c] of [
    [180, 520, '#e86a8a'], [230, 560, '#f2c14e'], [280, 520, '#b678e0'],
    [1010, 540, '#e86a8a'], [1070, 580, '#f2c14e'], [1130, 530, '#b678e0'],
  ]) {
    ctx.fillStyle = '#2f4a22';
    ctx.beginPath(); ctx.ellipse(x, y + 14, 26, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * 7, y + Math.sin(a) * 7, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#ffe9b8';
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
  }
}

function cottage(ctx, state) {
  // Stone walls, steep roof, round window — Pip's cottage, left of the path.
  ctx.fillStyle = '#7d6a55';
  ctx.fillRect(330, 300, 210, 180);
  ctx.fillStyle = '#6b5a48';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    ctx.strokeStyle = 'rgba(40,28,18,.35)'; ctx.lineWidth = 1.5;
    ctx.strokeRect(330 + c * 42 + (r % 2) * 10, 300 + r * 36, 42, 36);
  }
  // Roof with a chimney puffing one lazy curl of smoke.
  ctx.fillStyle = '#8a3d2e';
  ctx.beginPath();
  ctx.moveTo(310, 305); ctx.lineTo(435, 205); ctx.lineTo(560, 305); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5e4632';
  ctx.fillRect(495, 215, 26, 55);
  ctx.fillStyle = 'rgba(240,235,220,.75)';
  ctx.beginPath(); ctx.arc(512, 195, 10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(522, 178, 13, 0, Math.PI * 2); ctx.fill();
  // Round window, warm inside.
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(435, 350, 26, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#4a3421'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(435, 350, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(409, 350); ctx.lineTo(461, 350); ctx.moveTo(435, 324); ctx.lineTo(435, 376); ctx.stroke();
  // Door: locked and dark, or open with lamplight spilling out.
  ctx.fillStyle = '#4a3421';
  ctx.fillRect(368, 380, 66, 100);
  if (state.doorOpen) {
    ctx.fillStyle = '#ffdf8a';
    ctx.fillRect(374, 386, 54, 94);
    ctx.fillStyle = 'rgba(255,215,120,.35)';
    ctx.beginPath(); ctx.moveTo(374, 480); ctx.lineTo(428, 480); ctx.lineTo(470, 560); ctx.lineTo(340, 560); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4a3421';
    ctx.fillRect(420, 386, 8, 94);
  } else {
    ctx.fillStyle = '#5e4632';
    ctx.fillRect(374, 386, 54, 94);
    ctx.fillStyle = '#d9a441';
    ctx.beginPath(); ctx.arc(420, 436, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2b1d12';
    ctx.beginPath(); ctx.arc(420, 436, 2.4, 0, Math.PI * 2); ctx.fill();
  }
  // Flowerpot by the door — it hides more than flowers.
  ctx.fillStyle = '#a34d33';
  ctx.beginPath(); ctx.moveTo(486, 452); ctx.lineTo(530, 452); ctx.lineTo(524, 486); ctx.lineTo(492, 486); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3f6b2f';
  ctx.beginPath(); ctx.arc(508, 446, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e86a8a';
  ctx.beginPath(); ctx.arc(500, 438, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(516, 440, 5, 0, Math.PI * 2); ctx.fill();
  if (state.crankFound) {
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(508, 470, 8, 0, Math.PI * 2); ctx.stroke();
  }
}

function clockTower(ctx, state) {
  // The village clock tower, right of the path: tall, stone, one sleepy face.
  ctx.fillStyle = '#6d5c78';
  ctx.fillRect(930, 120, 130, 330);
  ctx.fillStyle = '#5b4a66';
  ctx.fillRect(920, 100, 150, 24);
  ctx.beginPath();
  ctx.moveTo(920, 100); ctx.lineTo(995, 52); ctx.lineTo(1070, 100); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(995, 60, 6, 0, Math.PI * 2); ctx.fill();
  // Clock face: stopped at twenty past five until Pip winds it.
  ctx.fillStyle = state.clockWound ? '#fff3c4' : '#e8ddc0';
  ctx.beginPath(); ctx.arc(995, 185, 52, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3a2a4d'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(995, 185, 52, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#3a2a4d';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(995 + Math.sin(a) * 42, 185 - Math.cos(a) * 42, 3, 0, Math.PI * 2); ctx.fill();
  }
  const hourA = state.clockWound ? -0.9 : 1.9;
  const minA = state.clockWound ? 0 : 2.1;
  ctx.strokeStyle = '#3a2a4d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(995, 185); ctx.lineTo(995 + Math.sin(hourA) * 26, 185 - Math.cos(hourA) * 26); ctx.stroke();
  ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(995, 185); ctx.lineTo(995 + Math.sin(minA) * 38, 185 - Math.cos(minA) * 38); ctx.stroke();
  // Arched window below the face: the pendulum hangs still, then swings.
  ctx.fillStyle = '#241a33';
  ctx.beginPath(); ctx.moveTo(965, 330); ctx.lineTo(965, 285); ctx.arc(995, 285, 30, Math.PI, 0); ctx.lineTo(1025, 330); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 3;
  const swing = state.clockWound ? 0.35 : 0;
  ctx.beginPath(); ctx.moveTo(995, 268); ctx.lineTo(995 + Math.sin(swing) * 34, 268 + Math.cos(swing) * 34); ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(995 + Math.sin(swing) * 34, 268 + Math.cos(swing) * 34, 8, 0, Math.PI * 2); ctx.fill();
  if (state.clockOiled && !state.clockWound) {
    ctx.fillStyle = '#ffd75e';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('oiled — it only needs winding', 995, 402);
    ctx.textAlign = 'left';
  }
}

function fenceAndMagpie(ctx, state) {
  // Garden fence with Marla the magpie perched on it, watching everything.
  ctx.fillStyle = '#5e4632';
  for (let x = 760; x <= 900; x += 28) ctx.fillRect(x, 420, 8, 70);
  ctx.fillRect(750, 432, 170, 8);
  ctx.fillRect(750, 462, 170, 8);
  // Marla: black head and wings, white belly, a very long tail, one bright eye.
  const mx = 800, my = 418;
  ctx.strokeStyle = '#1c1c26'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(mx - 8, my + 4); ctx.lineTo(mx - 34, my + 26); ctx.stroke();
  ctx.fillStyle = '#f4f0e4';
  ctx.beginPath(); ctx.ellipse(mx, my, 13, 17, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath(); ctx.ellipse(mx - 2, my - 6, 12, 13, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(mx + 2, my - 14, 9, 8, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c4a6e';
  ctx.beginPath(); ctx.ellipse(mx + 12, my - 2, 7, 14, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd75e';
  ctx.beginPath(); ctx.arc(mx + 7, my - 16, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath(); ctx.moveTo(mx + 10, my - 15); ctx.lineTo(mx + 20, my - 12); ctx.lineTo(mx + 10, my - 11); ctx.closePath(); ctx.fill();
  if (state.magpieTold) {
    ctx.fillStyle = '#ffe9b8';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('“Caw!”', mx + 26, my - 26);
  }
}

function pip(ctx, state) {
  // Pip, the clockmaker's apprentice: teal coat, red scarf, hair in a bun,
  // standing on the path with a lantern that is never quite lit enough.
  const x = 615, y = 560;
  // Legs and boots.
  ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 6, y - 52); ctx.lineTo(x - 10, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 6, y - 52); ctx.lineTo(x + 12, y); ctx.stroke();
  ctx.fillStyle = '#2b1d12';
  ctx.beginPath(); ctx.ellipse(x - 11, y + 2, 10, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 13, y + 2, 10, 5, 0, 0, Math.PI * 2); ctx.fill();
  // Teal coat, flared at the hem, brass buttons.
  ctx.fillStyle = '#2e6b6b';
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 118); ctx.lineTo(x + 16, y - 118);
  ctx.lineTo(x + 22, y - 48); ctx.lineTo(x - 22, y - 48); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(x, y - 104, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 88, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 72, 2.5, 0, Math.PI * 2); ctx.fill();
  // Arms: one holding the lantern out toward the clock.
  ctx.strokeStyle = '#2e6b6b'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(x - 14, y - 112); ctx.lineTo(x - 30, y - 78); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 14, y - 112); ctx.lineTo(x + 34, y - 92); ctx.stroke();
  // Lantern in the outstretched hand.
  ctx.fillStyle = state.won ? '#ffe9a8' : '#c9a86a';
  ctx.fillRect(x + 30, y - 92, 14, 18);
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(x + 28, y - 96, 18, 5);
  ctx.fillRect(x + 28, y - 74, 18, 4);
  if (state.won) {
    ctx.fillStyle = 'rgba(255,220,120,.3)';
    ctx.beginPath(); ctx.arc(x + 37, y - 83, 26, 0, Math.PI * 2); ctx.fill();
  }
  // Head, hair bun, red scarf.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(x, y - 136, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath(); ctx.arc(x, y - 140, 15, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 154, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b83a2e';
  ctx.fillRect(x - 15, y - 124, 30, 9);
  ctx.beginPath(); ctx.moveTo(x + 8, y - 118); ctx.lineTo(x + 24, y - 96); ctx.lineTo(x + 14, y - 94); ctx.closePath(); ctx.fill();
  // Eyes looking up at the clock tower.
  ctx.fillStyle = '#2b1d12';
  ctx.beginPath(); ctx.arc(x + 5, y - 138, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 11, y - 138, 1.8, 0, Math.PI * 2); ctx.fill();
  if (state.won) {
    ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(x + 7, y - 128, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
}

function lanternsAndFireflies(ctx, state) {
  // Two lantern posts by the path; their light is the festival itself.
  for (const [x, lit] of [[560, state.won], [720, state.won]]) {
    ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x, 560); ctx.lineTo(x, 470); ctx.stroke();
    ctx.fillStyle = lit ? '#ffe9a8' : '#8a7a5a';
    ctx.beginPath(); ctx.arc(x, 458, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, 458, 12, 0, Math.PI * 2); ctx.stroke();
    if (lit) {
      ctx.fillStyle = 'rgba(255,220,120,.28)';
      ctx.beginPath(); ctx.arc(x, 458, 42, 0, Math.PI * 2); ctx.fill();
    }
  }
  for (const [x, y] of FIREFLIES) {
    ctx.fillStyle = state.won ? '#ffe98a' : 'rgba(255,233,138,.55)';
    ctx.beginPath(); ctx.arc(x, y, state.won ? 3.4 : 2.2, 0, Math.PI * 2); ctx.fill();
  }
  if (state.won) {
    // Festival bunting strung from the cottage to the tower.
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(540, 250); ctx.quadraticCurveTo(760, 320, 940, 190); ctx.stroke();
    const flags = ['#e86a8a', '#f2c14e', '#7ab8e0', '#b678e0', '#7ac98a'];
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9;
      const bx = (1 - t) * (1 - t) * 540 + 2 * (1 - t) * t * 760 + t * t * 940;
      const by = (1 - t) * (1 - t) * 250 + 2 * (1 - t) * t * 320 + t * t * 190;
      ctx.fillStyle = flags[i % flags.length];
      ctx.beginPath(); ctx.moveTo(bx - 8, by); ctx.lineTo(bx + 8, by); ctx.lineTo(bx, by + 16); ctx.closePath(); ctx.fill();
    }
  }
}

/** Paint the whole scene for the given story state. */
export function paintScene(ctx, state) {
  ctx.clearRect(0, 0, SCENE_W, SCENE_H);
  sky(ctx);
  hillsAndVillage(ctx);
  ground(ctx);
  cottage(ctx, state);
  clockTower(ctx, state);
  fenceAndMagpie(ctx, state);
  pip(ctx, state);
  lanternsAndFireflies(ctx, state);
}
