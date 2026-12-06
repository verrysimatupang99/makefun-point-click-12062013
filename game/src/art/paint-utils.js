function rng(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function poly(ctx, points, fill, stroke = null, width = 1) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function ellipse(ctx, x, y, rx, ry, fill, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function line(ctx, x1, y1, x2, y2, color, width = 1, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function rounded(ctx, x, y, w, h, r, fill, stroke = null, width = 1) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function gradientRect(ctx, x, y, w, h, stops, vertical = true) {
  const gradient = vertical ? ctx.createLinearGradient(x, y, x, y + h) : ctx.createLinearGradient(x, y, x + w, y);
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, w, h);
}

function speckle(ctx, seed, x, y, w, h, count, colors, alpha = 0.12, size = 2) {
  const random = rng(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = alpha * (0.35 + random() * 0.65);
    ctx.fillStyle = colors[Math.floor(random() * colors.length)];
    const sw = 0.7 + random() * size;
    const sh = 0.5 + random() * size * 0.8;
    ctx.fillRect(x + random() * w, y + random() * h, sw, sh);
  }
  ctx.restore();
}

function brushLines(ctx, seed, x, y, w, h, count, color, alpha = 0.12) {
  const random = rng(seed);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = alpha * (0.4 + random() * 0.8);
    ctx.lineWidth = 1 + random() * 2.5;
    const yy = y + random() * h;
    const xx = x + random() * w;
    const len = 12 + random() * 70;
    ctx.beginPath();
    ctx.moveTo(xx, yy);
    ctx.quadraticCurveTo(xx + len * 0.45, yy + (random() - 0.5) * 12, xx + len, yy + (random() - 0.5) * 8);
    ctx.stroke();
  }
  ctx.restore();
}

function tileFloor(ctx, horizonY, floorY, colors, seed = 1) {
  gradientRect(ctx, 0, horizonY, 1280, floorY - horizonY + 100, [
    [0, colors[0]],
    [1, colors[1]],
  ]);
  const random = rng(seed);
  ctx.save();
  ctx.strokeStyle = colors[2] || 'rgba(255,255,255,.08)';
  ctx.lineWidth = 1;
  const center = 640;
  for (let i = -9; i <= 9; i++) {
    ctx.globalAlpha = 0.18;
    ctx.beginPath();
    ctx.moveTo(center + i * 30, horizonY);
    ctx.lineTo(center + i * 130, floorY + 80);
    ctx.stroke();
  }
  for (let j = 0; j < 9; j++) {
    const t = j / 8;
    const yy = horizonY + Math.pow(t, 1.55) * (floorY - horizonY + 60);
    ctx.globalAlpha = 0.16 + t * 0.13;
    ctx.beginPath();
    ctx.moveTo(0, yy);
    ctx.lineTo(1280, yy + (random() - 0.5) * 3);
    ctx.stroke();
  }
  ctx.restore();
}

function puddle(ctx, x, y, w, color = '#284d4d', warm = '#d9a54e', alpha = 0.5) {
  const gradient = ctx.createRadialGradient(x, y, 4, x, y, w * 0.55);
  gradient.addColorStop(0, warm);
  gradient.addColorStop(0.16, color);
  gradient.addColorStop(1, 'rgba(10,25,25,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(x, y, w, w * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function rain(ctx, time, intensity = 1, foreground = false) {
  ctx.save();
  ctx.strokeStyle = foreground ? 'rgba(196,231,224,.43)' : 'rgba(154,207,203,.22)';
  ctx.lineWidth = foreground ? 1.7 : 1.1;
  const count = Math.floor((foreground ? 75 : 110) * intensity);
  for (let i = 0; i < count; i++) {
    const speed = foreground ? 1.8 : 1.05;
    const x = (i * 149 + time * 0.07 * speed) % 1390 - 60;
    const y = (i * 83 + time * 0.42 * speed) % 820 - 80;
    const len = foreground ? 38 : 24;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.22, y + len);
    ctx.stroke();
  }
  ctx.restore();
}

function lampGlow(ctx, x, y, radius, color = 'rgba(238,170,78,.55)') {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.35, 'rgba(218,132,58,.18)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function paper(ctx, x, y, w, h, angle, fill = '#d8cda9', ink = '#3b3a31') {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(angle);
  rounded(ctx, -w / 2, -h / 2, w, h, 2, fill, 'rgba(40,30,20,.22)', 1);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.7;
  for (let yy = -h / 2 + 12; yy < h / 2 - 5; yy += 9) {
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 8, yy);
    ctx.lineTo(w / 2 - 8 - (yy % 3) * 3, yy);
    ctx.stroke();
  }
  ctx.restore();
}

function leaf(ctx, x, y, length, angle, color, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.35, -length * 0.2, length, 0);
  ctx.quadraticCurveTo(length * 0.35, length * 0.18, 0, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(9,35,24,.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(length * 0.92, 0);
  ctx.stroke();
  ctx.restore();
}

function cloth(ctx, x, y, w, h, color, time, phase = 0) {
  const sway = Math.sin(time / 900 + phase) * 4;
  poly(ctx, [
    [x, y],
    [x + w, y],
    [x + w - 4 + sway, y + h],
    [x + 5 + sway, y + h + 3],
  ], color, 'rgba(0,0,0,.18)', 1);
  line(ctx, x + w * 0.2, y + 8, x + w * 0.18 + sway, y + h - 5, 'rgba(255,255,255,.12)', 1, 0.7);
}

function signText(ctx, text, x, y, size, color, align = 'center', family = 'Georgia, serif') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px ${family}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
  ctx.restore();
}

function batikPattern(ctx, x, y, w, h, base, accent, seed = 7) {
  rect(ctx, x, y, w, h, base);
  const random = rng(seed);
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.4;
  for (let i = 0; i < Math.floor(w / 20); i++) {
    for (let j = 0; j < Math.floor(h / 20); j++) {
      const cx = x + i * 20 + 10 + (random() - 0.5) * 4;
      const cy = y + j * 20 + 10 + (random() - 0.5) * 4;
      ctx.globalAlpha = 0.35 + random() * 0.3;
      ctx.beginPath();
      ctx.arc(cx, cy, 4 + random() * 3, 0, Math.PI * 1.55);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 5, cy + 5);
      ctx.quadraticCurveTo(cx, cy - 4, cx + 5, cy + 5);
      ctx.stroke();
    }
  }
  ctx.restore();
}
