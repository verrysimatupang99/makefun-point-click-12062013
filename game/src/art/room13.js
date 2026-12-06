
function bed(ctx) {
  rounded(ctx, 99, 454, 355, 91, 16, '#1d2828', '#0b1212', 4);
  poly(ctx, [[112, 443], [430, 441], [455, 492], [108, 505]], '#5a3b37', '#211614', 3);
  batikPattern(ctx, 164, 449, 244, 45, '#703b3a', '#cf9c52', 21);
  rounded(ctx, 116, 431, 93, 45, 15, '#c6b99d', '#6d5d45', 2);
  rect(ctx, 116, 543, 24, 69, '#151d1d');
  rect(ctx, 411, 536, 24, 73, '#151d1d');
  paper(ctx, 350, 422, 54, 30, -0.12, '#d9c99d', '#513d2e');
}

function deskAndDeck(ctx, state, time) {
  rounded(ctx, 690, 458, 268, 55, 7, '#4c3325', '#1c120e', 4);
  rect(ctx, 712, 511, 20, 99, '#261912');
  rect(ctx, 915, 511, 20, 99, '#261912');
  rounded(ctx, 724, 395, 172, 83, 7, '#283d3e', '#0e1818', 3);
  rect(ctx, 739, 412, 139, 35, '#101e1f');
  ellipse(ctx, 765, 429, 13, 13, '#080f10');
  ellipse(ctx, 840, 429, 13, 13, '#080f10');
  if (state.flags.deckCleared) {
    ellipse(ctx, 765, 429, 7, 7, '#c5b57a', 0.55);
    ellipse(ctx, 840, 429, 7, 7, '#c5b57a', 0.55);
  } else {
    line(ctx, 757, 421, 849, 439, '#8a6036', 3, 0.9);
    line(ctx, 760, 439, 846, 420, '#8a6036', 2, 0.8);
  }
  if (state.flags.cassettePlayed) {
    const pulse = 0.2 + Math.sin(time / 200) * 0.08;
    ellipse(ctx, 810, 382, 70, 12, '#d7a64f', pulse);
  }
  for (let i = 0; i < 5; i++) rect(ctx, 744 + i * 24, 459, 14, 5, '#a8b0a3');
  paper(ctx, 905, 408, 42, 62, 0.08, '#d5c69d', '#4a382e');
}

function wardrobeMirror(ctx, state) {
  rounded(ctx, 977, 184, 190, 384, 7, '#3b2a22', '#120d0a', 5);
  rounded(ctx, 1004, 210, 111, 310, 4, '#162729', '#704a32', 5);
  const reflection = state.flags.powerRestored ? 'rgba(211,172,94,.22)' : 'rgba(86,122,119,.09)';
  poly(ctx, [[1014, 224], [1104, 214], [1080, 512], [1020, 500]], reflection);
  line(ctx, 1053, 217, 1025, 510, 'rgba(226,238,220,.13)', 4);
  line(ctx, 1094, 242, 1068, 497, 'rgba(226,238,220,.09)', 3);
  ellipse(ctx, 1128, 369, 6, 6, '#c99552', 0.8);
  if (state.flags.cassetteTaken) line(ctx, 1001, 205, 1001, 520, '#111', 4);
}

function barredWindow(ctx, time) {
  rounded(ctx, 495, 135, 207, 211, 5, '#172a2b', '#0a1213', 4);
  gradientRect(ctx, 511, 152, 175, 176, [[0, '#0a2029'], [1, '#071113']]);
  for (let x = 532; x <= 666; x += 33) line(ctx, x, 150, x, 329, '#46534d', 5);
  line(ctx, 509, 239, 688, 239, '#46534d', 5);
  rain(ctx, time * 0.6, 0.16, false);
  line(ctx, 515, 160, 680, 319, 'rgba(192,224,211,.08)', 2);
}

function looseTile(ctx, state) {
  const lift = state.flags.roofKeyFound ? 0 : state.flags.cassettePlayed ? 4 : 1;
  poly(ctx, [[492, 589], [623, 585], [642, 626], [502, 632]], '#1d3432', '#597066', 2);
  line(ctx, 495 + lift, 590, 625 + lift, 586, '#91a28c', state.flags.cassettePlayed ? 3 : 1, state.flags.cassettePlayed ? 0.8 : 0.35);
  if (state.flags.cassettePlayed && !state.flags.roofKeyFound) {
    ellipse(ctx, 565, 611, 37, 9, '#02090a', 0.8);
    line(ctx, 548, 604, 587, 618, '#6b857a', 2, 0.5);
  }
}

function wallDetails(ctx, powered) {
  paper(ctx, 230, 178, 105, 132, -0.06, powered ? '#d4c19a' : '#766e58', '#41332e');
  signText(ctx, 'TANAH', 282, 207, 13, powered ? '#6c312c' : '#3e3c35');
  paper(ctx, 350, 206, 75, 84, 0.08, powered ? '#c7b98f' : '#696451', '#40332e');
  line(ctx, 102, 185, 455, 185, 'rgba(203,153,82,.12)', 5);
  brushLines(ctx, 141, 60, 125, 1120, 410, 90, '#889177', 0.07);
}

function paintRoom13(ctx, state, time) {
  const powered = Boolean(state.flags.powerRestored);
  gradientRect(ctx, 0, 0, 1280, 720, [[0, powered ? '#10292a' : '#071619'], [0.55, powered ? '#354039' : '#122526'], [1, '#071112']]);
  rect(ctx, 0, 108, 1280, 475, powered ? '#3b463c' : '#172c2c');
  speckle(ctx, 62, 0, 120, 1280, 440, 190, ['#0c1b1a', '#68765e', '#ad8052'], powered ? 0.1 : 0.05, 2);
  wallDetails(ctx, powered);

  if (powered) {
    lampGlow(ctx, 492, 196, 300, 'rgba(231,168,82,.43)');
    line(ctx, 492, 106, 492, 151, '#1f1712', 3);
    ellipse(ctx, 492, 166, 18, 23, '#d99a47', 0.95);
  } else {
    lampGlow(ctx, 596, 250, 175, 'rgba(80,130,126,.15)');
  }

  rounded(ctx, 2, 224, 118, 360, 4, '#2d211a', '#0f0b09', 4);
  gradientRect(ctx, 15, 246, 88, 316, [[0, '#1a1512'], [1, '#070c0c']]);
  line(ctx, 59, 246, 59, 562, '#4a3325', 4);
  ellipse(ctx, 94, 414, 5, 5, '#c49150', 0.9);
  signText(ctx, 'LORONG', 60, 238, 10, powered ? '#d6ad64' : '#6f6956');

  barredWindow(ctx, time);
  bed(ctx);
  deskAndDeck(ctx, state, time);
  wardrobeMirror(ctx, state);

  tileFloor(ctx, 570, 692, powered ? ['#31423b', '#101d1c'] : ['#1b302f', '#081314'], 44);
  looseTile(ctx, state);
  puddle(ctx, 740, 650, 95, '#162f2e', powered ? '#d29b50' : '#3d6662', 0.16);

  rounded(ctx, 55, 258, 104, 162, 5, '#2b211b', '#0f0b09', 3);
  batikPattern(ctx, 68, 272, 78, 112, '#4f3134', '#b98252', 33);
  line(ctx, 70, 397, 146, 397, '#af8253', 3);

  if (!powered) {
    ctx.fillStyle = 'rgba(0, 6, 8, .34)';
    ctx.fillRect(0, 0, 1280, 720);
  }
}
