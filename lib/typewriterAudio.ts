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

  const unlock = async (): Promise<boolean> => {
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    return ctx.state === "running";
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
    playKeystroke,
    playCarriageReturn,
    dispose,
  };
}
