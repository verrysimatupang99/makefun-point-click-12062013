
function bananaTree(ctx, state, time) {
  line(ctx, 204, 536, 181, 238, '#29442e', 17);
  line(ctx, 214, 536, 206, 244, '#496b3f', 8);
  for (let i = 0; i < 11; i++) {
    const angle = -2.9 + i * 0.31;
    const sway = Math.sin(time / 1000 + i) * 0.05;
    leaf(ctx, 198, 245, 125 + (i % 4) * 20, angle + sway, i % 2 ? '#315f43' : '#4d8054', 0.96);
  }
  for (let i = 0; i < 5; i++) ellipse(ctx, 191 + i * 7, 299 + i * 3, 7, 13, '#778d42', 0.85);
  if (!state.flags.lineTaken) {
    ctx.save();
    ctx.strokeStyle = 'rgba(207,234,227,.58)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(226, 230);
    ctx.bezierCurveTo(290, 330, 165, 370, 244, 474);
    ctx.stroke();
    const flash = 0.35 + Math.sin(time / 240) * 0.28;
    ellipse(ctx, 229, 234, 12, 6, '#e8f3e8', flash);
    ctx.restore();
  }
}

function warungCart(ctx, state, time) {
  rounded(ctx, 729, 426, 285, 127, 12, '#5a3525', '#1d120e', 4);
  poly(ctx, [[710, 414], [1027, 414], [994, 374], [746, 374]], '#7d3f32', '#2c1712', 4);
  for (let x = 742; x < 1000; x += 42) line(ctx, x, 378, x - 10, 412, '#c59052', 4, 0.55);
  ellipse(ctx, 790, 557, 39, 39, '#111819');
  ellipse(ctx, 962, 557, 39, 39, '#111819');
  ellipse(ctx, 790, 557, 21, 21, '#263737');
  ellipse(ctx, 962, 557, 21, 21, '#263737');
  signText(ctx, 'WEDANG', 870, 452, 24, '#e2c06f');
  signText(ctx, 'MALAM', 870, 480, 15, '#d19a55');
  for (let i = 0; i < 4; i++) rounded(ctx, 758 + i * 42, 500, 30, 23, 5, i % 2 ? '#263f3d' : '#9e5838', '#241511', 2);
  if (!state.flags.crankTaken) {
    line(ctx, 952, 405, 988, 430, '#a6623c', 7);
    ellipse(ctx, 991, 434, 10, 10, '#c07a45', 0.8 + Math.sin(time / 500) * 0.1);
    line(ctx, 952, 405, 949, 383, '#a6623c', 6);
  }
  paper(ctx, 737, 524, 52, 29, -0.08, '#d2c296', '#50382b');
}

function cat(ctx, time) {
  const tail = Math.sin(time / 300) * 7;
  ellipse(ctx, 586, 588, 47, 22, '#b96f35');
  ellipse(ctx, 626, 573, 23, 20, '#c77b3c');
  poly(ctx, [[614, 560], [621, 542], [628, 561]], '#c77b3c');
  poly(ctx, [[630, 560], [640, 544], [642, 565]], '#c77b3c');
  ellipse(ctx, 634, 572, 3, 3, '#17100d');
  ctx.strokeStyle = '#8f4e2c';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(547, 586);
  ctx.quadraticCurveTo(515, 558 - tail, 535, 535 - tail);
  ctx.stroke();
  for (let i = 0; i < 4; i++) line(ctx, 566 + i * 14, 571, 561 + i * 14, 602, '#8d4c2b', 3, 0.7);
}

function gutterPipe(ctx, state) {
  line(ctx, 1126, 98, 1126, 580, '#314642', 18);
  line(ctx, 1126, 98, 1126, 580, '#5b7169', 5, 0.65);
  for (let y = 150; y < 520; y += 88) {
    rounded(ctx, 1108, y, 38, 16, 5, '#1c2c2a', '#617068', 2);
  }
  if (state.flags.catNoticed) {
    for (let i = 0; i < 5; i++) {
      line(ctx, 1115 + (i % 2) * 16, 430 - i * 38, 1134 - (i % 2) * 8, 410 - i * 38, '#c2b078', 2, 0.75);
    }
  }
  for (let i = 0; i < 5; i++) {
    line(ctx, 1118, 116 + i * 8, 1134, 112 + i * 8, 'rgba(192,224,214,.18)', 2);
  }
}

function backDoor(ctx) {
  rounded(ctx, 397, 268, 139, 326, 5, '#211b17', '#5f3e28', 5);
  gradientRect(ctx, 414, 288, 105, 286, [[0, '#251c16'], [1, '#090f0f']]);
  rect(ctx, 423, 302, 87, 86, '#203934');
  line(ctx, 423, 346, 510, 346, '#65432d', 4);
  ellipse(ctx, 425, 448, 5, 5, '#d5a150', 0.85);
}

function paintAlley(ctx, state, time) {
  gradientRect(ctx, 0, 0, 1280, 720, [[0, '#061b21'], [0.52, '#1b352e'], [1, '#061112']]);
  poly(ctx, [[0, 90], [440, 132], [435, 598], [0, 720]], '#1b302d');
  poly(ctx, [[1280, 80], [1048, 115], [1065, 595], [1280, 720]], '#152b2a');
  brushLines(ctx, 171, 0, 100, 1280, 460, 130, '#657e61', 0.08);
  speckle(ctx, 73, 0, 120, 1280, 470, 180, ['#091b1b', '#60715d', '#b07a48'], 0.09, 2);

  lampGlow(ctx, 476, 308, 225, 'rgba(223,145,68,.45)');
  ellipse(ctx, 477, 291, 17, 22, '#d99945', 0.93);
  line(ctx, 477, 229, 477, 271, '#17110f', 3);
  backDoor(ctx);
  gutterPipe(ctx, state);

  tileFloor(ctx, 570, 700, ['#1e3733', '#071515'], 64);
  puddle(ctx, 650, 650, 175, '#153534', '#cf9148', 0.34);
  puddle(ctx, 295, 625, 95, '#102f30', '#c78c48', 0.24);
  line(ctx, 35, 635, 1245, 655, 'rgba(81,130,119,.28)', 5);
  for (let i = 0; i < 11; i++) line(ctx, 80 + i * 105, 621 + (i % 3) * 7, 127 + i * 105, 628 + (i % 2) * 5, 'rgba(222,194,135,.1)', 2);

  bananaTree(ctx, state, time);
  warungCart(ctx, state, time);
  cat(ctx, time);

  poly(ctx, [[1040, 306], [1190, 298], [1185, 560], [1050, 555]], '#102322');
  for (let i = 0; i < 7; i++) line(ctx, 1056, 330 + i * 28, 1180, 322 + i * 31, 'rgba(105,138,116,.12)', 2);
  rain(ctx, time, 1, false);
}
