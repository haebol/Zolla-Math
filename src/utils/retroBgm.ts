// Retro 8-bit game background music (144 BPM, 4-bar loop)

export type BgmVolumeLevel = 1 | 2 | 3;

const NOTE_FREQ: Record<string, number> = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5,
};

const RETRO_LEAD: (string | null)[] = [
  'E5', null, 'G5', null, 'C6', null, 'G5', null, 'E5', null, 'C5', 'D5', 'E5', null, 'G5', null,
  'A5', null, 'F5', null, 'G5', null, 'E5', null, 'F5', null, 'D5', null, 'E5', null, 'C5', null,
  'D5', 'F5', 'A5', null, 'G5', null, 'B5', null, 'C6', null, 'A5', null, 'G5', null, 'E5', null,
  'F5', null, 'G5', null, 'E5', null, 'C5', null, 'D5', 'G5', 'B5', null, 'G5', null, null, null,
];

const RETRO_BASS: (string | null)[] = [
  'C3', null, 'G3', null, 'C4', null, 'G3', null, 'C3', null, 'G3', null, 'E3', null, 'G3', null,
  'F3', null, 'C4', null, 'E3', null, 'C4', null, 'D3', null, 'G3', null, 'C3', null, 'G3', null,
  'D3', null, 'A3', null, 'G3', null, 'D4', null, 'A3', null, 'F3', null, 'G3', null, 'E3', null,
  'F3', null, 'G3', null, 'C3', null, 'A3', null, 'G3', null, 'D3', null, 'G3', null, 'B3', null,
];

const BGM_VOLUME_GAINS: Record<BgmVolumeLevel, { normal: number; ducked: number }> = {
  1: { normal: 0.22, ducked: 0.08 },
  2: { normal: 0.36, ducked: 0.13 },
  3: { normal: 0.54, ducked: 0.19 },
};

let audioCtx: AudioContext | null = null;
let bgmTimerId: number | null = null;
let bgmNextTime = 0;
let bgmStep = 0;
let bgmMasterGain: GainNode | null = null;
let bgmCtxRef: AudioContext | null = null;
let bgmDucked = false;
let bgmPaused = false;
let bgmVolumeLevel: BgmVolumeLevel = 2;
let bgmNoiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function getTargetBgmGain(): number {
  if (bgmPaused) return 0;
  const preset = BGM_VOLUME_GAINS[bgmVolumeLevel];
  return bgmDucked ? preset.ducked : preset.normal;
}

function ensureBgmGain(ctx: AudioContext): GainNode {
  if (!bgmMasterGain || bgmCtxRef !== ctx) {
    bgmMasterGain = ctx.createGain();
    bgmMasterGain.gain.setValueAtTime(getTargetBgmGain(), ctx.currentTime);
    bgmMasterGain.connect(ctx.destination);
    bgmCtxRef = ctx;
  }
  return bgmMasterGain;
}

function getBgmNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (bgmNoiseBuffer && bgmNoiseBuffer.sampleRate === ctx.sampleRate) {
    return bgmNoiseBuffer;
  }
  const len = Math.floor(ctx.sampleRate * 0.12);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  bgmNoiseBuffer = buf;
  return buf;
}

function scheduleRetroStep(
  ctx: AudioContext,
  dest: GainNode,
  step: number,
  time: number,
  stepDur: number
): void {
  const leadNote = RETRO_LEAD[step % RETRO_LEAD.length];
  const bassNote = RETRO_BASS[step % RETRO_BASS.length];

  // Warm CRT-filtered square lead
  if (leadNote && NOTE_FREQ[leadNote]) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(NOTE_FREQ[leadNote], time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, time);
    const dur = stepDur * 1.45;
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(0.16, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(filter);
    filter.connect(g);
    g.connect(dest);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  // Classic NES triangle walking bass
  if (bassNote && NOTE_FREQ[bassNote]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(NOTE_FREQ[bassNote], time);
    const dur = stepDur * 1.7;
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(0.28, time + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  // Light 8-bit hi-hat / snare tick
  if (step % 4 === 2 || step % 8 === 4) {
    const noise = ctx.createBufferSource();
    noise.buffer = getBgmNoiseBuffer(ctx);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(step % 8 === 4 ? 2200 : 6200, time);
    const g = ctx.createGain();
    g.gain.setValueAtTime(step % 8 === 4 ? 0.11 : 0.055, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + (step % 8 === 4 ? 0.08 : 0.035));
    noise.connect(hp);
    hp.connect(g);
    g.connect(dest);
    noise.start(time);
    noise.stop(time + 0.09);
  }
}

export function startRetroBgm(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx || bgmTimerId !== null) return;
    const dest = ensureBgmGain(ctx);
    bgmStep = 0;
    bgmNextTime = ctx.currentTime + 0.05;
    const stepDur = 60 / 144 / 4; // 144 BPM 16th-note grid

    const scheduleAhead = () => {
      const currentCtx = getAudioContext();
      if (!currentCtx) return;
      if (currentCtx.state === 'suspended') return;
      if (bgmNextTime < currentCtx.currentTime - 0.25) {
        bgmNextTime = currentCtx.currentTime + 0.04;
      }
      while (bgmNextTime < currentCtx.currentTime + 0.16) {
        scheduleRetroStep(currentCtx, dest, bgmStep, bgmNextTime, stepDur);
        bgmNextTime += stepDur;
        bgmStep = (bgmStep + 1) % 64;
      }
    };

    scheduleAhead();
    bgmTimerId = window.setInterval(scheduleAhead, 45);
  } catch {
    // Silent fallback
  }
}

export function stopRetroBgm(): void {
  if (bgmTimerId !== null) {
    window.clearInterval(bgmTimerId);
    bgmTimerId = null;
  }
}

export function setRetroBgmVolumeLevel(level: BgmVolumeLevel): void {
  bgmVolumeLevel = level;
  try {
    if (!bgmMasterGain || !bgmCtxRef) return;
    const now = bgmCtxRef.currentTime;
    bgmMasterGain.gain.cancelScheduledValues(now);
    bgmMasterGain.gain.setTargetAtTime(getTargetBgmGain(), now, 0.04);
  } catch {
    // Silent fallback
  }
}

export function setRetroBgmPaused(paused: boolean): void {
  bgmPaused = paused;
  try {
    if (!bgmMasterGain || !bgmCtxRef) return;
    const now = bgmCtxRef.currentTime;
    bgmMasterGain.gain.cancelScheduledValues(now);
    bgmMasterGain.gain.setTargetAtTime(getTargetBgmGain(), now, 0.04);
  } catch {
    // Silent fallback
  }
}

export function setRetroBgmDucking(ducked: boolean): void {
  bgmDucked = ducked;
  try {
    if (!bgmMasterGain || !bgmCtxRef) return;
    const now = bgmCtxRef.currentTime;
    bgmMasterGain.gain.cancelScheduledValues(now);
    bgmMasterGain.gain.setTargetAtTime(getTargetBgmGain(), now, 0.08);
  } catch {
    // Silent fallback
  }
}
