import { state, getEra } from './state.js';

export const particleSystem = {
  canvas: null,
  ctx: null,
  particles: [],
  rafId: null,
  init() {
    this.canvas = document.getElementById('ambient-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      r: 1.5 + Math.random() * 2.6,
      alpha: 0.25 + Math.random() * 0.5
    }));
    this.loop();
  },
  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = Math.max(300, rect.width);
    this.canvas.height = Math.max(200, rect.height);
  },
  loop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    const tick = () => {
      if (this.ctx && this.canvas) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        if (state.cinemaPlaying) {
          const style = getEra().particleStyle;
          this.particles.forEach(p => {
            if (style === 'lantern') {
              p.y -= 0.35; p.x += Math.sin(p.y * 0.02) * 0.25;
              this.ctx.fillStyle = `rgba(255, 206, 120, ${p.alpha})`;
            } else if (style === 'willow') {
              p.y += 0.3; p.x += 0.45;
              this.ctx.fillStyle = `rgba(235, 245, 225, ${p.alpha * 0.85})`;
            } else if (style === 'gold') {
              p.y += 0.25; p.x += Math.cos(p.y * 0.03) * 0.35;
              this.ctx.fillStyle = `rgba(255, 225, 145, ${p.alpha})`;
            } else {
              p.y += 0.35; p.x -= 0.3;
              this.ctx.fillStyle = `rgba(235, 150, 105, ${p.alpha * 0.8})`;
            }
            if (p.y < -10) p.y = this.canvas.height + 10;
            if (p.y > this.canvas.height + 10) p.y = -10;
            if (p.x < -10) p.x = this.canvas.width + 10;
            if (p.x > this.canvas.width + 10) p.x = -10;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            this.ctx.fill();
          });
        }
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }
};
