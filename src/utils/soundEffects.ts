const SOUND_PREF_KEY = 'pavilion_sound_enabled_v1';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  try {
    const saved = localStorage.getItem(SOUND_PREF_KEY);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_PREF_KEY, String(enabled));
  } catch {
    // ignore
  }
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delaySec = 0,
  endFreq?: number
) {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + durationSec);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/** Tactile ceramic cup / wooden menu tap sound */
export function playMenuClick() {
  playTone(460, 0.08, 'triangle', 0.06, 0, 580);
}

/** Warm harmonic espresso chime when adding an item to bag */
export function playAddToBagSound() {
  playTone(523.25, 0.14, 'sine', 0.07, 0); // C5
  playTone(659.25, 0.18, 'sine', 0.07, 0.055); // E5
  playTone(783.99, 0.22, 'triangle', 0.05, 0.11); // G5
}

/** Brass cafe counter bell for confirmed orders & reservations */
export function playSuccessBell() {
  playTone(880, 0.35, 'sine', 0.07, 0);
  playTone(1318.5, 0.42, 'sine', 0.045, 0.06);
  playTone(1760, 0.45, 'triangle', 0.025, 0.11);
}

/** Soft chime for opening drawers, QR studio, or chat */
export function playSoftChime() {
  playTone(392, 0.12, 'sine', 0.05, 0, 523.25);
}
