import { state } from './state.js';

let bgmTimer = null;

function ensureCtx() {
  if (!state.audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    state.audioCtx = new AC();
  }
  if (state.audioCtx.state === 'suspended') {
    state.audioCtx.resume();
  }
  return state.audioCtx;
}

export function playSound(type = 'abacus') {
  if (!state.soundEnabled) return;
  try {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'abacus') {
      // 双响清脆木质算盘珠声
      [0, 0.045].forEach((delay, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(idx === 0 ? 1150 : 1420, now + delay);
        osc.frequency.exponentialRampToValueAtTime(360, now + delay + 0.05);
        gain.gain.setValueAtTime(0.24, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.065);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 0.07);
      });
    } else if (type === 'guzheng') {
      // 古筝五声琶音滚奏（宫商角徵羽高八度）
      const notes = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        gain.gain.setValueAtTime(0.16, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.56);
      });
    } else if (type === 'era') {
      // 浑厚编钟双音共鸣
      [261.63, 523.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(idx === 0 ? 0.22 : 0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.92);
      });
    } else if (type === 'warn') {
      // 低沉铜锣警示
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.4);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.46);
    }
  } catch (e) {}
}

// 巡游短片专用：古风五声背景旋律循环
const PENTATONIC_MELODY = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0];
let melodyStep = 0;

export function startTourBgm() {
  stopTourBgm();
  if (!state.soundEnabled) return;
  const playNote = () => {
    if (!state.tourActive || !state.soundEnabled) return;
    try {
      const ctx = ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freq = PENTATONIC_MELODY[melodyStep % PENTATONIC_MELODY.length];
      melodyStep += 1;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.15);
    } catch (e) {}
  };
  playNote();
  bgmTimer = setInterval(playNote, 750);
}

export function stopTourBgm() {
  if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
}
