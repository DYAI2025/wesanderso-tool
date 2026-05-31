/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class AudioSynth {
  private ctx: AudioContext | null = null;
  private soundEnabled: boolean = true;
  private humNode: OscillatorNode | null = null;
  private humGain: GainNode | null = null;

  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.warn('Web Audio NOT supported:', e);
    }
  }

  toggleSound(enabled: boolean) {
    this.soundEnabled = enabled;
    if (!enabled && this.humGain) {
      this.humGain.gain.setValueAtTime(0, this.ctx?.currentTime || 0);
    } else if (enabled && this.humGain && this.ctx) {
      this.humGain.gain.setValueAtTime(0.005, this.ctx.currentTime);
    }
  }

  playClick() {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, t);
    osc.frequency.exponentialRampToValueAtTime(120, t + 0.04);

    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.05);
  }

  playTick() {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2200, t);
    osc.frequency.exponentialRampToValueAtTime(1800, t + 0.015);

    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.02);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.025);
  }

  playMechanicalToggle() {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    // double-click
    this.playClick();
    setTimeout(() => this.playTick(), 40);
  }

  startProjectorHum() {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx || this.humNode) return;

    try {
      const t = this.ctx.currentTime;
      this.humNode = this.ctx.createOscillator();
      this.humGain = this.ctx.createGain();

      this.humNode.type = 'triangle';
      this.humNode.frequency.setValueAtTime(63, t); // low 60Hz hum

      // add a bit of vibrato
      const vibrato = this.ctx.createOscillator();
      const vibratoGain = this.ctx.createGain();
      vibrato.frequency.setValueAtTime(14, t); // flickering hum rate
      vibratoGain.gain.setValueAtTime(5, t);

      vibrato.connect(vibratoGain);
      vibratoGain.connect(this.humNode.frequency);

      this.humGain.gain.setValueAtTime(this.soundEnabled ? 0.006 : 0, t);

      this.humNode.connect(this.humGain);
      this.humGain.connect(this.ctx.destination);

      vibrato.start(t);
      this.humNode.start(t);
    } catch (e) {
      console.warn('Failed to start hum:', e);
    }
  }

  stopProjectorHum() {
    if (this.humNode) {
      try {
        this.humNode.stop();
        this.humNode.disconnect();
      } catch (e) {}
      this.humNode = null;
    }
  }
}

export const audio = new AudioSynth();
export default audio;
