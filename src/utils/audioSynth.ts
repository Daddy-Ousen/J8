'use client';

// Web Audio API Matchday Ambient Synthesizer
// Generates authentic stadium crowd reverberation & matchday atmosphere with zero audio files!

class MatchdayAtmosphere {
  private ctx: AudioContext | null = null;
  private noiseNode: AudioNode | null = null;
  private gainNode: GainNode | null = null;
  private isPlaying: boolean = false;

  public init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public start() {
    if (typeof window === 'undefined') return;
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    try {
      // 1. Create Pink Noise Buffer for Crowd Reverberation
      const bufferSize = this.ctx.sampleRate * 3;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11; // Gain normalization
        b6 = white * 0.115926;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // 2. Bandpass filter to sculpt stadium roar (120Hz - 420Hz reverberant cavity)
      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(220, this.ctx.currentTime);
      bandpass.Q.setValueAtTime(1.8, this.ctx.currentTime);

      // 3. Lowpass filter for warm distance
      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(600, this.ctx.currentTime);

      // 4. Master Gain with smooth fade-in
      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.18, this.ctx.currentTime + 1.2);

      whiteNoise.connect(bandpass);
      bandpass.connect(lowpass);
      lowpass.connect(masterGain);
      masterGain.connect(this.ctx.destination);

      whiteNoise.start(0);
      this.noiseNode = whiteNoise;
      this.gainNode = masterGain;
      this.isPlaying = true;
    } catch (e) {
      console.warn('Audio atmospheric synthesizer error:', e);
      this.isPlaying = false;
    }
  }

  public stop() {
    if (this.ctx && this.gainNode && this.isPlaying) {
      try {
        this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, this.ctx.currentTime);
        this.gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
        setTimeout(() => {
          if (this.noiseNode) {
            try {
              (this.noiseNode as AudioBufferSourceNode).stop();
              this.noiseNode.disconnect();
            } catch {
              // Ignore already disconnected
            }
          }
          this.isPlaying = false;
        }, 500);
      } catch {
        this.isPlaying = false;
      }
    }
  }

  public playWhistle() {
    if (typeof window === 'undefined') return;
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    try {
      // Fox 40 Style Referee Whistle burst (Dual resonant frequencies: 2800Hz & 3100Hz)
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const whistleGain = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(2850, this.ctx.currentTime);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(3120, this.ctx.currentTime);

      whistleGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      whistleGain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + 0.04);
      whistleGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);

      osc1.connect(whistleGain);
      osc2.connect(whistleGain);
      whistleGain.connect(this.ctx.destination);

      osc1.start(this.ctx.currentTime);
      osc2.start(this.ctx.currentTime);
      osc1.stop(this.ctx.currentTime + 0.36);
      osc2.stop(this.ctx.currentTime + 0.36);
    } catch {
      // Non-blocking
    }
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }
}

export const stadiumAudio = new MatchdayAtmosphere();
