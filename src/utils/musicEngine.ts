// Wedding Music Engine:
// 1) Plays user-uploaded MP4 / M4A / MP3 / WAV files via hidden HTML5 <video> (extracts MP4 audio cleanly!)
// 2) Plays custom remote MP4 / MP3 URLs
// 3) Falls back to built-in Web Audio API ambient harp/pad synthesizer

class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private mediaEl: HTMLVideoElement | null = null;
  private fadeTimerId: number | null = null;
  private isPlaying = false;
  private targetVolume = 0.65;

  private chordProgression = [
    [174.61, 220.0, 261.63, 329.63, 392.0, 523.25],
    [146.83, 220.0, 261.63, 329.63, 349.23, 440.0],
    [116.54, 174.61, 220.0, 293.66, 349.23, 440.0],
    [130.81, 196.0, 261.63, 329.63, 392.0, 440.0],
  ];
  private step = 0;

  public start(
    mode: 'ambient-harp' | 'custom-url' | 'uploaded-file',
    sourceUrl?: string
  ): boolean {
    this.stop();

    if ((mode === 'custom-url' || mode === 'uploaded-file') && sourceUrl?.trim()) {
      try {
        const el = document.createElement('video');
        el.src = sourceUrl.trim();
        el.loop = true;
        el.playsInline = true;
        el.muted = false;
        el.volume = 0.02;
        el.style.display = 'none';
        document.body.appendChild(el);
        this.mediaEl = el;

        const playPromise = el.play();
        if (playPromise) {
          playPromise.catch(() => {
            // If playback was blocked, fallback silently
          });
        }

        // Smooth cinema volume fade-in
        let vol = 0.02;
        this.fadeTimerId = window.setInterval(() => {
          if (!this.mediaEl) return;
          vol = Math.min(this.targetVolume, vol + 0.06);
          this.mediaEl.volume = vol;
          if (vol >= this.targetVolume && this.fadeTimerId !== null) {
            window.clearInterval(this.fadeTimerId);
            this.fadeTimerId = null;
          }
        }, 90);

        this.isPlaying = true;
        return true;
      } catch {
        // Fall through to ambient synth
      }
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.isPlaying = true;
    this.step = 0;
    this.playNextPluck();
    this.timerId = window.setInterval(() => this.playNextPluck(), 720);
    return true;
  }

  public setVolume(vol: number) {
    this.targetVolume = Math.max(0, Math.min(1, vol));
    if (this.mediaEl) {
      this.mediaEl.volume = this.targetVolume;
    }
  }

  private playNextPluck() {
    if (!this.ctx || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const chordIndex = Math.floor(this.step / 6) % this.chordProgression.length;
    const noteIndex = this.step % 6;
    const freq = this.chordProgression[chordIndex][noteIndex];

    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 1.8);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055 * this.targetVolume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.2);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.015 * this.targetVolume, now);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    osc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + 2.3);
    subOsc.stop(now + 1.4);

    if (noteIndex === 0) {
      const padOsc = this.ctx.createOscillator();
      const padGain = this.ctx.createGain();
      padOsc.type = 'sine';
      padOsc.frequency.setValueAtTime(freq, now);
      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.linearRampToValueAtTime(0.025 * this.targetVolume, now + 0.9);
      padGain.gain.exponentialRampToValueAtTime(0.0005, now + 4.2);
      padOsc.connect(padGain);
      padGain.connect(this.ctx.destination);
      padOsc.start(now);
      padOsc.stop(now + 4.3);
    }

    this.step += 1;
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.fadeTimerId !== null) {
      window.clearInterval(this.fadeTimerId);
      this.fadeTimerId = null;
    }
    if (this.mediaEl) {
      this.mediaEl.pause();
      this.mediaEl.remove();
      this.mediaEl = null;
    }
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const musicEngine = new WeddingMusicEngine();
