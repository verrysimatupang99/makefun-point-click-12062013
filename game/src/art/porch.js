
function roofTiles(ctx) {
  poly(ctx, [[80, 154], [1190, 154], [1125, 235], [140, 235]], '#152d2a');
  for (let i = 0; i < 22; i++) {
    const x = 112 + i * 49;
    line(ctx, x, 161, x - 18, 228, 'rgba(224,160,82,.13)', 3, 0.9);
  }
  line(ctx, 90, 154, 1190, 154, '#3f2f25', 8);
  line(ctx, 126, 232, 1130, 232, '#071719', 9);
}

function motorbike(ctx, time) {
  ellipse(ctx, 768, 556, 43, 43, '#071315');
  ellipse(ctx, 922, 556, 43, 43, '#071315');
  ellipse(ctx, 768, 556, 25, 25, '#182d2e');
  ellipse(ctx, 922, 556, 25, 25, '#182d2e');
  line(ctx, 785, 548, 846, 493, '#a85232', 13);
  line(ctx, 846, 493, 909, 548, '#a85232', 13);
  line(ctx, 824, 531, 887, 531, '#d28a48', 9);
  poly(ctx, [[824, 487], [887, 484], [903, 504], [809, 509]], '#243f3a');
  rounded(ctx, 825, 465, 78, 25, 10, '#5f2f27', '#211414', 2);
  line(ctx, 885, 488, 932, 452, '#283c39', 7);
  line(ctx, 932, 452, 957, 458, '#283c39', 5);
  ellipse(ctx, 951, 465, 11, 8, '#e7c46d', 0.75 + Math.sin(time / 700) * 0.08);
  line(ctx, 791, 505, 770, 475, '#263a37', 6);
  rounded(ctx, 828, 519, 56, 21, 7, '#1c2b2a');
  speckle(ctx, 39, 720, 430, 240, 150, 20, ['#e8a657', '#111', '#5b2e24'], 0.22, 2);
}

function jasminePot(ctx, time) {
  rounded(ctx, 1035, 536, 88, 61, 12, '#70422d', '#2f1d17', 3);
  poly(ctx, [[1028, 536], [1130, 536], [1120, 557], [1038, 557]], '#955735');
  for (let i = 0; i < 21; i++) {
    const angle = -2.5 + i * 0.16;
    const sway = Math.sin(time / 950 + i) * 0.035;
    leaf(ctx, 1078, 535, 70 + (i % 5) * 8, angle + sway, i % 3 ? '#2f6849' : '#4b875c', 0.95);
  }
  for (let i = 0; i < 9; i++) ellipse(ctx, 1040 + i * 10, 497 - (i % 3) * 12, 3, 3, '#e8ead0', 0.9);
}

function stormDrain(ctx, state, time) {
  rounded(ctx, 77, 608, 182, 42, 9, '#081617', '#304341', 3);
  for (let x = 96; x < 244; x += 22) line(ctx, x, 611, x - 8, 646, '#223938', 5);
  const water = 0.35 + Math.sin(time / 480) * 0.1;
  line(ctx, 88, 638, 248, 638, `rgba(98,158,151,${water})`, 4);
  if (!state.flags.keyFound) {
    const twinkle = 0.45 + Math.sin(time / 260) * 0.35;
    ellipse(ctx, 179, 627, 11, 5, '#e8b851', twinkle);
    line(ctx, 173, 623, 185, 631, '#f3d787', 2, twinkle);
  }
}

function paintPorch(ctx, state, time) {
  gradientRect(ctx, 0, 0, 1280, 720, [
    [0, '#071d24'],
    [0.48, '#153831'],
    [1, '#071315'],
  ]);

  rect(ctx, 0, 0, 1280, 190, '#071a20');
  for (let i = 0; i < 16; i++) {
    const x = i * 88 - 20;
    poly(ctx, [[x, 132], [x + 70, 132], [x + 36, 201], [x - 18, 201]], i % 2 ? '#0a2226' : '#0e282b');
  }

  rect(ctx, 106, 190, 1068, 390, '#19372f');
  brushLines(ctx, 11, 110, 190, 1060, 380, 90, '#7e6246', 0.09);
  speckle(ctx, 19, 110, 200, 1058, 360, 120, ['#56705f', '#0d2321', '#b4834f'], 0.09, 2);

  roofTiles(ctx);
  rect(ctx, 132, 228, 26, 350, '#362c25');
  rect(ctx, 1120, 228, 27, 350, '#352b24');
  line(ctx, 126, 250, 165, 250, '#6c4e34', 4);
  line(ctx, 1112, 250, 1155, 250, '#6c4e34', 4);

  lampGlow(ctx, 621, 278, 230);
  line(ctx, 620, 218, 620, 254, '#201915', 3);
  ellipse(ctx, 620, 267, 20, 24, '#e5a84f', 0.95);
  ellipse(ctx, 620, 267, 9, 13, '#f6d78a', 0.95);

  rounded(ctx, 541, 243, 174, 336, 4, '#261f1b', '#6d4d32', 5);
  rounded(ctx, 558, 263, 140, 304, 2, state.flags.room13Open ? '#121d1c' : '#091416', '#120e0c', 3);
  rect(ctx, 570, 285, 116, 88, 'rgba(222,153,79,.16)');
  line(ctx, 570, 329, 686, 329, '#6d4d32', 4);
  line(ctx, 628, 263, 628, 567, '#4d372a', 4);
  signText(ctx, '13', 628, 246, 28, '#e5c477');

  rounded(ctx, 306, 439, 190, 43, 8, '#332820', '#19110e', 3);
  rect(ctx, 321, 480, 17, 91, '#211a15');
  rect(ctx, 456, 480, 17, 91, '#211a15');
  paper(ctx, 344, 416, 80, 45, -0.08, '#d4c6a3', '#4b372f');
  ellipse(ctx, 454, 425, 13, 8, '#d19b54', 0.75);

  tileFloor(ctx, 545, 670, ['#183632', '#091718', '#6e8b77'], 24);
  puddle(ctx, 452, 624, 118, '#234b49', '#c98c49', 0.38);
  puddle(ctx, 935, 636, 145, '#173c3d', '#d3a452', 0.32);
  puddle(ctx, 655, 674, 95, '#132f31', '#d0a155', 0.24);

  motorbike(ctx, time);
  jasminePot(ctx, time);
  stormDrain(ctx, state, time);

  for (let x = 182; x < 1110; x += 85) {
    line(ctx, x, 588, x + 28, 594, 'rgba(238,226,184,.1)', 2);
  }

  rain(ctx, time, 0.82, false);
}
