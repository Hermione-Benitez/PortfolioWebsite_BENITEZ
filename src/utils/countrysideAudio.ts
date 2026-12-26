/**
 * Synthesizes a soothing countryside afternoon soundscape using the Web Audio API:
 * - Swaying trees & gentle breeze (modulated filtered pink/brown noise)
 * - Distant & nearby countryside birds (soft melodic chirps & warbles panned toward the window)
 */
class CountrysideAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private lfoNodes: OscillatorNode[] = [];
  private birdTimer: number | null = null;
  private clockTimer: number | null = null;
  private isTick = true;
  private playing = false;

  public isPlaying(): boolean {
    return this.playing;
  }

  public async resumeIfSuspended(): Promise<void> {
    if (this.playing && this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  public async start(): Promise<void> {
    if (this.playing) return;

    const win = window as unknown as {
      __countrysideAudioStop?: () => void;
      webkitAudioContext?: typeof AudioContext;
    };
    win.__countrysideAudioStop?.();
    win.__countrysideAudioStop = () => this.stop();

    const AudioCtx = window.AudioContext || win.webkitAudioContext!;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const ctx = this.ctx;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.85, ctx.currentTime + 0.8);
    master.connect(ctx.destination);
    this.masterGain = master;

    this.setupTreeBreeze(ctx, master);
    this.playing = true;
    this.scheduleNextBird(400);
    this.startClockTicks();
  }

  public stop(): void {
    this.playing = false;

    if (this.birdTimer !== null) {
      window.clearTimeout(this.birdTimer);
      this.birdTimer = null;
    }

    if (this.clockTimer !== null) {
      window.clearInterval(this.clockTimer);
      this.clockTimer = null;
    }

    try {
      this.noiseSource?.stop();
      this.noiseSource?.disconnect();
    } catch {
      // Ignore already-stopped source
    }
    this.noiseSource = null;

    this.lfoNodes.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already-stopped oscillator
      }
    });
    this.lfoNodes = [];

    try {
      this.masterGain?.disconnect();
    } catch {
      // Ignore already-disconnected gain
    }
    this.masterGain = null;

    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  private setupTreeBreeze(ctx: AudioContext, master: GainNode): void {
    // 6-second seamless pink/brown noise buffer for soft wind & rustling leaves
    const duration = 6;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    // 1) Very soft, calm afternoon breeze swell
    const breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = 'lowpass';
    breezeFilter.frequency.value = 220;
    breezeFilter.Q.value = 0.5;

    const breezeGain = ctx.createGain();
    breezeGain.gain.value = 0.04;

    const breezeLfo = ctx.createOscillator();
    breezeLfo.type = 'sine';
    breezeLfo.frequency.value = 0.07; // ~14s calm, slow breeze cycle
    const breezeLfoDepth = ctx.createGain();
    breezeLfoDepth.gain.value = 55;
    breezeLfo.connect(breezeLfoDepth);
    breezeLfoDepth.connect(breezeFilter.frequency);

    // 2) Subtle swaying leaves rustle
    const leafFilter = ctx.createBiquadFilter();
    leafFilter.type = 'bandpass';
    leafFilter.frequency.value = 950;
    leafFilter.Q.value = 0.6;

    const leafGain = ctx.createGain();
    leafGain.gain.value = 0.018;

    const leafLfo = ctx.createOscillator();
    leafLfo.type = 'sine';
    leafLfo.frequency.value = 0.12; // ~8s gentle leaf shimmer cycle
    const leafLfoDepth = ctx.createGain();
    leafLfoDepth.gain.value = 0.012;
    leafLfo.connect(leafLfoDepth);
    leafLfoDepth.connect(leafGain.gain);

    // Pan slightly toward the open left window
    const panner = ctx.createStereoPanner();
    panner.pan.value = -0.35;

    noise.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(panner);

    noise.connect(leafFilter);
    leafFilter.connect(leafGain);
    leafGain.connect(panner);

    panner.connect(master);

    noise.start();
    breezeLfo.start();
    leafLfo.start();

    this.noiseSource = noise;
    this.lfoNodes = [breezeLfo, leafLfo];
  }

  private startClockTicks(): void {
    this.isTick = true;
    this.clockTimer = window.setInterval(() => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      this.playClockTick(this.ctx, this.masterGain, this.isTick);
      this.isTick = !this.isTick;
    }, 1000);
  }

  private playClockTick(ctx: AudioContext, master: GainNode, tick: boolean): void {
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const pan = ctx.createStereoPanner();

    // Alternate slightly between "tick" and "tock" frequencies, panned toward the top-right StudioClock
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(tick ? 1550 : 1220, now);
    osc.frequency.exponentialRampToValueAtTime(tick ? 620 : 480, now + 0.022);

    filter.type = 'bandpass';
    filter.frequency.value = tick ? 1700 : 1350;
    filter.Q.value = 1.8;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(tick ? 0.045 : 0.036, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    pan.pan.value = 0.55;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(pan);
    pan.connect(master);

    osc.start(now);
    osc.stop(now + 0.04);
  }

  private scheduleNextBird(delayMs?: number): void {
    if (!this.playing) return;
    const wait = delayMs ?? 1500 + Math.random() * 2800;
    this.birdTimer = window.setTimeout(() => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      this.playBirdCall(this.ctx, this.masterGain);
      this.scheduleNextBird();
    }, wait);
  }

  private playBirdCall(ctx: AudioContext, master: GainNode): void {
    const now = ctx.currentTime;
    const pan = ctx.createStereoPanner();
    pan.pan.value = -0.7 + Math.random() * 0.95; // Mostly near left window, occasionally wider

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.value = 3800;

    pan.connect(warmthFilter);
    warmthFilter.connect(master);

    const variant = Math.floor(Math.random() * 3);
    const baseVolume = 0.035 + Math.random() * 0.035;

    if (variant === 0) {
      // Cheerful two-note chirp
      this.triggerChirpNote(ctx, pan, now, 2100 + Math.random() * 400, 2850 + Math.random() * 350, 0.09, baseVolume);
      this.triggerChirpNote(ctx, pan, now + 0.14, 2450 + Math.random() * 350, 3250 + Math.random() * 300, 0.11, baseVolume * 0.9);
    } else if (variant === 1) {
      // Three-note gentle descending warble
      const startFreq = 2800 + Math.random() * 500;
      this.triggerChirpNote(ctx, pan, now, startFreq, startFreq * 0.82, 0.1, baseVolume * 0.85);
      this.triggerChirpNote(ctx, pan, now + 0.13, startFreq * 0.92, startFreq * 0.74, 0.1, baseVolume * 0.8);
      this.triggerChirpNote(ctx, pan, now + 0.27, startFreq * 0.84, startFreq * 0.68, 0.13, baseVolume * 0.7);
    } else {
      // Distant soft afternoon trill
      const osc = ctx.createOscillator();
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      const noteGain = ctx.createGain();

      const f = 1900 + Math.random() * 450;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.linearRampToValueAtTime(f * 1.12, now + 0.26);

      vib.type = 'sine';
      vib.frequency.value = 22;
      vibGain.gain.value = 85;
      vib.connect(vibGain);
      vibGain.connect(osc.frequency);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(baseVolume * 0.65, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      osc.connect(noteGain);
      noteGain.connect(pan);

      osc.start(now);
      vib.start(now);
      osc.stop(now + 0.3);
      vib.stop(now + 0.3);
    }
  }

  private triggerChirpNote(
    ctx: AudioContext,
    dest: AudioNode,
    startTime: number,
    startFreq: number,
    endFreq: number,
    duration: number,
    volume: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + duration * 0.22);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}

export const countrysideAudio = new CountrysideAudioEngine();
