/**
 * Web Audio API synthesizer for Facebook Messenger-style typing, send, and receive sounds.
 * Unlocks automatically on the first user gesture and respects explicit mute state.
 */
class FaqSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private unlocked = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock = (): void => {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    this.unlocked = ctx.state === 'running';
  };

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (!muted) {
      this.unlock();
    }
  }

  /**
   * Soft, bubbly Facebook Messenger-style typing tap burst.
   */
  public playMessengerTyping(volume = 0.32): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const tapCount = 3 + Math.floor(Math.random() * 2); // 3-4 taps

    for (let i = 0; i < tapCount; i++) {
      const t = now + i * (0.048 + Math.random() * 0.022);
      const baseFreq = 640 + Math.random() * 240;

      // Soft rounded bubble pop
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, t);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.28, t + 0.025);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(volume * 0.16, t + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.042);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.048);

      // Subtle crisp tactile click
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = 'triangle';
      clickOsc.frequency.setValueAtTime(1750 + Math.random() * 350, t);
      clickGain.gain.setValueAtTime(0.0001, t);
      clickGain.gain.linearRampToValueAtTime(volume * 0.05, t + 0.002);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);

      clickOsc.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickOsc.start(t);
      clickOsc.stop(t + 0.02);
    }
  }

  /**
   * Messenger-style upward "bloop/whoosh" when a question is sent.
   */
  public playMessengerSend(volume = 0.45): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(1120, now + 0.095);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume * 0.22, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.125);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  /**
   * Messenger-style two-note incoming pop when an answer opens.
   */
  public playMessengerReceive(volume = 0.5): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const notes = [
      { freq: 783.99, delay: 0, dur: 0.13 }, // G5
      { freq: 1046.5, delay: 0.065, dur: 0.22 }, // C6
    ];

    for (const note of notes) {
      const t = now + note.delay;

      const osc = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const gain = ctx.createGain();
      const harmGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, t);

      harm.type = 'sine';
      harm.frequency.setValueAtTime(note.freq * 2, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(volume * 0.22, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + note.dur);

      harmGain.gain.setValueAtTime(0.0001, t);
      harmGain.gain.linearRampToValueAtTime(volume * 0.06, t + 0.008);
      harmGain.gain.exponentialRampToValueAtTime(0.0001, t + note.dur * 0.7);

      osc.connect(gain);
      harm.connect(harmGain);
      gain.connect(ctx.destination);
      harmGain.connect(ctx.destination);

      osc.start(t);
      harm.start(t);
      osc.stop(t + note.dur + 0.01);
      harm.stop(t + note.dur + 0.01);
    }
  }
}

export const faqSoundEngine = new FaqSoundEngine();
