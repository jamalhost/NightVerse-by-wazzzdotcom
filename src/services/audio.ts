import type { PlayerSettings } from '../types';

export type SoundEffectType =
  | 'tap'
  | 'score'
  | 'merge'
  | 'bounce'
  | 'win'
  | 'lose'
  | 'hint'
  | 'water'
  | 'splash'
  | 'chime';

class NightverseAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambientNodes: { oscs: OscillatorNode[]; lfo: OscillatorNode; gain: GainNode } | null = null;
  private settings: PlayerSettings = {
    language: 'id',
    masterVolume: 0.7,
    musicVolume: 0.4,
    sfxVolume: 0.8,
    muted: false,
    ambientMusicEnabled: false,
    vibration: true,
    reducedMotion: false,
    quickPlayCategory: 'ALL',
  };
  private hasUserGesture = false;

  public updateSettings(next: PlayerSettings) {
    this.settings = next;
    if (this.ctx && this.masterGain && this.musicGain && this.sfxGain) {
      const now = this.ctx.currentTime;
      const master = next.muted ? 0 : next.masterVolume;
      this.masterGain.gain.setTargetAtTime(master, now, 0.04);
      this.musicGain.gain.setTargetAtTime(next.musicVolume * 0.16, now, 0.08);
      this.sfxGain.gain.setTargetAtTime(next.sfxVolume, now, 0.04);
    }
    if (this.hasUserGesture) {
      if (next.ambientMusicEnabled && !next.muted && next.musicVolume > 0.02) {
        this.startAmbient();
      } else {
        this.stopAmbient();
      }
    }
  }

  public unlockFromGesture() {
    this.hasUserGesture = true;
    this.ensureContext();
    if (this.settings.ambientMusicEnabled && !this.settings.muted && this.settings.musicVolume > 0.02) {
      this.startAmbient();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.hasUserGesture) return null;

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      const master = this.settings.muted ? 0 : this.settings.masterVolume;
      this.masterGain.gain.value = master;
      this.musicGain.gain.value = this.settings.musicVolume * 0.16;
      this.sfxGain.gain.value = this.settings.sfxVolume;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private startAmbient() {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain || this.ambientNodes) return;

    const padGain = ctx.createGain();
    padGain.gain.value = 0.001;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    padGain.connect(filter);
    filter.connect(this.musicGain);

    // Warm Dmaj9 midnight chord
    const freqs = [146.83, 220.0, 277.18, 329.63];
    const oscs = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (idx - 1.5) * 4;
      osc.connect(padGain);
      osc.start();
      return osc;
    });

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    padGain.gain.setTargetAtTime(0.35, ctx.currentTime, 1.2);
    this.ambientNodes = { oscs, lfo, gain: padGain };
  }

  public stopAmbient() {
    if (!this.ambientNodes || !this.ctx) return;
    const { oscs, lfo, gain } = this.ambientNodes;
    const now = this.ctx.currentTime;
    try {
      gain.gain.setTargetAtTime(0.0001, now, 0.25);
      setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // ignore
          }
        });
        try {
          lfo.stop();
          lfo.disconnect();
        } catch {
          // ignore
        }
      }, 400);
    } catch {
      // ignore
    }
    this.ambientNodes = null;
  }

  public play(effect: SoundEffectType, pitchFactor = 1) {
    if (this.settings.muted || this.settings.masterVolume <= 0.01 || this.settings.sfxVolume <= 0.01) {
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const playTone = (
      freq: number,
      endFreq: number,
      duration: number,
      type: OscillatorType = 'sine',
      delay = 0,
      vol = 0.16
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq * pitchFactor, now + delay);
      if (endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq * pitchFactor), now + delay + duration);
      }
      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.linearRampToValueAtTime(vol, now + delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(now + delay);
      osc.stop(now + delay + duration + 0.02);
    };

    switch (effect) {
      case 'tap':
        playTone(440, 320, 0.06, 'sine', 0, 0.1);
        break;
      case 'bounce':
        playTone(360, 520, 0.07, 'triangle', 0, 0.14);
        break;
      case 'score':
        playTone(523.25, 659.25, 0.12, 'triangle', 0, 0.16);
        playTone(783.99, 783.99, 0.15, 'sine', 0.06, 0.14);
        break;
      case 'merge':
        playTone(392, 587.33, 0.11, 'sine', 0, 0.15);
        break;
      case 'hint':
        playTone(659.25, 880, 0.18, 'sine', 0, 0.12);
        break;
      case 'water':
        playTone(480, 290, 0.16, 'sine', 0, 0.12);
        playTone(620, 380, 0.12, 'sine', 0.05, 0.08);
        break;
      case 'splash':
        playTone(260, 140, 0.22, 'triangle', 0, 0.16);
        playTone(540, 720, 0.18, 'sine', 0.08, 0.12);
        break;
      case 'chime':
        playTone(587.33, 587.33, 0.45, 'sine', 0, 0.12);
        playTone(880, 880, 0.5, 'sine', 0.07, 0.09);
        break;
      case 'win':
        playTone(523.25, 523.25, 0.15, 'triangle', 0, 0.16);
        playTone(659.25, 659.25, 0.15, 'triangle', 0.1, 0.16);
        playTone(783.99, 783.99, 0.18, 'triangle', 0.2, 0.18);
        playTone(1046.5, 1046.5, 0.35, 'sine', 0.3, 0.18);
        break;
      case 'lose':
        playTone(329.63, 246.94, 0.2, 'sawtooth', 0, 0.09);
        playTone(246.94, 164.81, 0.32, 'triangle', 0.14, 0.12);
        break;
    }
  }

  public vibrate(pattern: number | number[] = 14) {
    if (!this.settings.vibration) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // ignore unsupported browsers
      }
    }
  }
}

export const audioEngine = new NightverseAudioEngine();
