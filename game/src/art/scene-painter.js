
const painters = {
  porch: paintPorch,
  kitchen: paintKitchen,
  corridor: paintCorridor,
  room13: paintRoom13,
  alley: paintAlley,
  rooftop: paintRooftop,
};

function hotspotCue(ctx, hotspot, time, active, selected) {
  const cx = hotspot.x + hotspot.w / 2;
  const cy = hotspot.y + hotspot.h / 2;
  const pulse = 0.45 + Math.sin(time / 420 + cx) * 0.16;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = active ? (selected ? '#f2c467' : '#eadcae') : `rgba(218,190,119,${pulse * 0.35})`;
  const size = active ? 7 : 4;
  ctx.fillRect(-size / 2, -size / 2, size, size);
  ctx.restore();

  if (!active) return;
  ctx.save();
  ctx.strokeStyle = selected ? 'rgba(242,196,103,.95)' : 'rgba(232,220,174,.86)';
  ctx.lineWidth = 2;
  ctx.setLineDash([9, 6]);
  rounded(ctx, hotspot.x - 6, hotspot.y - 6, hotspot.w + 12, hotspot.h + 12, 10, 'rgba(0,0,0,0)', ctx.strokeStyle, 2);
  ctx.setLineDash([]);
  const corner = '#f0d48b';
  const x = hotspot.x - 10;
  const y = hotspot.y - 10;
  const r = hotspot.x + hotspot.w + 10;
  const b = hotspot.y + hotspot.h + 10;
  for (const [x1, y1, x2, y2] of [[x, y, x + 28, y], [x, y, x, y + 28], [r, y, r - 28, y], [r, y, r, y + 28], [x, b, x + 28, b], [x, b, x, b - 28], [r, b, r - 28, b], [r, b, r, b - 28]]) {
    line(ctx, x1, y1, x2, y2, corner, 3, 0.9);
  }
  ctx.restore();
}

function clickPulse(ctx, state, time) {
  const pulse = state.clickPulse;
  if (!pulse) return;
  const age = time - pulse.time;
  if (age > 620) return;
  const t = age / 620;
  ctx.save();
  ctx.strokeStyle = `rgba(240,207,123,${1 - t})`;
  ctx.lineWidth = 3 * (1 - t) + 1;
  ctx.beginPath();
  ctx.arc(pulse.x, pulse.y, 9 + t * 42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = `rgba(151,213,201,${(1 - t) * 0.7})`;
  ctx.beginPath();
  ctx.arc(pulse.x, pulse.y, 4 + t * 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function vignette(ctx) {
  const gradient = ctx.createRadialGradient(640, 330, 220, 640, 360, 790);
  gradient.addColorStop(0, 'rgba(0,0,0,0)');
  gradient.addColorStop(0.7, 'rgba(0,0,0,.1)');
  gradient.addColorStop(1, 'rgba(0,0,0,.48)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1280, 720);
}

function paintScene(ctx, state, time) {
  const scene = SCENES[state.scene];
  painters[state.scene](ctx, state, time);

  const hotspots = hotspotsFor(state.scene, state.flags);
  for (const hotspot of hotspots) {
    hotspotCue(ctx, hotspot, time, state.hoverHotspot === hotspot.id || state.focusedHotspot === hotspot.id, Boolean(state.selectedItem));
  }

  for (const hotspot of hotspots) {
    if (hotspot.kind !== 'character') continue;
    drawNpc(ctx, hotspot.character, hotspot.x + hotspot.w / 2, scene.floorY, time, { cough: hotspot.character === 'naya' && !state.flags.nayaTrust });
  }

  if (state.scene === 'rooftop' && state.flags.bimoMet && !state.flags.endingComplete) {
    drawNpc(ctx, 'bimo', 942, scene.floorY, time, {});
  }

  const playerFloor = scene.floorY;
  drawPlayer(ctx, state.player.x, playerFloor, state.player.walking, state.player.facing, time);
  clickPulse(ctx, state, time);

  if (state.scene === 'porch' || state.scene === 'alley' || state.scene === 'rooftop') {
    rain(ctx, time + 500, state.scene === 'rooftop' ? 0.65 : 0.8, true);
  }
  brushLines(ctx, 919, 0, 0, 1280, 720, 72, '#d8c27e', 0.024);
  speckle(ctx, 533, 0, 0, 1280, 720, 170, ['#e7d6a0', '#092224', '#7fb0a2'], 0.035, 1.4);
  vignette(ctx);
}
