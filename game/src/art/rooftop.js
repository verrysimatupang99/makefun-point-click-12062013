
function skyline(ctx, time) {
  gradientRect(ctx, 0, 0, 1280, 360, [[0, '#071923'], [0.7, '#132e35'], [1, '#071315']]);
  ellipse(ctx, 1070, 96, 48, 48, '#d8d0a5', 0.13);
  ellipse(ctx, 1072, 98, 27, 27, '#e3d9a9', 0.16);
  for (let i = 0; i < 24; i++) {
    const x = -30 + i * 61;
    const h = 75 + (i * 37) % 110;
    poly(ctx, [[x, 355], [x + 64, 355], [x + 60, 355 - h], [x + 8, 355 - h - (i % 3) * 14]], i % 2 ? '#091e24' : '#0d262b');
    if (i % 4 === 0) rect(ctx, x + 20, 340 - h * 0.55, 8, 10, 'rgba(220,150,72,.35)');
    if (i % 5 === 0) rect(ctx, x + 42, 340 - h * 0.35, 7, 8, 'rgba(220,150,72,.24)');
  }
  line(ctx, 0, 354, 1280, 354, '#071315', 7);
  for (let i = 0; i < 6; i++) {
    const x = 160 + i * 180;
    line(ctx, x, 340, x + 28, 245 - (i % 2) * 20, 'rgba(79,113,111,.55)', 2);
    line(ctx, x + 28, 245 - (i % 2) * 20, x + 48, 340, 'rgba(79,113,111,.55)', 2);
  }
}

function waterTank(ctx) {
  rounded(ctx, 92, 218, 252, 296, 20, '#213f43', '#071314', 5);
  ellipse(ctx, 218, 222, 126, 35, '#31575b');
  ellipse(ctx, 218, 214, 111, 25, '#40686a');
  for (let i = 0; i < 5; i++) line(ctx, 122 + i * 47, 248, 112 + i * 48, 493, 'rgba(160,199,185,.11)', 3);
  signText(ctx, 'TANDON', 218, 354, 24, '#9fb7aa');
  line(ctx, 82, 513, 355, 513, '#101e1f', 8);
  rect(ctx, 111, 513, 22, 91, '#0e1b1c');
  rect(ctx, 303, 513, 22, 91, '#0e1b1c');
  speckle(ctx, 301, 102, 230, 235, 270, 80, ['#6e9188', '#0a1a1b', '#bf874c'], 0.12, 2);
}

function pulley(ctx, state, time) {
  line(ctx, 455, 210, 810, 192, '#53645e', 5);
  line(ctx, 492, 198, 492, 425, '#41514d', 4);
  line(ctx, 733, 190, 733, 430, '#41514d', 4);
  ellipse(ctx, 612, 199, 30, 30, '#1b2a2a');
  ellipse(ctx, 612, 199, 14, 14, '#53645e');
  for (let i = 0; i < 5; i++) cloth(ctx, 470 + i * 62, 207, 42, 82 + (i % 2) * 15, i % 3 === 0 ? '#7d443c' : i % 3 === 1 ? '#315c58' : '#c1a364', time, i * 0.8);
  line(ctx, 612, 225, 612, state.flags.pulleyRaised ? 302 : 438, '#c9b375', 3);
  if (state.flags.pulleyRaised) {
    ctx.save();
    ctx.translate(612, 292 + Math.sin(time / 900) * 3);
    batikPattern(ctx, -43, -26, 86, 58, '#71383b', '#d5a258', 91);
    line(ctx, -48, 0, 48, 0, '#d8be79', 3);
    line(ctx, 0, -31, 0, 34, '#d8be79', 3);
    ctx.restore();
  } else {
    line(ctx, 612, 438, 612, 475, '#c9b375', 3, 0.45);
  }
  rounded(ctx, 650, 408, 80, 45, 8, '#1d2b2a', '#53645e', 3);
  line(ctx, 670, 430, 704, 430, '#8a5a38', 7);
}

function antenna(ctx, time) {
  line(ctx, 1050, 450, 1080, 105, '#526660', 6);
  line(ctx, 1080, 105, 1125, 450, '#2c403e', 3);
  for (let i = 0; i < 7; i++) {
    const y = 135 + i * 38;
    line(ctx, 1063 - i * 1.5, y, 1110 - i * 2, y - 12, '#7b8c82', 3);
  }
  ellipse(ctx, 1081, 101, 10, 10, '#d8563d', 0.4 + Math.sin(time / 500) * 0.25);
  line(ctx, 1080, 135, 964, 458, 'rgba(128,160,145,.45)', 2);
  line(ctx, 1027, 300, 1062, 304, '#4976a0', 5);
  line(ctx, 1032, 315, 1063, 319, '#4976a0', 5);
  line(ctx, 1038, 330, 1065, 334, '#4976a0', 5);
}

function stairwell(ctx) {
  rounded(ctx, 354, 340, 172, 257, 8, '#1d2b2b', '#071314', 5);
  poly(ctx, [[340, 340], [540, 340], [509, 300], [372, 300]], '#293e3d', '#071314', 4);
  gradientRect(ctx, 380, 369, 118, 207, [[0, '#101e20'], [1, '#050b0c']]);
  signText(ctx, 'TURUN', 439, 358, 13, '#c6a762');
  ellipse(ctx, 488, 477, 5, 5, '#c99a52', 0.8);
}

function paintRooftop(ctx, state, time) {
  skyline(ctx, time);
  rect(ctx, 0, 354, 1280, 246, '#1a3234');
  brushLines(ctx, 205, 0, 360, 1280, 230, 90, '#7f8f76', 0.08);
  speckle(ctx, 205, 0, 360, 1280, 240, 190, ['#091819', '#65776c', '#b9834e'], 0.1, 2);

  lampGlow(ctx, 702, 314, 270, 'rgba(218,145,67,.22)');
  tileFloor(ctx, 574, 700, ['#1e3535', '#081414'], 81);
  puddle(ctx, 800, 641, 165, '#153436', '#d99f50', 0.28);
  puddle(ctx, 382, 650, 115, '#153334', '#ce934b', 0.22);
  puddle(ctx, 1075, 612, 98, '#153536', '#d6a152', 0.2);

  waterTank(ctx);
  stairwell(ctx);
  pulley(ctx, state, time);
  antenna(ctx, time);

  for (let x = 35; x < 1245; x += 95) line(ctx, x, 585, x + 38, 590, 'rgba(217,199,143,.1)', 2);
  line(ctx, 735, 552, 1190, 560, '#0a1516', 9);
  line(ctx, 735, 552, 1190, 560, '#334945', 3);
  rain(ctx, time, 0.92, false);
}
