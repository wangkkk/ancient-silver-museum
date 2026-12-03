import { state, getEra, fmtRmb } from '../core/state.js';

function resolveBasisPayload(triggerEl) {
  const type = triggerEl.dataset.hoverType;
  const id = triggerEl.dataset.hoverId;
  const era = getEra();

  if (type === 'era') {
    return {
      title: `${era.shortName} · 货币基准依据`,
      subtitle: era.period,
      rmb: fmtRmb(era.rmbPerUnit),
      ancient: `1 ${era.unitLabel}`,
      source: era.basis.source,
      formula: era.basis.formula,
      note: era.basis.note
    };
  }
  if (type === 'family_wife') {
    return {
      title: `💍 ${era.shortName} · 娶妻养家开销依据`,
      subtitle: '配偶吃穿医用与婚嫁彩礼',
      rmb: `${fmtRmb(era.family.wifeMonthlyRmb)}/月`,
      ancient: era.family.wifeAncient,
      source: era.family.wifeBasis.source,
      formula: era.family.wifeBasis.formula,
      note: era.family.wifeBasis.note
    };
  }
  if (type === 'family_child') {
    return {
      title: `👶 ${era.shortName} · 养育孩子开销依据`,
      subtitle: '单娃饮食、童衣鞋袜、医药与教育',
      rmb: `${fmtRmb(era.family.childMonthlyRmb)}/娃/月`,
      ancient: era.family.childAncient,
      source: era.family.childBasis.source,
      formula: era.family.childBasis.formula,
      note: era.family.childBasis.note
    };
  }
  if (type === 'role') {
    const role = era.roles.find(r => r.id === id);
    if (!role) return null;
    return {
      title: `职位收入：${role.name}`,
      subtitle: `${era.shortName} · 俸禄/薪资考据`,
      rmb: `${fmtRmb(role.incomeYearRmb / 12)}/月`,
      ancient: role.ancientIncome,
      source: role.basis.source,
      formula: role.basis.formula,
      note: role.basis.note
    };
  }
  if (type === 'item') {
    const item = era.items.find(i => i.id === id);
    if (!item) return null;
    return {
      title: `${item.icon} ${item.name}（${item.spec}）`,
      subtitle: `${era.shortName} · 物价换算依据`,
      rmb: fmtRmb(item.priceRmb),
      ancient: item.ancientPrice,
      source: item.source,
      formula: item.formula,
      note: item.note
    };
  }
  return null;
}

export function showHoverPopover(triggerEl) {
  if (state.popHideTimer) { clearTimeout(state.popHideTimer); state.popHideTimer = null; }
  const data = resolveBasisPayload(triggerEl);
  if (!data) return;

  document.getElementById('pop-title').textContent = data.title;
  document.getElementById('pop-subtitle').textContent = data.subtitle;
  document.getElementById('pop-rmb').textContent = data.rmb;
  document.getElementById('pop-ancient').textContent = data.ancient;
  document.getElementById('pop-source').textContent = data.source;
  document.getElementById('pop-formula').textContent = data.formula;
  document.getElementById('pop-note').textContent = data.note;

  const pop = document.getElementById('hover-popover');
  pop.classList.remove('hidden');

  const rect = triggerEl.getBoundingClientRect();
  const popW = pop.offsetWidth || 350;
  const popH = pop.offsetHeight || 260;
  const pad = 12;

  let left = rect.left + rect.width / 2 - popW / 2;
  if (left < pad) left = pad;
  if (left + popW > window.innerWidth - pad) left = window.innerWidth - popW - pad;

  let top = rect.bottom + 10;
  if (top + popH > window.innerHeight - pad) top = rect.top - popH - 10;
  if (top < pad) top = pad;

  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

export function scheduleHidePopover() {
  if (state.popHideTimer) clearTimeout(state.popHideTimer);
  state.popHideTimer = setTimeout(() => {
    document.getElementById('hover-popover').classList.add('hidden');
  }, 180);
}

export function hidePopoverImmediate() {
  document.getElementById('hover-popover').classList.add('hidden');
}

export function initPopoverEvents() {
  const popEl = document.getElementById('hover-popover');
  document.addEventListener('mouseover', (e) => {
    const trigger = e.target.closest('.hover-basis-trigger');
    if (trigger) showHoverPopover(trigger);
  });
  document.addEventListener('mouseout', (e) => {
    const trigger = e.target.closest('.hover-basis-trigger');
    if (trigger) scheduleHidePopover();
  });
  popEl.addEventListener('mouseenter', () => {
    if (state.popHideTimer) { clearTimeout(state.popHideTimer); state.popHideTimer = null; }
  });
  popEl.addEventListener('mouseleave', scheduleHidePopover);
  document.getElementById('btn-close-pop').addEventListener('click', hidePopoverImmediate);
}
