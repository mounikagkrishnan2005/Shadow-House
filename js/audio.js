(function (global) {
  const SH = (global.ShadowHouse = global.ShadowHouse || {});

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.droneOsc = null;
      this.droneOsc2 = null;
      this.droneGain = null;
      this.muted = SH.storage.getMuted();
      this.unlocked = false;
    }

    unlock() {
      if (this.unlocked) {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return;
      }

      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return;

      try {
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.45;
        this.master.connect(this.ctx.destination);
        this.startAmbience();
        this.unlocked = true;
      } catch (_err) {
        this.ctx = null;
      }
    }

    startAmbience() {
      if (!this.ctx || !this.master) return;
      const now = this.ctx.currentTime;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 180;

      this.droneGain = this.ctx.createGain();
      this.droneGain.gain.setValueAtTime(0.08, now);

      this.droneOsc = this.ctx.createOscillator();
      this.droneOsc.type = 'sawtooth';
      this.droneOsc.frequency.value = 55;

      this.droneOsc2 = this.ctx.createOscillator();
      this.droneOsc2.type = 'triangle';
      this.droneOsc2.frequency.value = 82.4;

      this.droneOsc.connect(filter);
      this.droneOsc2.connect(filter);
      filter.connect(this.droneGain);
      this.droneGain.connect(this.master);

      this.droneOsc.start(now);
      this.droneOsc2.start(now);
    }

    setTension(level) {
      if (!this.droneGain || !this.ctx) return;
      const clamped = Math.max(0, Math.min(1, level));
      const now = this.ctx.currentTime;
      this.droneGain.gain.setTargetAtTime(0.06 + clamped * 0.12, now, 0.25);
      if (this.droneOsc2) {
        this.droneOsc2.frequency.setTargetAtTime(82.4 - clamped * 7.5, now, 0.35);
      }
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      SH.storage.setMuted(this.muted);
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.45, this.ctx.currentTime, 0.04);
      }
    }

    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    }

    tone({ type = 'sine', freqStart = 440, freqEnd = 440, duration = 0.16, gain = 0.18, delay = 0 }) {
      if (!this.ctx || !this.master || this.muted) return;
      const start = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, start);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), start + duration);
      }
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(gain, start + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(env);
      env.connect(this.master);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    }

    playIgnite() {
      this.tone({ type: 'triangle', freqStart: 310, freqEnd: 620, duration: 0.22, gain: 0.22 });
      this.tone({ type: 'sine', freqStart: 520, freqEnd: 880, duration: 0.26, gain: 0.12, delay: 0.05 });
    }

    playLampOut() {
      this.tone({ type: 'sawtooth', freqStart: 220, freqEnd: 78, duration: 0.28, gain: 0.11 });
    }

    playPickup() {
      this.tone({ type: 'sine', freqStart: 520, freqEnd: 780, duration: 0.12, gain: 0.16 });
      this.tone({ type: 'sine', freqStart: 780, freqEnd: 1040, duration: 0.14, gain: 0.12, delay: 0.08 });
    }

    playHit() {
      this.tone({ type: 'sawtooth', freqStart: 150, freqEnd: 52, duration: 0.34, gain: 0.28 });
      this.tone({ type: 'square', freqStart: 98, freqEnd: 40, duration: 0.22, gain: 0.1 });
    }

    playWallShift() {
      this.tone({ type: 'triangle', freqStart: 92, freqEnd: 64, duration: 0.35, gain: 0.1 });
    }

    playLevelClear() {
      [392, 493.88, 587.33, 783.99].forEach((freq, idx) => {
        this.tone({ type: 'triangle', freqStart: freq, freqEnd: freq, duration: 0.32, gain: 0.18, delay: idx * 0.09 });
      });
    }

    playWin() {
      [392, 493.88, 587.33, 783.99, 987.77].forEach((freq, idx) => {
        this.tone({ type: 'triangle', freqStart: freq, freqEnd: freq * 1.005, duration: 0.45, gain: 0.2, delay: idx * 0.1 });
      });
    }

    playLose() {
      [260, 210, 165, 110].forEach((freq, idx) => {
        this.tone({ type: 'sawtooth', freqStart: freq, freqEnd: freq * 0.82, duration: 0.38, gain: 0.14, delay: idx * 0.14 });
      });
    }

    playClick() {
      this.tone({ type: 'sine', freqStart: 620, freqEnd: 460, duration: 0.06, gain: 0.1 });
    }
  }

  SH.audio = new SoundEngine();
})(window);
