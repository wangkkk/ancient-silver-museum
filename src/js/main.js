import { ERAS } from './data/eras.js';
import { state, getEra, getRole } from './core/state.js';
import { playSound, startTourBgm, stopTourBgm } from './core/audio.js';
import { particleSystem } from './core/particles.js';
import { initPopoverEvents, showHoverPopover, hidePopoverImmediate } from './ui/popover.js';
import {
  renderAll,
  renderHero,
  renderQuickConvert,
  renderFamilyBar,
  renderCategoryFilters,
  renderMarketItems,
  renderCart,
  renderSimulation,
  openReceiptModal,
  closeReceiptModal
} from './ui/renderer.js';

function switchEra(eraId, stopTour = true) {
  if (stopTour && state.tourActive) {
    clearInterval(state.tourTimer);
    state.tourTimer = null;
    state.tourActive = false;
    stopTourBgm();
    document.getElementById('tour-label').textContent = '巡游短片';
  }
  state.eraId = eraId;
  state.roleId = getEra().roles[0].id;
  state.category = '全部';
  state.cart = {};
  hidePopoverImmediate();
  playSound('era');
  renderAll();
}

function advanceTourScene() {
  const idx = ERAS.findIndex(e => e.id === state.eraId);
  const next = ERAS[(idx + 1) % ERAS.length];
  const img = document.getElementById('hero-img');
  if (img) {
    img.classList.remove('scene-fade');
    void img.offsetWidth;
    img.classList.add('scene-fade');
  }
  switchEra(next.id, false);
}

function toggleTour() {
  if (state.tourActive) {
    clearInterval(state.tourTimer);
    state.tourTimer = null;
    state.tourActive = false;
    stopTourBgm();
    document.getElementById('tour-label').textContent = '巡游短片';
  } else {
    state.tourActive = true;
    state.cinemaPlaying = true;
    document.getElementById('tour-label').textContent = '停止巡游';
    playSound('guzheng');
    startTourBgm();
    // 立即切换到下一幕并滚动到舞台，让用户点击瞬间就能看到短片播放效果
    document.getElementById('hero-img').scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      if (state.tourActive) advanceTourScene();
    }, 450);
    state.tourTimer = setInterval(advanceTourScene, 4800);
  }
  renderHero();
  if (window.lucide) window.lucide.createIcons();
}

