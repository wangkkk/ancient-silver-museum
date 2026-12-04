import { ERAS } from '../data/eras.js';
import { state, fmtRmb } from '../core/state.js';

export function renderSvgDonutChart(catTotals, totalExpense) {
  const container = document.getElementById('svg-donut-container');
  const entries = Object.entries(catTotals).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  if (entries.length === 0 || totalExpense <= 0) {
    container.innerHTML = `<div class="text-xs text-center py-8 text-[#7c6f5e]">暂无开销数据</div>`;
    return;
  }

  const palette = {
    '三餐': '#a63429',
    '衣袜': '#c27828',
    '医药': '#3d6b5e',
    '日用': '#6b5b95',
    '住行': '#3f5e7a',
    '养家': '#d95d39',
    '社交大件': '#8c5a3c'
  };
  const fallbackColors = ['#a63429', '#3d6b5e', '#b8863b', '#3f5e7a', '#8c5a3c', '#6b5b95', '#d95d39'];

  const cx = 92, cy = 92, r = 68;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  const slicesSvg = entries.map(([cat, val], idx) => {
    const pct = val / totalExpense;
    const dash = pct * circumference;
    const color = palette[cat] || fallbackColors[idx % fallbackColors.length];
    const seg = `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent"
        stroke="${color}" stroke-width="26"
        stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}"
        stroke-dashoffset="${(-offset).toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})">
        <title>${cat}：${fmtRmb(val)}（${(pct * 100).toFixed(1)}%）</title>
      </circle>
    `;
    offset += dash;
    return seg;
  }).join('');

  const legendHtml = entries.map(([cat, val], idx) => {
    const pct = ((val / totalExpense) * 100).toFixed(1);
    const color = palette[cat] || fallbackColors[idx % fallbackColors.length];
    return `
      <div class="flex items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background:${color}"></span>
          <span class="text-[#231f20] font-medium truncate">${cat}</span>
        </div>
        <div class="text-right shrink-0">
          <span class="font-bold text-[#231f20]">${fmtRmb(val)}</span>
          <span class="text-[11px] text-[#7c6f5e] ml-1">${pct}%</span>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="flex flex-col sm:flex-row items-center gap-4">
      <svg viewBox="0 0 184 184" class="w-40 h-40 shrink-0" role="img" aria-label="生活开销结构环形图">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="#ede5d5" stroke-width="26"></circle>
        ${slicesSvg}
        <text x="${cx}" y="${cy - 6}" text-anchor="middle" fill="#6e6252" font-size="10">总开销</text>
        <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="#a63429" font-size="15" font-weight="bold">${fmtRmb(totalExpense)}</text>
      </svg>
      <div class="flex-1 w-full space-y-1.5">${legendHtml}</div>
    </div>
  `;
}

export function renderSvgErasBarChart() {
  const container = document.getElementById('svg-bar-container');
  const maxVal = Math.max(...ERAS.map(e => e.rmbPerUnit));
  const W = 440, H = 205;
  const padL = 12, padR = 12, padT = 26, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const step = plotW / ERAS.length;
  const barW = Math.min(34, step * 0.62);

  const gridLines = [0.25, 0.5, 0.75, 1].map(f => {
    const y = padT + plotH * (1 - f);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#ece3d1" stroke-dasharray="3 3" stroke-width="1" />`;
  }).join('');

  const barsSvg = ERAS.map((e, i) => {
    const ratio = Math.max(0.03, e.rmbPerUnit / maxVal);
    const h = ratio * plotH;
    const x = padL + i * step + (step - barW) / 2;
    const y = padT + plotH - h;
    const isCurrent = e.id === state.eraId;
    const fill = isCurrent ? '#a63429' : '#c6ae84';

    return `
      <g class="svg-bar cursor-pointer" data-era-id="${e.id}">
        <title>${e.shortName}：1 ${e.unitLabel} ≈ ¥${e.rmbPerUnit}</title>
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}" />
        <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="${isCurrent ? 'bold' : 'normal'}" fill="${isCurrent ? '#a63429' : '#5c5346'}">¥${e.rmbPerUnit}</text>
        <text x="${(x + barW / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="10" font-weight="${isCurrent ? 'bold' : 'normal'}" fill="${isCurrent ? '#231f20' : '#6e6252'}">${e.barLabel}</text>
      </g>
    `;
  }).join('');

  container.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto block" role="img" aria-label="跨时代基础货币购买力对比图">
      ${gridLines}
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#d5c6ac" stroke-width="1.2" />
      ${barsSvg}
    </svg>
    <div class="text-[11px] text-[#7c6f5e] text-center">点击任意柱子可直接切换至该时代 · 1948通胀期按 100 万金圆券 ≈ ¥1 计</div>
  `;
}
