function charEllipse(ctx, x, y, rx, ry, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function limb(ctx, x1, y1, x2, y2, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function charPoly(ctx, points, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

function shadow(ctx, x, y, w) {
  const gradient = ctx.createRadialGradient(x, y, 2, x, y, w);
  gradient.addColorStop(0, 'rgba(0,0,0,.42)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(x, y, w, w * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlayer(ctx, x, floorY, walking, facing, time) {
  const step = walking ? Math.sin(time / 82) : Math.sin(time / 520) * 0.12;
  const bob = walking ? Math.abs(step) * 3 : Math.sin(time / 620) * 1.2;
  const y = floorY - bob;
  const dir = facing || 1;

  shadow(ctx, x, floorY + 7, 48);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * 1.12, 1.12);

  const legSwing = walking ? step * 13 : 0;
  limb(ctx, -8, -63, -12 - legSwing * 0.35, -8, 9, '#13262a');
  limb(ctx, 8, -63, 11 + legSwing * 0.35, -7, 9, '#183237');
  limb(ctx, -12 - legSwing * 0.35, -8, -17 - legSwing * 0.35, 0, 8, '#0b1719');
  limb(ctx, 11 + legSwing * 0.35, -7, 17 + legSwing * 0.35, 0, 8, '#0b1719');

  charPoly(ctx, [[-23, -102], [18, -106], [28, -55], [9, -46], [-18, -50], [-30, -80]], '#c98a38');
  charPoly(ctx, [[-19, -98], [14, -100], [19, -58], [-11, -54]], '#e0a84f');
  charPoly(ctx, [[-28, -86], [-20, -101], [-10, -63], [-20, -58]], '#9f602e');
  charPoly(ctx, [[18, -99], [29, -82], [18, -61], [11, -96]], '#9f602e');
  ctx.strokeStyle = '#52331f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-10, -98);
  ctx.lineTo(13, -57);
  ctx.stroke();

  limb(ctx, -18, -92, -28 - step * 4, -52, 8, '#d2a37d');
  limb(ctx, 17, -91, 25 + step * 4, -54, 8, '#d2a37d');
  charEllipse(ctx, 0, -119, 15, 18, '#d8a983');
  ctx.fillStyle = '#17100f';
  ctx.beginPath();
  ctx.ellipse(-3, -130, 16, 12, -0.2, Math.PI * 0.92, Math.PI * 2.08);
  ctx.fill();
  limb(ctx, 8, -125, 23, -111, 6, '#17100f');
  charEllipse(ctx, 10, -119, 2.2, 2.4, '#1b1110');
  charPoly(ctx, [[-8, -109], [14, -109], [10, -101], [-5, -101]], '#7e3429');
  charPoly(ctx, [[-17, -100], [21, -99], [17, -89], [-15, -90]], '#f0c46c');
  ctx.restore();
}

function drawNpc(ctx, id, x, floorY, time, pose = {}) {
  const breathe = Math.sin(time / 640 + x) * 1.3;
  shadow(ctx, x, floorY + 7, id === 'wiryo' ? 50 : 43);
  ctx.save();
  ctx.translate(x, floorY + breathe * 0.15);
  ctx.scale(1.12, 1.12);

  if (id === 'wiryo') {
    limb(ctx, -12, -66, -16, -5, 10, '#32251e');
    limb(ctx, 10, -66, 14, -5, 10, '#32251e');
    charPoly(ctx, [[-25, -103], [20, -106], [28, -55], [16, -44], [-16, -45], [-29, -58]], '#753b37');
    charPoly(ctx, [[-20, -58], [22, -58], [16, -4], [-14, -4]], '#4a342e');
    ctx.strokeStyle = '#bd8b55';
    ctx.lineWidth = 2;
    for (let i = -18; i <= 18; i += 9) {
      ctx.beginPath();
      ctx.moveTo(i, -55);
      ctx.lineTo(i + 4, -10);
      ctx.stroke();
    }
    limb(ctx, -20, -94, -36, -67, 8, '#c99778');
    limb(ctx, 18, -93, 32, -72, 8, '#c99778');
    charEllipse(ctx, 0, -121, 15, 17, '#c99778');
    charEllipse(ctx, -3, -137, 14, 9, '#c9c5ba');
    charEllipse(ctx, -10, -119, 3, 3, '#161313');
    charEllipse(ctx, 8, -119, 3, 3, '#161313');
    ctx.strokeStyle = '#2b2925';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-8, -119, 6, 0, Math.PI * 2);
    ctx.arc(9, -119, 6, 0, Math.PI * 2);
    ctx.moveTo(-2, -119);
    ctx.lineTo(3, -119);
    ctx.stroke();
    charPoly(ctx, [[-12, -104], [13, -104], [9, -95], [-9, -95]], '#d6aa64');
  } else if (id === 'damar') {
    const nervous = Math.sin(time / 180) * 2;
    limb(ctx, -9, -63, -13, -5, 9, '#1a2525');
    limb(ctx, 8, -63, 11, -5, 9, '#1a2525');
    charPoly(ctx, [[-21, -101], [20, -101], [25, -55], [-22, -55]], '#52613d');
    charPoly(ctx, [[-13, -100], [12, -100], [8, -55], [-8, -55]], '#6f7f4a');
    limb(ctx, -18, -91, -33 + nervous, -62, 8, '#b98262');
    limb(ctx, 18, -90, 31 - nervous, -66, 8, '#b98262');
    charEllipse(ctx, 0, -118, 15, 17, '#bf8a68');
    charPoly(ctx, [[-16, -130], [13, -136], [17, -123], [-14, -121]], '#1b1b18');
    charPoly(ctx, [[8, -138], [30, -133], [14, -126]], '#22221f');
    charEllipse(ctx, 7, -117, 2.2, 2.4, '#15100e');
    limb(ctx, 20, -90, 35, -102, 4, '#b7c0a8');
  } else if (id === 'naya') {
    const cough = pose.cough ? Math.sin(time / 90) * 1.8 : 0;
    limb(ctx, -10, -62, -13, -5, 9, '#20232e');
    limb(ctx, 9, -62, 13, -5, 9, '#20232e');
    charPoly(ctx, [[-25, -103], [22, -105], [30, -54], [-24, -52]], '#3c5861');
    charPoly(ctx, [[-17, -99], [15, -100], [21, -56], [-13, -55]], '#5d7f84');
    charPoly(ctx, [[-18, -54], [20, -54], [15, -7], [-14, -7]], '#5a2f3c');
    limb(ctx, -20, -91, -34, -66 + cough, 8, '#c68f70');
    limb(ctx, 19, -91, 30, -69 - cough, 8, '#c68f70');
    charEllipse(ctx, 0, -121, 15, 18, '#c98f70');
    ctx.fillStyle = '#1a1111';
    ctx.beginPath();
    ctx.ellipse(-2, -129, 17, 13, 0, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();
    ctx.strokeStyle = '#e6c86f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -123, 18, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    charEllipse(ctx, 7, -120, 2.2, 2.4, '#17100f');
  } else if (id === 'bimo') {
    limb(ctx, -10, -64, -15, -4, 9, '#11191c');
    limb(ctx, 9, -64, 13, -4, 9, '#11191c');
    charPoly(ctx, [[-20, -104], [20, -104], [24, -55], [-22, -55]], '#d7d0bb');
    charPoly(ctx, [[-18, -104], [-3, -100], [-5, -55], [-22, -55]], '#3a3e36');
    charPoly(ctx, [[18, -104], [4, -100], [6, -55], [24, -55]], '#3a3e36');
    limb(ctx, -17, -92, -28, -65, 7, '#ad7d60');
    limb(ctx, 17, -92, 30, -67, 7, '#ad7d60');
    charEllipse(ctx, 0, -121, 14, 17, '#b98262');
    ctx.fillStyle = '#14100e';
    ctx.beginPath();
    ctx.ellipse(0, -132, 15, 10, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    charEllipse(ctx, 5, -120, 2, 2.3, '#15100e');
  }

  ctx.restore();
}

function drawPortrait(canvas, id) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#19383a');
  bg.addColorStop(1, '#091a1c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height - 3);
  ctx.scale(0.52, 0.52);
  drawNpc(ctx, id, 0, 0, 900, {});
  ctx.restore();
}