function bindEvents() {
  document.addEventListener('click', (e) => {
    const hoverBtn = e.target.closest('.hover-basis-trigger');
    if (hoverBtn) { e.stopPropagation(); showHoverPopover(hoverBtn); return; }

    const eraBtn = e.target.closest('[data-era-id]');
    if (eraBtn) { switchEra(eraBtn.dataset.eraId, true); return; }

    const roleCard = e.target.closest('[data-role-id]');
    if (roleCard) { state.roleId = roleCard.dataset.roleId; playSound('abacus'); renderAll(); return; }

    const catBtn = e.target.closest('[data-cat]');
    if (catBtn) { state.category = catBtn.dataset.cat; renderCategoryFilters(); renderMarketItems(); return; }

    const incBtn = e.target.closest('[data-inc]');
    if (incBtn) {
      const id = incBtn.dataset.inc;
      state.cart[id] = (state.cart[id] || 0) + 1;
      playSound('abacus'); renderMarketItems(); renderCart(); return;
    }

    const decBtn = e.target.closest('[data-dec]');
    if (decBtn) {
      const id = decBtn.dataset.dec;
      if ((state.cart[id] || 0) > 1) state.cart[id] -= 1; else delete state.cart[id];
      playSound('abacus'); renderMarketItems(); renderCart(); return;
    }

    const presetBtn = e.target.closest('[data-quick-val]');
    if (presetBtn) {
      state.quickRmb = Number(presetBtn.dataset.quickVal);
      document.getElementById('quick-rmb-input').value = state.quickRmb;
      playSound('abacus'); renderQuickConvert(); return;
    }
  });

  document.getElementById('btn-single').addEventListener('click', () => {
    state.married = false;
    state.includeDowry = false;
    playSound('abacus');
    renderFamilyBar();
    if (state.mode === 'sim') renderSimulation();
  });

  document.getElementById('btn-married').addEventListener('click', () => {
    state.married = true;
    playSound('abacus');
    renderFamilyBar();
    if (state.mode === 'sim') renderSimulation();
  });

  document.getElementById('chk-dowry').addEventListener('change', (e) => {
    state.includeDowry = e.target.checked;
    playSound('abacus');
    renderFamilyBar();
    if (state.mode === 'sim') renderSimulation();
  });

  document.getElementById('btn-child-dec').addEventListener('click', () => {
    if (state.children > 0) {
      state.children -= 1;
      playSound('abacus');
      renderFamilyBar();
      if (state.mode === 'sim') renderSimulation();
    }
  });

  document.getElementById('btn-child-inc').addEventListener('click', () => {
    if (state.children < 4) {
      state.children += 1;
      playSound('abacus');
      renderFamilyBar();
      if (state.mode === 'sim') renderSimulation();
    }
  });

  document.getElementById('quick-rmb-input').addEventListener('input', (e) => {
    state.quickRmb = Number(e.target.value) || 0;
    renderQuickConvert();
  });

  document.getElementById('btn-cinema-toggle').addEventListener('click', () => {
    state.cinemaPlaying = !state.cinemaPlaying;
    renderHero();
    if (window.lucide) window.lucide.createIcons();
  });

  document.getElementById('btn-tour').addEventListener('click', toggleTour);

  document.getElementById('btn-sound').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    if (!state.soundEnabled) stopTourBgm(); else if (state.tourActive) startTourBgm();
    document.getElementById('sound-label').textContent = state.soundEnabled ? '音效开' : '已静音';
    document.getElementById('sound-icon').setAttribute('data-lucide', state.soundEnabled ? 'volume-2' : 'volume-x');
    if (window.lucide) window.lucide.createIcons();
  });

  document.getElementById('btn-sim-month').addEventListener('click', () => {
    state.mode = 'sim'; state.simPeriod = 'month';
    playSound('guzheng'); renderAll();
    document.getElementById('view-sim').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('btn-one-click-sim').addEventListener('click', () => {
    state.mode = 'sim'; state.simPeriod = 'year';
    playSound('guzheng'); renderAll();
    document.getElementById('view-sim').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('sim-toggle-month').addEventListener('click', () => {
    state.simPeriod = 'month'; playSound('abacus'); renderSimulation();
  });

  document.getElementById('sim-toggle-year').addEventListener('click', () => {
    state.simPeriod = 'year'; playSound('abacus'); renderSimulation();
  });

  document.getElementById('cart-period-month').addEventListener('click', () => {
    state.cartPeriod = 'month'; playSound('abacus'); renderCart();
  });

  document.getElementById('cart-period-year').addEventListener('click', () => {
    state.cartPeriod = 'year'; playSound('abacus'); renderCart();
  });

  document.getElementById('tab-market').addEventListener('click', () => { state.mode = 'market'; renderAll(); });
  document.getElementById('tab-sim').addEventListener('click', () => { state.mode = 'sim'; playSound('guzheng'); renderAll(); });
  document.getElementById('btn-back-market').addEventListener('click', () => { state.mode = 'market'; renderAll(); });

  document.getElementById('btn-clear-cart').addEventListener('click', () => {
    state.cart = {}; playSound('abacus'); renderMarketItems(); renderCart();
  });

  document.getElementById('btn-cart-sim').addEventListener('click', () => {
    const role = getRole();
    const mult = state.cartPeriod === 'month' ? 1 : 12;
    state.cart = {};
    role.monthPlan.forEach(b => {
      state.cart[b.itemId] = Math.max(1, Math.round(b.qty * mult));
    });
    playSound('guzheng'); renderMarketItems(); renderCart();
  });

  document.getElementById('btn-export-receipt').addEventListener('click', openReceiptModal);
  document.getElementById('btn-close-receipt').addEventListener('click', closeReceiptModal);
  document.getElementById('btn-receipt-close2').addEventListener('click', closeReceiptModal);
  document.getElementById('receipt-modal').addEventListener('click', (e) => {
    if (e.target.id === 'receipt-modal') closeReceiptModal();
  });
}

window.addEventListener('load', () => {
  initPopoverEvents();
  bindEvents();
  particleSystem.init();
  renderAll();
});
