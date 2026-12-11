/**
 * Muchen AI V4 — Theme-Adaptive Bespoke Live Engineering Schematics
 * Preserves the 6 razor-sharp engineering schematics while adapting seamlessly
 * to all 4 UI directions: openai | anthropic | appen | applepro
 */

const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

const PALETTES = {
  openai: {
    bg: '#0a0b0f',
    dot: 'rgba(255,255,255,0.06)',
    surface: 'rgba(255,255,255,0.03)',
    surfaceAct: 'rgba(255,255,255,0.08)',
    line: 'rgba(255,255,255,0.13)',
    lineStrong: 'rgba(255,255,255,0.44)',
    text: '#f5f7fa',
    textMid: 'rgba(255,255,255,0.62)',
    textDim: 'rgba(255,255,255,0.38)',
    accent: '#ffffff',
    barA: 'rgba(220,228,240,0.52)',
    barB: 'rgba(155,168,190,0.36)',
    nodeBg: '#0a0b0f'
  },
  anthropic: {
    bg: '#f2eee4',
    dot: 'rgba(28,25,23,0.08)',
    surface: 'rgba(28,25,23,0.03)',
    surfaceAct: 'rgba(196,93,62,0.10)',
    line: 'rgba(28,25,23,0.14)',
    lineStrong: 'rgba(196,93,62,0.58)',
    text: '#1c1917',
    textMid: 'rgba(28,25,23,0.72)',
    textDim: 'rgba(28,25,23,0.46)',
    accent: '#c45d3e',
    barA: 'rgba(28,25,23,0.60)',
    barB: 'rgba(196,93,62,0.44)',
    nodeBg: '#f2eee4'
  },
  appen: {
    bg: '#091426',
    dot: 'rgba(147,197,253,0.08)',
    surface: 'rgba(59,130,246,0.05)',
    surfaceAct: 'rgba(59,130,246,0.16)',
    line: 'rgba(148,184,235,0.18)',
    lineStrong: 'rgba(96,165,250,0.65)',
    text: '#f8fafc',
    textMid: 'rgba(219,234,254,0.74)',
    textDim: 'rgba(148,163,184,0.54)',
    accent: '#60a5fa',
    barA: 'rgba(96,165,250,0.65)',
    barB: 'rgba(148,184,235,0.36)',
    nodeBg: '#091426'
  },
  applepro: {
    bg: '#11131b',
    dot: 'rgba(220,232,255,0.055)',
    surface: 'rgba(255,255,255,0.035)',
    surfaceAct: 'rgba(205,222,255,0.10)',
    line: 'rgba(255,255,255,0.12)',
    lineStrong: 'rgba(216,228,250,0.46)',
    text: '#f5f7fc',
    textMid: 'rgba(225,232,245,0.66)',
    textDim: 'rgba(165,176,198,0.42)',
    accent: '#dbe7ff',
    barA: 'rgba(205,220,248,0.56)',
    barB: 'rgba(148,164,196,0.35)',
    nodeBg: '#11131b'
  }
};

let activeTheme = 'openai';
const pal = () => PALETTES[activeTheme] || PALETTES.openai;

function setupCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function drawGridBg(ctx, w, h, step = 20) {
  const p = pal();
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = p.dot;
  for (let y = step * 0.5; y < h; y += step) {
    for (let x = step * 0.5; x < w; x += step) {
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

/* 01 · AGENTIC RL */
function drawRL(ctx, w, h, t) {
  const p = pal();
  drawGridBg(ctx, w, h, 22);
  const pad = Math.round(w * 0.085);
  const bx = pad;
  const bw = w - pad * 2;
  const topY = Math.round(h * 0.11);

  ctx.strokeStyle = p.line;
  ctx.lineWidth = 1;
  ctx.strokeRect(bx + 0.5, topY + 0.5, bw - 1, 26);
  ctx.fillStyle = p.surface;
  ctx.fillRect(bx + 1, topY + 1, bw - 2, 24);

  ctx.font = `10px ${MONO}`;
  ctx.fillStyle = p.textDim;
  ctx.fillText('DOCKER://RL-ENV-042', bx + 10, topY + 16);
  ctx.fillStyle = p.accent;
  ctx.textAlign = 'right';
  ctx.fillText('RLVR', bx + bw - 10, topY + 16);
  ctx.textAlign = 'left';

  const steps = [
    { name: 'plan.split()', stat: 'OK' },
    { name: 'shell.patch()', stat: 'OK' },
    { name: 'pytest -q', stat: '18/18' },
    { name: 'verify.run()', stat: '+1.00' }
  ];

  const activeIdx = Math.floor(t * 0.7) % steps.length;
  const startY = topY + 46;
  const rowGap = Math.min(40, (h - startY - 62) / (steps.length - 0.6));
  const spineX = bx + 14;

  ctx.strokeStyle = p.line;
  ctx.beginPath();
  ctx.moveTo(spineX + 0.5, startY);
  ctx.lineTo(spineX + 0.5, startY + rowGap * (steps.length - 1));
  ctx.stroke();

  const pulseY = startY + ((t * 0.7) % (steps.length - 1)) * rowGap;
  ctx.strokeStyle = p.accent;
  ctx.beginPath();
  ctx.moveTo(spineX + 0.5, Math.max(startY, pulseY - 20));
  ctx.lineTo(spineX + 0.5, pulseY);
  ctx.stroke();

  steps.forEach((s, i) => {
    const y = startY + i * rowGap;
    const isAct = i === activeIdx;
    const isDone = i < activeIdx;

    ctx.fillStyle = isAct ? p.accent : isDone ? p.textMid : p.nodeBg;
    ctx.strokeStyle = isAct ? p.accent : p.lineStrong;
    ctx.fillRect(spineX - 3.5, y - 3.5, 8, 8);
    ctx.strokeRect(spineX - 3.5, y - 3.5, 8, 8);

    const rx = spineX + 14;
    const rw = bx + bw - rx;
    ctx.fillStyle = isAct ? p.surfaceAct : p.surface;
    ctx.strokeStyle = isAct ? p.lineStrong : p.line;
    ctx.fillRect(rx, y - 14, rw, 28);
    ctx.strokeRect(rx + 0.5, y - 13.5, rw - 1, 27);

    ctx.font = `10px ${MONO}`;
    ctx.fillStyle = isAct ? p.text : p.textMid;
    ctx.fillText(s.name, rx + 9, y + 3.5);

    ctx.textAlign = 'right';
    ctx.fillStyle = isAct || i === 3 ? p.accent : p.textDim;
    ctx.fillText(s.stat, rx + rw - 8, y + 3.5);
    ctx.textAlign = 'left';
  });

  const barY = h - 42;
  ctx.strokeStyle = p.line;
  ctx.beginPath();
  ctx.moveTo(bx, barY);
  ctx.lineTo(bx + bw, barY);
  ctx.stroke();

  ctx.font = `9.5px ${MONO}`;
  ctx.fillStyle = p.textDim;
  ctx.fillText('VERIFIER REWARD', bx, barY + 18);
  ctx.textAlign = 'right';
  ctx.fillStyle = p.accent;
  ctx.fillText('PASS · 1.000', bx + bw, barY + 18);
  ctx.textAlign = 'left';
}

/* 02 · VOICE AGENT */
function drawVoice(ctx, w, h, t) {
  const p = pal();
  drawGridBg(ctx, w, h, 22);
  const pad = Math.round(w * 0.085);
  const bx = pad;
  const bw = w - pad * 2;
  const midY = Math.round(h * 0.48);

  ctx.strokeStyle = p.line;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(bx, midY + 0.5);
  ctx.lineTo(bx + bw, midY + 0.5);
  ctx.stroke();

  ctx.font = `9.5px ${MONO}`;
  ctx.fillStyle = p.textMid;
  ctx.fillText('CH_A · USER STREAM', bx, Math.round(h * 0.17));
  ctx.fillStyle = p.textDim;
  ctx.fillText('CH_B · AGENT DUPLEX', bx, Math.round(h * 0.79));

  const bars = Math.max(28, Math.floor(bw / 6));
  const step = bw / bars;
  const bargePos = 0.56 + Math.sin(t * 0.45) * 0.08;

  for (let i = 0; i < bars; i++) {
    const u = i / bars;
    const x = bx + i * step;

    const envU = Math.exp(-Math.pow((u - 0.24) * 5.2, 2)) + 0.85 * Math.exp(-Math.pow((u - bargePos) * 7.5, 2));
    const hU = 4 + 44 * envU * (0.45 + 0.55 * Math.abs(Math.sin(i * 0.72 - t * 3.1)));
    ctx.fillStyle = u > bargePos - 0.08 && u < bargePos + 0.08 ? p.accent : p.barA;
    ctx.fillRect(Math.round(x), Math.round(midY - 6 - hU), 2, Math.round(hU));

    const envA = Math.exp(-Math.pow((u - 0.44) * 4.4, 2)) * (u < bargePos + 0.03 ? 1 : 0.22)
               + 0.72 * Math.exp(-Math.pow((u - 0.82) * 5.8, 2));
    const hA = 3 + 40 * envA * (0.4 + 0.6 * Math.abs(Math.cos(i * 0.63 + t * 2.6)));
    ctx.fillStyle = p.barB;
    ctx.fillRect(Math.round(x), Math.round(midY + 7), 2, Math.round(hA));
  }

  const cutX = Math.round(bx + bw * bargePos);
  ctx.strokeStyle = p.accent;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(cutX + 0.5, Math.round(h * 0.2));
  ctx.lineTo(cutX + 0.5, Math.round(h * 0.74));
  ctx.stroke();
  ctx.setLineDash([]);

  const tagW = 94;
  const tagX = Math.min(bx + bw - tagW, Math.max(bx, cutX - tagW * 0.5));
  const tagY = Math.round(h * 0.2);
  ctx.fillStyle = p.bg;
  ctx.strokeStyle = p.lineStrong;
  ctx.fillRect(tagX, tagY, tagW, 18);
  ctx.strokeRect(tagX + 0.5, tagY + 0.5, tagW - 1, 17);
  ctx.fillStyle = p.accent;
  ctx.font = `9px ${MONO}`;
  ctx.fillText('BARGE-IN 142ms', tagX + 7, tagY + 12);

  const botY = h - 42;
  ctx.strokeStyle = p.line;
  ctx.beginPath();
  ctx.moveTo(bx, botY);
  ctx.lineTo(bx + bw, botY);
  ctx.stroke();
  ctx.font = `9.5px ${MONO}`;
  ctx.fillStyle = p.textDim;
  ctx.fillText('PROSODY · 48KHZ', bx, botY + 18);
  ctx.textAlign = 'right';
  ctx.fillStyle = p.accent;
  ctx.fillText('SYNC ±1ms', bx + bw, botY + 18);
  ctx.textAlign = 'left';
}

/* 03 · EMBODIED AI */
function drawEmbodied(ctx, w, h, t) {
  const p = pal();
  drawGridBg(ctx, w, h, 22);
  const pad = Math.round(w * 0.085);
  const bx = pad;
  const bw = w - pad * 2;
  const cx = w * 0.5;
  const cy = h * 0.50;

  ctx.strokeStyle = p.line;
  ctx.lineWidth = 1;
  const rx = bw * 0.44;
  const ry = h * 0.13;
  const floorY = cy + h * 0.12;
  for (let i = -3; i <= 3; i++) {
    const f = i / 3;
    ctx.beginPath();
    ctx.moveTo(cx - rx + f * rx * 0.35, floorY + f * ry);
    ctx.lineTo(cx + rx + f * rx * 0.35, floorY + f * ry);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.ellipse(cx, floorY, rx * 0.72, ry * 0.9, 0, 0, Math.PI * 2);
  ctx.stroke();

  const cams = [
    { x: bx + 16, y: h * 0.18 },
    { x: bx + bw - 16, y: h * 0.22 }
  ];
  cams.forEach((c) => {
    ctx.strokeStyle = p.line;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(cx - 18, cy);
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(cx + 18, cy + 12);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = p.accent;
    ctx.fillRect(c.x - 2, c.y - 2, 4, 4);
  });

  const baseX = cx - rx * 0.45;
  const baseY = floorY;
  const a1 = -1.25 + Math.sin(t * 0.9) * 0.22;
  const a2 = 0.85 + Math.cos(t * 0.9) * 0.28;
  const l1 = Math.min(w, h) * 0.26;
  const l2 = Math.min(w, h) * 0.22;

  const j1x = baseX + Math.cos(a1) * l1;
  const j1y = baseY + Math.sin(a1) * l1;
  const eex = j1x + Math.cos(a1 + a2) * l2;
  const eey = j1y + Math.sin(a1 + a2) * l2;

  ctx.strokeStyle = p.lineStrong;
  ctx.beginPath();
  for (let s = 0; s <= 24; s++) {
    const f = s / 24;
    const sa1 = -1.25 + Math.sin(f * Math.PI * 2) * 0.22;
    const sa2 = 0.85 + Math.cos(f * Math.PI * 2) * 0.28;
    const px = baseX + Math.cos(sa1) * l1 + Math.cos(sa1 + sa2) * l2;
    const py = baseY + Math.sin(sa1) * l1 + Math.sin(sa1 + sa2) * l2;
    if (s === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.strokeStyle = p.text;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(baseX, baseY);
  ctx.lineTo(j1x, j1y);
  ctx.lineTo(eex, eey);
  ctx.stroke();

  [[baseX, baseY, 4], [j1x, j1y, 4], [eex, eey, 6]].forEach(([jx, jy, r], idx) => {
    ctx.fillStyle = idx === 2 ? p.accent : p.nodeBg;
    ctx.strokeStyle = idx === 2 ? p.accent : p.text;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(jx, jy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  const ox = eex + 18;
  const oy = eey + 18;
  ctx.strokeStyle = p.lineStrong;
  ctx.lineWidth = 1;
  ctx.strokeRect(ox - 10, oy - 10, 20, 20);
  ctx.strokeRect(ox - 5, oy - 15, 20, 20);

  ctx.font = `9.5px ${MONO}`;
  ctx.fillStyle = p.textDim;
  ctx.fillText('6-DOF KINEMATICS', bx, Math.round(h * 0.13));

  const botY = h - 42;
  ctx.strokeStyle = p.line;
  ctx.beginPath();
  ctx.moveTo(bx, botY);
  ctx.lineTo(bx + bw, botY);
  ctx.stroke();
  ctx.fillStyle = p.textDim;
  ctx.fillText('IMU · MULTI-VIEW', bx, botY + 18);
  ctx.textAlign = 'right';
  ctx.fillStyle = p.accent;
  ctx.fillText('Δt 0.4ms', bx + bw, botY + 18);
  ctx.textAlign = 'left';
}

/* 04 · MULTIMODAL GENERATION */
function drawGeneration(ctx, w, h, t) {
  const p = pal();
  drawGridBg(ctx, w, h, 22);
  const pad = Math.round(w * 0.085);
  const bx = pad;
  const bw = w - pad * 2;

  const frameY = Math.round(h * 0.11);
  const frameH = Math.round(h * 0.20);
  const cols = 4;
  const fg = 4;
  const fw = (bw - fg * (cols - 1)) / cols;
  const playU = (t * 0.14) % 1;

  for (let i = 0; i < cols; i++) {
    const fx = bx + i * (fw + fg);
    const active = Math.floor(playU * cols) === i;
    ctx.fillStyle = active ? p.surfaceAct : p.surface;
    ctx.strokeStyle = active ? p.lineStrong : p.line;
    ctx.lineWidth = 1;
    ctx.fillRect(fx, frameY, fw, frameH);
    ctx.strokeRect(fx + 0.5, frameY + 0.5, fw - 1, frameH - 1);

    ctx.strokeStyle = active ? p.accent : p.line;
    ctx.beginPath();
    ctx.moveTo(fx + 4, frameY + frameH * (0.42 + i * 0.07));
    ctx.lineTo(fx + fw - 4, frameY + frameH * (0.52 - i * 0.05));
    ctx.stroke();

    ctx.font = `8.5px ${MONO}`;
    ctx.fillStyle = active ? p.accent : p.textDim;
    ctx.fillText(`F0${i + 1}`, fx + 5, frameY + frameH - 6);
  }

  const tracks = [
    { label: 'VID 4K', segs: [[0.0, 0.46], [0.50, 0.96]] },
    { label: 'AUD SYNC', segs: [[0.04, 0.68], [0.72, 1.0]] },
    { label: 'CAM META', segs: [[0.0, 0.34], [0.38, 0.78], [0.82, 1.0]] },
    { label: 'RLHF A>B', segs: [[0.10, 0.90]] }
  ];

  const trackTop = frameY + frameH + 16;
  const availTrackH = Math.max(64, (h - 54) - trackTop);
  const trackGap = 8;
  const trackH = Math.max(12, Math.min(16, Math.floor((availTrackH - trackGap * 3) / 4)));

  tracks.forEach((tr, idx) => {
    const y = trackTop + idx * (trackH + trackGap);
    ctx.fillStyle = p.surface;
    ctx.fillRect(bx, y, bw, trackH);

    tr.segs.forEach(([s, e]) => {
      const sx = bx + s * bw;
      const sw = (e - s) * bw;
      ctx.fillStyle = idx === 3 ? p.surfaceAct : p.surface;
      ctx.strokeStyle = idx === 3 ? p.lineStrong : p.line;
      ctx.fillRect(sx, y, sw, trackH);
      ctx.strokeRect(sx + 0.5, y + 0.5, sw - 1, trackH - 1);
    });

    ctx.font = `8.5px ${MONO}`;
    ctx.fillStyle = p.textMid;
    ctx.fillText(tr.label, bx + 5, y + 12);
  });

  const headX = Math.round(bx + playU * bw);
  const trackEnd = trackTop + tracks.length * (trackH + trackGap) - trackGap;
  ctx.strokeStyle = p.accent;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(headX + 0.5, frameY - 8);
  ctx.lineTo(headX + 0.5, trackEnd + 4);
  ctx.stroke();
  ctx.fillStyle = p.accent;
  ctx.fillRect(headX - 3, frameY - 10, 7, 4);

  const botY = h - 42;
  ctx.strokeStyle = p.line;
  ctx.beginPath();
  ctx.moveTo(bx, botY);
  ctx.lineTo(bx + bw, botY);
  ctx.stroke();
  ctx.font = `9.5px ${MONO}`;
  ctx.fillStyle = p.textDim;
  ctx.fillText('24FPS · AV-PAIR', bx, botY + 18);
  ctx.textAlign = 'right';
  ctx.fillStyle = p.accent;
  ctx.fillText('PREF 0.96', bx + bw, botY + 18);
  ctx.textAlign = 'left';
}

/* 05 · MULTIMODAL UNDERSTANDING */
function drawUnderstanding(ctx, w, h, t) {
  const p = pal();
  drawGridBg(ctx, w, h, 22);
  const pad = Math.round(w * 0.085);
  const bx = pad;
  const bw = w - pad * 2;
  const docY = Math.round(h * 0.12);
  const docH = Math.round(h * 0.64);

  ctx.fillStyle = p.surface;
  ctx.strokeStyle = p.line;
  ctx.lineWidth = 1;
  ctx.fillRect(bx, docY, bw, docH);
  ctx.strokeRect(bx + 0.5, docY + 0.5, bw - 1, docH - 1);

  const ip = 14;
  ctx.fillStyle = p.textDim;
  ctx.fillRect(bx + ip, docY + 14, bw * 0.45, 3);
  ctx.fillStyle = p.line;
  for (let r = 0; r < 4; r++) {
    const lw = (r === 3 ? 0.52 : 0.85 - (r % 2) * 0.08) * (bw - ip * 2);
    ctx.fillRect(bx + ip, docY + 26 + r * 9, lw, 2);
  }

  const cx = bx + ip;
  const cy = docY + Math.round(docH * 0.42);
  const cw = bw - ip * 2;
  const ch = Math.round(docH * 0.44);

  ctx.strokeStyle = p.line;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy + ch);
  ctx.lineTo(cx + cw, cy + ch);
  ctx.stroke();

  ctx.strokeStyle = p.textMid;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  for (let i = 0; i <= 28; i++) {
    const u = i / 28;
    const px = cx + u * cw;
    const py = cy + ch - (0.18 + 0.68 * Math.pow(u, 0.72) + Math.sin(u * 11) * 0.06) * ch;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  const targetIdx = Math.floor(t * 0.55) % 2;
  const targets = [
    { x: cx + cw * 0.42, y: cy + ch * 0.08, w: cw * 0.52, h: ch * 0.48 },
    { x: bx + ip - 3, y: docY + 21, w: (bw - ip * 2) * 0.78, h: 36 }
  ];
  const tgt = targets[targetIdx];

  ctx.fillStyle = p.surfaceAct;
  ctx.fillRect(tgt.x, tgt.y, tgt.w, tgt.h);
  ctx.strokeStyle = p.accent;
  ctx.lineWidth = 1;
  ctx.strokeRect(tgt.x + 0.5, tgt.y + 0.5, tgt.w - 1, tgt.h - 1);

  const tk = 5;
  ctx.fillStyle = p.accent;
  ctx.fillRect(tgt.x - 1, tgt.y - 1, tk, 1.5);
  ctx.fillRect(tgt.x - 1, tgt.y - 1, 1.5, tk);
  ctx.fillRect(tgt.x + tgt.w - tk + 1, tgt.y + tgt.h - 0.5, tk, 1.5);
  ctx.fillRect(tgt.x + tgt.w - 0.5, tgt.y + tgt.h - tk + 1, 1.5, tk);

  ctx.font = `8.5px ${MONO}`;
  ctx.fillStyle = p.accent;
  ctx.fillText('EVIDENCE · 0.99', tgt.x + 4, tgt.y - 5);

  const botY = h - 42;
  ctx.strokeStyle = p.line;
  ctx.beginPath();
  ctx.moveTo(bx, botY);
  ctx.lineTo(bx + bw, botY);
  ctx.stroke();
  ctx.font = `9.5px ${MONO}`;
  ctx.fillStyle = p.textDim;
  ctx.fillText('BBOX GROUNDING', bx, botY + 18);
  ctx.textAlign = 'right';
  ctx.fillStyle = p.accent;
  ctx.fillText('13 BENCH', bx + bw, botY + 18);
  ctx.textAlign = 'left';
}

/* TRUST & GOVERNANCE TOPOLOGY */
function drawTrustSchematic(ctx, w, h, t) {
  const p = pal();
  drawGridBg(ctx, w, h, 24);
  const pad = Math.round(w * 0.06);
  const bw = w - pad * 2;
  const topY = Math.round(h * 0.14);

  const vaults = ['TENANT A', 'TENANT B', 'TENANT C'];
  const vg = 12;
  const vw = (bw - vg * 2) / 3;
  const vh = Math.round(h * 0.25);

  vaults.forEach((label, i) => {
    const vx = pad + i * (vw + vg);
    const active = Math.floor(t * 0.55) % 3 === i;
    ctx.fillStyle = active ? p.surfaceAct : p.surface;
    ctx.strokeStyle = active ? p.lineStrong : p.line;
    ctx.lineWidth = 1;
    ctx.fillRect(vx, topY, vw, vh);
    ctx.strokeRect(vx + 0.5, topY + 0.5, vw - 1, vh - 1);

    ctx.fillStyle = active ? p.accent : p.textDim;
    ctx.fillRect(vx, topY, 6, 1.5);
    ctx.fillRect(vx, topY, 1.5, 6);

    ctx.font = `9.5px ${MONO}`;
    ctx.fillStyle = active ? p.text : p.textMid;
    ctx.fillText(label, vx + 10, topY + 20);
    ctx.fillStyle = p.textDim;
    ctx.fillText('ZERO CROSS-LINK', vx + 10, topY + vh - 12);

    const midX = Math.round(vx + vw * 0.5);
    ctx.strokeStyle = active ? p.lineStrong : p.line;
    ctx.beginPath();
    ctx.moveTo(midX + 0.5, topY + vh);
    ctx.lineTo(midX + 0.5, topY + vh + 34);
    ctx.stroke();

    if (active) {
      const py = topY + vh + ((t * 42) % 34);
      ctx.fillStyle = p.accent;
      ctx.fillRect(midX - 2, py - 2, 5, 5);
    }
  });

  for (let i = 0; i < 2; i++) {
    const gx = Math.round(pad + (i + 1) * vw + i * vg + vg * 0.5);
    ctx.strokeStyle = p.line;
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(gx + 0.5, topY - 8);
    ctx.lineTo(gx + 0.5, topY + vh + 8);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const gateY = topY + vh + 34;
  const gateH = 44;
  ctx.fillStyle = p.surfaceAct;
  ctx.strokeStyle = p.lineStrong;
  ctx.fillRect(pad, gateY, bw, gateH);
  ctx.strokeRect(pad + 0.5, gateY + 0.5, bw - 1, gateH - 1);

  ctx.font = `10px ${MONO}`;
  ctx.fillStyle = p.text;
  ctx.fillText('MANDATORY HUMAN GATE · LEAST PRIVILEGE & APPROVAL', pad + 14, gateY + 25);
  ctx.textAlign = 'right';
  ctx.fillStyle = p.accent;
  ctx.fillText('ROLLBACK READY', pad + bw - 14, gateY + 25);
  ctx.textAlign = 'left';

  const audY = gateY + gateH + 26;
  const audH = Math.max(46, h - audY - 24);
  ctx.strokeStyle = p.line;
  ctx.strokeRect(pad + 0.5, audY + 0.5, bw - 1, audH - 1);

  ctx.font = `9.5px ${MONO}`;
  ctx.fillStyle = p.textDim;
  ctx.fillText('IMMUTABLE AUDIT LEDGER · RUBRIC VERSIONING & ACCEPTANCE HASH', pad + 14, audY + 20);
  ctx.fillStyle = p.textMid;
  const seq = String(1042 + Math.floor(t * 0.6));
  ctx.fillText(`BATCH #${seq}  ·  SHA256:9F4A...E82C  ·  VERIFIED`, pad + 14, audY + 38);
}

const RENDERERS = [drawRL, drawVoice, drawEmbodied, drawGeneration, drawUnderstanding];

export function mountProductVisuals(initialTheme = 'openai') {
  activeTheme = initialTheme;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const instances = [];

  document.querySelectorAll('canvas[data-visual]').forEach((canvas) => {
    const key = canvas.dataset.visual;
    const fn = key === 'trust' ? drawTrustSchematic : RENDERERS[Number(key)];
    if (!fn) return;
    instances.push({ canvas, fn, visible: false });
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const item = instances.find((it) => it.canvas === entry.target);
      if (item) item.visible = entry.isIntersecting;
    });
  }, { threshold: 0.02 });

  instances.forEach((it) => io.observe(it.canvas));

  const start = performance.now();
  let rafId = 0;

  function drawAll(t) {
    instances.forEach((it) => {
      const { ctx, w, h } = setupCanvas(it.canvas);
      it.fn(ctx, w, h, t);
    });
  }

  function tick(now) {
    const t = reduced ? 1.4 : (now - start) * 0.001;
    instances.forEach((it) => {
      if (!it.visible && !reduced) return;
      const { ctx, w, h } = setupCanvas(it.canvas);
      it.fn(ctx, w, h, t);
    });
    if (!reduced) {
      rafId = requestAnimationFrame(tick);
    }
  }

  drawAll(1.4);
  if (!reduced) {
    rafId = requestAnimationFrame(tick);
  }

  return {
    setTheme(name) {
      activeTheme = name;
      drawAll((performance.now() - start) * 0.001 + 1.4);
    },
    renderSingle(canvas, idx) {
      const fn = RENDERERS[Number(idx)];
      if (!canvas || !fn) return;
      const { ctx, w, h } = setupCanvas(canvas);
      fn(ctx, w, h, 1.8);
    },
    destroy() {
      cancelAnimationFrame(rafId);
      io.disconnect();
    }
  };
}
