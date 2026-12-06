class KostAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.rainNodes = null;
    this.nextPluck = 0;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.18;
      this.master.connect(this.ctx.destination);
      this.startRain();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (this.master) this.master.gain.value = enabled ? 0.18 : 0;
  }

  startRain() {
    const ctx = this.ctx;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.025 * white) / 1.025;
      data[i] = last * 2.8;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1350;
    filter.Q.value = 0.45;
    const gain = ctx.createGain();
    gain.gain.value = 0.16;
    source.connect(filter).connect(gain).connect(this.master);
    source.start();
    this.rainNodes = { source, filter, gain };
  }

  tone(freq, duration = 0.08, type = 'sine', volume = 0.18, when = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + when);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + when + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + when + duration);
    osc.connect(gain).connect(this.master);
    osc.start(ctx.currentTime + when);
    osc.stop(ctx.currentTime + when + duration + 0.03);
  }

  noiseBurst(duration = 0.09, volume = 0.2, frequency = 800) {
    const ctx = this.ensure();
    if (!ctx) return;
    const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    src.connect(filter).connect(gain).connect(this.master);
    src.start();
  }

  play(name) {
    if (!this.enabled) return;
    if (name === 'click') this.tone(620, 0.045, 'triangle', 0.08);
    else if (name === 'take') { this.tone(520, 0.08, 'triangle', 0.12); this.tone(780, 0.09, 'triangle', 0.09, 0.055); }
    else if (name === 'use') { this.noiseBurst(0.08, 0.12, 1300); this.tone(390, 0.08, 'sine', 0.1, 0.04); }
    else if (name === 'talk') this.tone(300, 0.055, 'sine', 0.07);
    else if (name === 'power') { this.tone(110, 0.2, 'sawtooth', 0.11); this.tone(880, 0.18, 'triangle', 0.1, 0.11); }
    else if (name === 'tape') { this.noiseBurst(0.28, 0.08, 2100); this.tone(220, 0.22, 'triangle', 0.07, 0.05); }
    else if (name === 'thunder') { this.noiseBurst(0.75, 0.3, 130); this.tone(55, 0.55, 'sine', 0.2); }
    else if (name === 'bad') this.tone(145, 0.14, 'square', 0.07);
  }

  tick(time) {
    if (!this.ctx || !this.enabled) return;
    if (time < this.nextPluck) return;
    this.nextPluck = time + 3600 + Math.random() * 2800;
    const scale = [196, 220, 247, 294, 330, 392];
    const base = scale[Math.floor(Math.random() * scale.length)];
    this.tone(base, 0.65, 'sine', 0.025);
    this.tone(base * 2.01, 0.5, 'triangle', 0.012, 0.04);
  }
}
