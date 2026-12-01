/**
 * Procedural mechanical typewriter audio synthesizer using Web Audio API.
 * Produces zero-latency key clacks and carriage return chimes synced to keystroke ticks.
 */

export function createTypewriterAudio() {
  if (typeof window === "undefined") {
    return null;
  }

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioCtx) return null;

  const ctx = new AudioCtx();

  // Pre-build short white-noise buffer once so every keystroke has zero allocation overhead
  const bufferSize = Math.floor(ctx.sampleRate * 0.045);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const channel = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    channel[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }

  const primeSilentBuffer = () => {
    try {
      // iOS Safari / mobile WebKit requires playing a 1-sample silent buffer inside a gesture
      const silent = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // Ignore if context is closing
    }
  };

  const unlock = async (): Promise<boolean> => {
    if (ctx.state === "closed") return false;
    if (ctx.state === "suspended") {
      primeSilentBuffer();
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    return ctx.state === "running";
  };

  const unlockSync = () => {
    if (ctx.state === "suspended") {
      primeSilentBuffer();
      ctx.resume().catch(() => {});
    }
  };

  const playKeystroke = (stepIndex: number) => {
    if (ctx.state !== "running") return;
    const now = ctx.currentTime;

    // Subtle pitch variance per key so cadence sounds mechanical, not synthetic
    const pitchJitter = 1 + ((stepIndex * 37) % 11 - 5) * 0.025;

    // 1. Crisp hammer strike transient (bandpass-filtered noise)
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2250 * pitchJitter, now);
    filter.Q.setValueAtTime(1.8, now);

    const strikeGain = ctx.createGain();
    strikeGain.gain.setValueAtTime(0.32, now);
    strikeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);

    noise.connect(filter);
    filter.connect(strikeGain);
    strikeGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.04);

    // 2. Warm wooden chassis thud
    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = "triangle";
    bodyOsc.frequency.setValueAtTime(145 * pitchJitter, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(52, now + 0.032);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.22, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(ctx.destination);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.038);
  };

  const playCarriageReturn = () => {
    if (ctx.state !== "running") return;
    const now = ctx.currentTime;

    // Delicate archival typewriter bell "ting" when dropping to second line
    const bell = ctx.createOscillator();
    bell.type = "sine";
    bell.frequency.setValueAtTime(1880, now);

    const harmonic = ctx.createOscillator();
    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(3760, now);

    const bellGain = ctx.createGain();
    bellGain.gain.setValueAtTime(0.11, now);
    bellGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.04, now);
    harmGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.2);

    bell.connect(bellGain);
    bellGain.connect(ctx.destination);
    harmonic.connect(harmGain);
    harmGain.connect(ctx.destination);

    bell.start(now);
    harmonic.start(now);
    bell.stop(now + 0.45);
    harmonic.stop(now + 0.22);
  };

  const playLineSweep = () => {
    if (ctx.state !== "running") return;
    const now = ctx.currentTime;

    // Extended soft air/quill brush glide across paper for 0.8s underline sweep
    const sweepLen = Math.floor(ctx.sampleRate * 0.82);
    const sweepBuf = ctx.createBuffer(1, sweepLen, ctx.sampleRate);
    const data = sweepBuf.getChannelData(0);
    for (let i = 0; i < sweepLen; i++) {
      const env = Math.sin((i / sweepLen) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const src = ctx.createBufferSource();
    src.buffer = sweepBuf;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(550, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.45);
    filter.frequency.exponentialRampToValueAtTime(900, now + 0.82);
    filter.Q.setValueAtTime(2.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.82);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.84);
  };

  const playWhoosh = () => {
    if (ctx.state === "closed") return;

    const scheduleWhoosh = () => {
      if (ctx.state === "closed") return;
      const now = ctx.currentTime;

      // Cinematic transition whoosh on "MULAI JELAJAH" click
      const whooshLen = Math.floor(ctx.sampleRate * 0.68);
      const whooshBuf = ctx.createBuffer(1, whooshLen, ctx.sampleRate);
      const data = whooshBuf.getChannelData(0);
      for (let i = 0; i < whooshLen; i++) {
        const t = i / whooshLen;
        const env = Math.sin(t * Math.PI) * Math.pow(1 - t, 0.35);
        data[i] = (Math.random() * 2 - 1) * env;
      }

      const src = ctx.createBufferSource();
      src.buffer = whooshBuf;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(180, now);
      filter.frequency.exponentialRampToValueAtTime(1650, now + 0.26);
      filter.frequency.exponentialRampToValueAtTime(220, now + 0.66);
      filter.Q.setValueAtTime(1.2, now);

      const airGain = ctx.createGain();
      airGain.gain.setValueAtTime(0.01, now);
      airGain.gain.linearRampToValueAtTime(0.45, now + 0.16);
      airGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

      src.connect(filter);
      filter.connect(airGain);
      airGain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.7);

      // Subtle deep sub-bass air swell
      const sub = ctx.createOscillator();
      sub.type = "sine";
      sub.frequency.setValueAtTime(115, now);
      sub.frequency.exponentialRampToValueAtTime(42, now + 0.55);

      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.01, now);
      subGain.gain.linearRampToValueAtTime(0.28, now + 0.12);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

      sub.connect(subGain);
      subGain.connect(ctx.destination);
      sub.start(now);
      sub.stop(now + 0.6);
    };

    if (ctx.state === "running") {
      scheduleWhoosh();
      return;
    }

    // Di HP (iOS/Android), panggil silent buffer + resume() sinkron di klik, lalu jadwalkan node saat hardware audio aktif
    primeSilentBuffer();
    ctx.resume().then(scheduleWhoosh).catch(() => {});
  };

  const dispose = () => {
    if (ctx.state !== "closed") {
      ctx.close().catch(() => {});
    }
  };

  return {
    get isRunning() {
      return ctx.state === "running";
    },
    unlock,
    unlockSync,
    playKeystroke,
    playCarriageReturn,
    playLineSweep,
    playWhoosh,
    dispose,
  };
}
