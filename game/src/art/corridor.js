
function perspectiveHall(ctx, powered) {
  poly(ctx, [[0, 145], [1280, 145], [1005, 602], [275, 602]], powered ? '#243f3f' : '#142a2d');
  poly(ctx, [[0, 145], [275, 602], [0, 720]], '#102629');
  poly(ctx, [[1280, 145], [1005, 602], [1280, 720]], '#0c2024');
  poly(ctx, [[275, 602], [1005, 602], [1280, 720], [0, 720]], '#091719');
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    line(ctx, 292 + t * 700, 590 - t * 350, 515 + t * 250, 190 + t * 40, 'rgba(222,195,139,.08)', 2);
  }
  speckle(ctx, 92, 0, 155, 1280, 440, 150, ['#5c7467', '#0c1d1e', '#a77e52'], 0.07, 2);
}

function door(ctx, x, y, w, h, number, color, open = false) {
  rounded(ctx, x, y, w, h, 4, '#2c211b', '#0f0c0a', 4);
  rounded(ctx, x + 10, y + 13, w - 20, h - 13, 2, open ? '#0a1516' : color, '#5a3f2c', 3);
  line(ctx, x + w / 2, y + 16, x + w / 2, y + h - 8, 'rgba(30,20,14,.5)', 3);
  signText(ctx, number, x + w / 2, y + 28, 22, '#e0c078');
  ellipse(ctx, x + w - 26, y + h * 0.54, 5, 5, '#c7954e', 0.9);
  if (open) {
    const glow = ctx.createLinearGradient(x, y, x + w, y + h);
    glow.addColorStop(0, 'rgba(217,151,70,.08)');
    glow.addColorStop(1, 'rgba(217,151,70,.32)');
    ctx.fillStyle = glow;
    ctx.fillRect(x + 13, y + 16, w - 26, h - 20);
  }
}

function fuseBox(ctx, state, time) {
  rounded(ctx, 139, 231, 135, 170, 7, '#24312f', '#0b1211', 5);
  rounded(ctx, 154, 249, 104, 121, 4, '#354642', '#121d1c', 3);
  signText(ctx, 'LISTRIK', 206, 233, 12, '#cfb06d');
  for (let i = 0; i < 3; i++) {
    line(ctx, 172 + i * 24, 270, 172 + i * 24, 324, '#141e1d', 8);
    ellipse(ctx, 172 + i * 24, 266, 7, 7, i === 1 && state.flags.powerRestored ? '#e6bc62' : '#692e27', 0.9);
  }
  if (!state.flags.powerRestored) {
    const spark = Math.sin(time / 90) > 0.82 ? 0.7 : 0;
    line(ctx, 205, 326, 220, 345, '#f2d688', 2, spark);
    line(ctx, 220, 326, 205, 347, '#f2d688', 1, spark);
  } else {
    ellipse(ctx, 205, 281, 42, 22, '#d6a24f', 0.12);
  }
}

function noticeBoard(ctx) {
  rounded(ctx, 313, 207, 190, 176, 5, '#3a281e', '#16100d', 4);
  rect(ctx, 326, 220, 164, 150, '#6b5638');
  paper(ctx, 339, 230, 70, 88, -0.06, '#d4c7a5', '#3e312b');
  paper(ctx, 421, 238, 59, 68, 0.09, '#c9b88e', '#3e312b');
  paper(ctx, 360, 323, 92, 38, 0.02, '#d8cda9', '#3e312b');
  ellipse(ctx, 461, 316, 8, 8, '#8f2e25', 0.9);
  signText(ctx, 'PENGUMUMAN', 408, 219, 9, '#e2c681');
}

function roofDoor(ctx, state) {
  door(ctx, 1080, 213, 136, 360, 'ATAP', '#392c25', state.flags.roofUnlocked);
  rounded(ctx, 1131, 357, 39, 49, 6, state.flags.roofUnlocked ? '#65736e' : '#1c2524', '#aab7ad', 3);
  line(ctx, 1150, 357, 1150, 335, '#aab7ad', 5);
  if (!state.flags.roofUnlocked) ellipse(ctx, 1150, 382, 5, 7, '#c7d5cd', 0.8);
}

function paintCorridor(ctx, state, time) {
  const powered = Boolean(state.flags.powerRestored);
  gradientRect(ctx, 0, 0, 1280, 720, [[0, '#07191e'], [0.6, powered ? '#1d3838' : '#10262b'], [1, '#061112']]);
  perspectiveHall(ctx, powered);

  if (powered) lampGlow(ctx, 642, 176, 300, 'rgba(210,226,184,.34)');
  line(ctx, 528, 149, 754, 149, '#1e2e2d', 7);
  rect(ctx, 552, 140, 176, 19, powered ? '#d9e0bd' : '#354543');
  if (!powered && Math.sin(time / 230) > 0.78) rect(ctx, 552, 140, 176, 19, 'rgba(190,211,169,.22)');

  door(ctx, 35, 245, 135, 320, '11', '#493024');
  door(ctx, 582, 222, 164, 352, '13', '#493024', state.flags.room13Open);
  door(ctx, 774, 246, 126, 315, '12', '#3f2c25');
  roofDoor(ctx, state);

  fuseBox(ctx, state, time);
  noticeBoard(ctx);

  const laundrySpots = [292, 354, 790, 852, 914];
  for (let i = 0; i < laundrySpots.length; i++) {
    const x = laundrySpots[i];
    cloth(ctx, x, 153, 38, 54 + (i % 2) * 12, i % 2 ? '#375c59' : '#7b463d', time, i);
  }
  for (const [sx, sy, flip] of [[526, 586, 1], [765, 590, -1], [1040, 588, 1]]) {
    ellipse(ctx, sx, sy, 16, 6, '#5a392b', 0.85);
    ellipse(ctx, sx + flip * 18, sy + 5, 16, 6, '#6b4530', 0.85);
    line(ctx, sx - 7, sy - 2, sx + 6, sy + 2, '#c49557', 2, 0.65);
  }

  poly(ctx, [[0, 555], [210, 555], [180, 700], [0, 720]], '#0a1718');
  for (let i = 0; i < 7; i++) {
    line(ctx, 8 + i * 16, 574 + i * 18, 190 - i * 7, 574 + i * 18, '#35524c', 5, 0.85);
    line(ctx, 8 + i * 16, 579 + i * 18, 190 - i * 7, 579 + i * 18, '#071213', 3, 0.8);
  }
  signText(ctx, 'DAPUR', 104, 566, 11, '#d2ad64');
  line(ctx, 204, 552, 172, 700, '#5d3f2a', 5);

  tileFloor(ctx, 585, 690, powered ? ['#1d3937', '#081717'] : ['#142a2b', '#071313'], 37);
  puddle(ctx, 687, 642, 128, '#163737', powered ? '#d8b15f' : '#3f6460', 0.24);
  puddle(ctx, 260, 665, 85, '#102c2d', '#c8934b', 0.16);

  line(ctx, 584, 574, 742, 574, state.flags.room13Open ? 'rgba(230,169,82,.5)' : 'rgba(230,169,82,.08)', 4);
  brushLines(ctx, 101, 0, 570, 1280, 145, 50, '#96a784', 0.08);
}
