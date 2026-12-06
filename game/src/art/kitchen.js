
function shelf(ctx, x, y, w) {
  rect(ctx, x, y, w, 13, '#2b1f18');
  line(ctx, x, y + 13, x + w, y + 13, '#825b39', 3);
  for (let i = 0; i < 7; i++) {
    const cx = x + 25 + i * (w - 50) / 6;
    rounded(ctx, cx - 12, y - 35 - (i % 2) * 5, 24, 36 + (i % 2) * 5, 5, i % 3 === 0 ? '#7d5b38' : '#31524b', '#172b28', 2);
    line(ctx, cx - 8, y - 20, cx + 8, y - 20, '#d5ac62', 2, 0.5);
  }
}

function cabinet(ctx, state) {
  rounded(ctx, 132, 145, 265, 178, 8, '#452e22', '#1b120e', 5);
  if (state.flags.cabinetOpen) {
    rect(ctx, 153, 166, 216, 135, '#101b19');
    poly(ctx, [[143, 154], [201, 172], [201, 314], [143, 314]], '#5b3927', '#20130e', 3);
    line(ctx, 163, 190, 192, 198, '#9d6740', 3);
    rounded(ctx, 265, 216, 31, 51, 4, '#d7c9a8', '#5a4a33', 2);
    rounded(ctx, 306, 224, 28, 42, 4, '#c97728', '#6b3b23', 2);
    signText(ctx, 'fuse', 280, 205, 11, '#d8caa8');
    signText(ctx, 'jamu', 320, 213, 11, '#d8caa8');
  } else {
    rounded(ctx, 153, 164, 98, 137, 5, '#67402b', '#29180f', 3);
    rounded(ctx, 258, 164, 98, 137, 5, '#5f3a28', '#29180f', 3);
    ellipse(ctx, 239, 236, 5, 5, '#c98e53', 0.8);
    ellipse(ctx, 270, 236, 5, 5, '#c98e53', 0.8);
    line(ctx, 250, 165, 255, 301, '#21140f', 4);
  }
  speckle(ctx, 55, 145, 158, 230, 150, 50, ['#8a5a39', '#1b100d', '#c68b52'], 0.18, 2);
}

function stove(ctx, state, time) {
  rounded(ctx, 470, 456, 260, 70, 8, '#242522', '#0f1110', 4);
  rect(ctx, 490, 522, 24, 76, '#171918');
  rect(ctx, 686, 522, 24, 76, '#171918');
  ellipse(ctx, 536, 459, 42, 13, '#0c1111');
  ellipse(ctx, 643, 459, 47, 13, '#0c1111');
  const flame = 0.72 + Math.sin(time / 120) * 0.15;
  ellipse(ctx, 536, 454, 30, 9, '#3e88a0', flame);
  ellipse(ctx, 536, 452, 17, 5, '#8bd4d0', flame * 0.7);
  rounded(ctx, 500, 368, 80, 91, 12, '#6f7770', '#252a28', 3);
  ellipse(ctx, 540, 369, 39, 13, '#a8aaa0');
  line(ctx, 579, 390, 608, 382, '#646b66', 7);
  ellipse(ctx, 611, 381, 9, 6, '#d9c47a', 0.8);
  for (let i = 0; i < 4; i++) {
    const sy = 340 - i * 18 - (time / 45 + i * 7) % 20;
    line(ctx, 537 + i * 6, sy + 20, 527 + i * 9, sy, 'rgba(213,226,207,.22)', 3, 0.8);
  }
  if (state.flags.jamuWarm) {
    rounded(ctx, 642, 405, 37, 58, 7, '#c97728', '#f0c068', 3);
    line(ctx, 646, 418, 674, 418, '#f2d58a', 2);
    for (let i = 0; i < 3; i++) line(ctx, 655 + i * 7, 397, 650 + i * 8, 382, 'rgba(237,210,155,.32)', 2);
  }
}

