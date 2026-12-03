let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  type: 'click' | 'positive' | 'negative' | 'ending_bad' | 'ending_good',
  muted: boolean
) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (freq: number, startOffset: number, duration: number, wave: OscillatorType, gainPeak = 0.06) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  if (type === 'click') {
    playNote(460, 0, 0.07, 'triangle', 0.045);
  } else if (type === 'positive') {
    playNote(523.25, 0, 0.11, 'sine', 0.05);
    playNote(659.25, 0.07, 0.14, 'sine', 0.05);
  } else if (type === 'negative') {
    playNote(280, 0, 0.12, 'triangle', 0.05);
    playNote(210, 0.09, 0.18, 'triangle', 0.05);
  } else if (type === 'ending_bad') {
    playNote(311.13, 0, 0.18, 'sawtooth', 0.04);
    playNote(277.18, 0.15, 0.18, 'sawtooth', 0.04);
    playNote(220, 0.3, 0.35, 'sawtooth', 0.045);
  } else if (type === 'ending_good') {
    playNote(523.25, 0, 0.12, 'triangle', 0.055);
    playNote(659.25, 0.1, 0.12, 'triangle', 0.055);
    playNote(783.99, 0.2, 0.16, 'triangle', 0.06);
    playNote(1046.5, 0.32, 0.36, 'sine', 0.06);
  }
}
