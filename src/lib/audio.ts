import { WEDDING_DATA } from "@/data/wedding";

/**
 * Wedding background music player with iOS/Android gesture-safe playback.
 * - Plays the configured MP3 file (`WEDDING_DATA.music.src`, default `/audio/about-you.mp3`)
 *   with smooth fade-in and seamless looping.
 * - Automatically falls back to a warm Web Audio API piano progression if the MP3 file
 *   has not been placed in `public/audio/` yet.
 */

class WeddingAudioPlayer {
  private audioEl: HTMLAudioElement | null = null;
  private audioAvailable: boolean | null = null;
  private fadeTimer: number | null = null;

  // Web Audio fallback state
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private synthTimer: number | null = null;
  private step = 0;

  private playing = false;
  private hasAppliedStartTime = false;

  private readonly chords: number[][] = [
    [293.66, 369.99, 440.0, 554.37, 659.25], // Dmaj9
    [220.0, 329.63, 440.0, 493.88, 554.37], // Aadd9
    [246.94, 293.66, 369.99, 440.0, 587.33], // Bm7
    [185.0, 277.18, 369.99, 440.0, 554.37], // F#m7
    [196.0, 293.66, 369.99, 493.88, 587.33], // Gmaj7
    [185.0, 293.66, 369.99, 440.0, 587.33], // D/F#
    [164.81, 246.94, 293.66, 392.0, 493.88], // Em7
    [220.0, 293.66, 329.63, 440.0, 554.37], // A7sus4
  ];

  /**
   * Call once on mount so the browser preloads metadata before the guest taps "Buka Undangan".
   * This preserves iOS Safari's strict user-gesture autoplay policy.
   */
  public preload(): void {
    if (typeof window === "undefined" || this.audioEl) return;
    const el = new Audio(WEDDING_DATA.music.src);
    el.loop = true;
    el.preload = "auto";
    el.volume = 0;

    el.addEventListener("canplay", () => {
      this.audioAvailable = true;
    });

    el.addEventListener("error", () => {
      this.audioAvailable = false;
    });

    this.audioEl = el;
  }

  private fadeInAudio(el: HTMLAudioElement, targetVolume: number): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
    }
    el.volume = 0;
    const steps = 18;
    let current = 0;
    this.fadeTimer = window.setInterval(() => {
      current += 1;
      const nextVol = Math.min(targetVolume, (targetVolume / steps) * current);
      el.volume = nextVol;
      if (current >= steps && this.fadeTimer !== null) {
        window.clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }, 80);
  }

  public async play(): Promise<boolean> {
    if (this.playing) return true;
    if (typeof window === "undefined") return false;

    if (!this.audioEl) {
      this.preload();
    }

    // Attempt direct MP3 playback immediately inside the click gesture
    if (this.audioEl && this.audioAvailable !== false) {
      try {
        if (
          !this.hasAppliedStartTime &&
          WEDDING_DATA.music.startTimeSeconds > 0
        ) {
          this.audioEl.currentTime = WEDDING_DATA.music.startTimeSeconds;
          this.hasAppliedStartTime = true;
        }
        await this.audioEl.play();
        this.audioAvailable = true;
        this.playing = true;
        this.fadeInAudio(this.audioEl, WEDDING_DATA.music.volume);
        return true;
      } catch {
        // File missing or blocked — fall back to ambient piano synth
        this.audioAvailable = false;
      }
    }

    return this.playFallbackSynth();
  }

  private async playFallbackSynth(): Promise<boolean> {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }

    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(
        0.14,
        this.ctx.currentTime + 1.2
      );
    }

    this.playing = true;
    this.scheduleNextNote();
    return true;
  }

  private scheduleNextNote(): void {
    if (!this.playing || !this.ctx || !this.masterGain) return;

    const chordIndex = Math.floor(this.step / 4) % this.chords.length;
    const noteIndex = this.step % 4;
    const chord = this.chords[chordIndex];
    const freq = chord[noteIndex % chord.length];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.32, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 2.8);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.9);
    overtone.stop(now + 2.9);

    if (noteIndex === 0) {
      const bass = this.ctx.createOscillator();
      const bassEnv = this.ctx.createGain();
      bass.type = "sine";
      bass.frequency.setValueAtTime(chord[0] / 2, now);
      bassEnv.gain.setValueAtTime(0.0001, now);
      bassEnv.gain.linearRampToValueAtTime(0.22, now + 0.4);
      bassEnv.gain.exponentialRampToValueAtTime(0.0008, now + 3.6);
      bass.connect(bassEnv);
      bassEnv.connect(this.masterGain);
      bass.start(now);
      bass.stop(now + 3.7);
    }

    this.step += 1;
    this.synthTimer = window.setTimeout(() => this.scheduleNextNote(), 820);
  }

  public pause(): void {
    this.playing = false;
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.synthTimer !== null) {
      window.clearTimeout(this.synthTimer);
      this.synthTimer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(
        0.0001,
        this.ctx.currentTime + 0.4
      );
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.playing) {
      this.pause();
      return false;
    }
    return this.play();
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const weddingAudio = new WeddingAudioPlayer();