function utensils(ctx, state, time) {
  line(ctx, 765, 158, 985, 158, '#251b14', 7);
  for (let i = 0; i < 8; i++) {
    const x = 780 + i * 25;
    line(ctx, x, 159, x + Math.sin(time / 1000 + i) * 2, 188 + (i % 3) * 8, '#c7b480', 2);
    if (i % 3 === 0) ellipse(ctx, x, 203 + (i % 2) * 10, 8, 15, '#5f7369');
    else if (i % 3 === 1) line(ctx, x, 190, x, 230, '#69746c', 5);
    else poly(ctx, [[x - 8, 194], [x + 8, 194], [x + 5, 225], [x - 5, 225]], '#455851');
  }
  if (!state.flags.skewerTaken) {
    for (let i = 0; i < 5; i++) line(ctx, 940 + i * 5, 183, 913 + i * 4, 280, '#c79a58', 2, 0.9);
    ellipse(ctx, 936, 184, 24, 6, '#e2b56e', 0.35);
  }
  paper(ctx, 804, 241, 80, 42, 0.06, '#d6c79e', '#4b3a2b');
}

function rearDoor(ctx, state) {
  rounded(ctx, 1101, 235, 140, 355, 5, '#201d19', '#5d3c27', 5);
  gradientRect(ctx, 1120, 258, 96, 306, [[0, '#091617'], [1, '#050b0c']]);
  rect(ctx, 1129, 272, 78, 92, '#0e2729');
  rain(ctx, 300, 0.12, false);
  line(ctx, 1120, 350, 1216, 350, '#4c3327', 4);
  ellipse(ctx, 1128, 418, 5, 5, '#c99b52', 0.8);
}

function paintKitchen(ctx, state, time) {
  gradientRect(ctx, 0, 0, 1280, 720, [[0, '#0a2425'], [0.55, '#23423a'], [1, '#081314']]);
  rect(ctx, 0, 110, 1280, 470, '#29463d');
  brushLines(ctx, 77, 0, 115, 1280, 450, 110, '#7ca078', 0.08);
  speckle(ctx, 17, 0, 120, 1280, 450, 130, ['#0f2925', '#758860', '#b08353'], 0.08, 2);

  lampGlow(ctx, 596, 240, 280, 'rgba(235,166,77,.47)');
  line(ctx, 596, 103, 596, 164, '#1c1512', 3);
  ellipse(ctx, 596, 180, 22, 27, '#d79843', 0.95);
  ellipse(ctx, 596, 181, 9, 13, '#f6d98c', 0.9);

  shelf(ctx, 423, 198, 270);
  shelf(ctx, 440, 288, 230);
  cabinet(ctx, state);
  rearDoor(ctx, state);

  rounded(ctx, 4, 238, 112, 350, 40, '#1c2e2a', '#5d3d28', 5);
  gradientRect(ctx, 20, 270, 76, 294, [[0, '#132623'], [1, '#060e0e']]);
  ellipse(ctx, 57, 303, 38, 54, 'rgba(218,151,74,.12)');
  signText(ctx, 'SERAMBI', 58, 255, 10, '#d6ad64');
  line(ctx, 96, 270, 96, 564, '#6b452d', 4);

  rounded(ctx, 118, 363, 242, 100, 8, '#263b34', '#0e1b19', 3);
  for (let x = 82; x < 340; x += 42) line(ctx, x, 365, x, 463, 'rgba(190,214,186,.13)', 2);
  line(ctx, 60, 410, 355, 410, 'rgba(224,203,144,.16)', 3);

  tileFloor(ctx, 553, 685, ['#253f39', '#0c1a1a', '#76907b'], 28);
  puddle(ctx, 433, 623, 120, '#1b3b38', '#ce944b', 0.22);
  puddle(ctx, 1035, 627, 100, '#183735', '#ce944b', 0.18);

  stove(ctx, state, time);
  utensils(ctx, state, time);

  rounded(ctx, 742, 440, 176, 65, 10, '#513624', '#1f130e', 4);
  rect(ctx, 766, 501, 20, 88, '#2b1b14');
  rect(ctx, 874, 501, 20, 88, '#2b1b14');
  batikPattern(ctx, 766, 448, 126, 42, '#713a34', '#d0a35a', 14);
  ellipse(ctx, 824, 425, 26, 13, '#d5c7a1', 0.9);
  ellipse(ctx, 854, 424, 19, 9, '#8f4f37', 0.9);

  for (let i = 0; i < 8; i++) leaf(ctx, 30, 560 + i * 4, 75, -0.2 + i * 0.08, '#284f3d', 0.32);
}
