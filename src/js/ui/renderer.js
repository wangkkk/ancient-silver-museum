import { ERAS } from '../data/eras.js';
import { state, getEra, getRole, fmtRmb } from '../core/state.js';
import { playSound } from '../core/audio.js';
import { renderSvgDonutChart, renderSvgErasBarChart } from './charts.js';

export function renderAll() {
  renderHero();
  renderQuickConvert();
  renderRoles();
  renderFamilyBar();
  renderCategoryFilters();
  renderMarketItems();
  renderCart();
  renderModeVisibility();
  if (state.mode === 'sim') {
    renderSimulation();
  }
  if (window.lucide) window.lucide.createIcons();
}

export function renderHero() {
  const era = getEra();
  const img = document.getElementById('hero-img');
  if (img.getAttribute('src') !== era.image) img.src = era.image;
  img.className = 'w-full h-full object-cover ' + (state.cinemaPlaying ? 'cinema-active' : 'cinema-paused');

  document.getElementById('era-pill').textContent = `${era.shortName}（${era.period}）`;
  document.getElementById('hero-rate').textContent = `1 ${era.unitLabel} ≈ ${fmtRmb(era.rmbPerUnit)}`;
  document.getElementById('hero-unit-note').textContent = era.unitNote;
  document.getElementById('hero-title').textContent = era.title;
  document.getElementById('hero-subtitle').textContent = era.subtitle;
  document.getElementById('cinema-label').textContent = state.cinemaPlaying ? '动态画卷中' : '静态鉴赏';
  document.getElementById('cinema-icon').setAttribute('data-lucide', state.cinemaPlaying ? 'pause' : 'play');

  const stageBox = img.parentElement;
  const tourProgWrap = document.getElementById('tour-progress-wrap');
  const tourBadge = document.getElementById('tour-status-badge');
  if (stageBox && tourProgWrap && tourBadge) {
    stageBox.classList.toggle('tour-letterbox', state.tourActive);
    tourProgWrap.classList.toggle('hidden', !state.tourActive);
    tourBadge.classList.toggle('hidden', !state.tourActive);
    tourBadge.classList.toggle('inline-flex', state.tourActive);
    const idx = ERAS.findIndex(e => e.id === state.eraId);
    document.getElementById('tour-chapter-text').textContent = `短片巡游 ${idx + 1}/${ERAS.length} 幕`;
    document.getElementById('tour-progress-bar').style.width = `${((idx + 1) / ERAS.length) * 100}%`;
  }

  const tabsEl = document.getElementById('era-tabs');
  tabsEl.innerHTML = ERAS.map(e => {
    const active = e.id === state.eraId;
    return `
      <button type="button" data-era-id="${e.id}" class="px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium transition backdrop-blur-md border cursor-pointer ${
        active
          ? 'bg-[#a63429] text-[#fbf8f1] border-amber-300/80 shadow-md'
          : 'bg-black/45 text-stone-200 border-white/20 hover:bg-black/70'
      }">
        ${e.shortName}
      </button>
    `;
  }).join('');
}

export function renderQuickConvert() {
  const val = Math.max(1, Number(state.quickRmb) || 1000);
  const grid = document.getElementById('quick-convert-grid');
  grid.innerHTML = ERAS.map(e => {
    const amount = val / e.rmbPerUnit;
    const displayVal = amount >= 100 ? Math.round(amount).toLocaleString('zh-CN') : amount >= 10 ? amount.toFixed(1) : amount.toFixed(2);
    const active = e.id === state.eraId;
    return `
      <button type="button" data-era-id="${e.id}" class="text-left rounded-xl p-2 border transition cursor-pointer ${
        active ? 'bg-[#a63429]/12 border-[#a63429]' : 'bg-[#f4ede0] border-[#e0d4be] hover:border-[#b8863b]'
      }">
        <div class="text-[11px] text-[#6e6252] truncate">${e.shortName}</div>
        <div class="font-serif-cn font-bold text-xs sm:text-sm text-[#231f20] mt-0.5 truncate">
          ${displayVal} <span class="text-[10px] font-normal text-[#5c5346]">${e.unitLabel}</span>
        </div>
      </button>
    `;
  }).join('');
}

export function renderRoles() {
  const era = getEra();
  const role = getRole();
  const grid = document.getElementById('roles-grid');
  grid.innerHTML = era.roles.map(r => {
    const selected = r.id === role.id;
    const monthly = r.incomeYearRmb / 12;
    return `
      <div data-role-id="${r.id}" class="relative rounded-xl p-3.5 border-2 transition cursor-pointer flex flex-col justify-between gap-2 ${
        selected
          ? 'border-[#a63429] bg-[#fffaf0] shadow-md'
          : 'border-[#e2d6c0] bg-[#fdfbf7] hover:border-[#c3ab84]'
      }">
        <div>
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-[#efe6d5] text-[#6e5532] font-medium mb-1">${r.tag}</span>
              <h4 class="font-serif-cn font-bold text-sm sm:text-base text-[#231f20]">${r.name}</h4>
            </div>
            <button type="button" data-hover-type="role" data-hover-id="${r.id}" class="hover-basis-trigger w-6 h-6 rounded-full bg-[#a63429]/12 hover:bg-[#a63429] text-[#a63429] hover:text-white flex items-center justify-center text-xs font-bold shrink-0 transition cursor-help">?</button>
          </div>
          <p class="text-xs text-[#6e6252] mt-1 leading-relaxed">${r.desc}</p>
        </div>
        <div class="pt-2 border-t border-[#eee4d2] space-y-0.5">
          <div class="flex items-baseline justify-between">
            <span class="text-[11px] text-[#7c6f5e]">月入约</span>
            <span class="font-serif-cn font-bold text-sm text-[#3d6b5e]">${fmtRmb(monthly)}<span class="text-[10px] font-normal">/月</span></span>
          </div>
          <div class="flex items-baseline justify-between">
            <span class="text-[10px] text-[#8d7f6c] truncate max-w-[58%]">${r.ancientIncome}</span>
            <span class="text-[11px] font-medium text-[#5c5346]">年 ${fmtRmb(r.incomeYearRmb)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

export function renderFamilyBar() {
  const era = getEra();
  const fam = era.family;
  const btnSingle = document.getElementById('btn-single');
  const btnMarried = document.getElementById('btn-married');
  btnSingle.className = 'px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ' + (!state.married ? 'bg-[#231f20] text-[#fbf8f1] shadow-xs' : 'text-[#5c5346]');
  btnMarried.className = 'px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ' + (state.married ? 'bg-[#a63429] text-[#fbf8f1] shadow-xs' : 'text-[#5c5346]');

  const dowryWrap = document.getElementById('dowry-toggle-wrap');
  dowryWrap.classList.toggle('hidden', !state.married);
  document.getElementById('chk-dowry').checked = state.includeDowry;
  document.getElementById('dowry-cost-tag').textContent = `+${fmtRmb(fam.dowryRmb)}`;
  document.getElementById('child-count-label').textContent = `${state.children} 个`;

  const monthlyExtra = (state.married ? fam.wifeMonthlyRmb : 0) + state.children * fam.childMonthlyRmb;
  const parts = [];
  if (state.married) parts.push(`养妻 +${fmtRmb(fam.wifeMonthlyRmb)}/月`);
  if (state.married && state.includeDowry) parts.push(`彩礼喜酒 +${fmtRmb(fam.dowryRmb)}`);
  if (state.children > 0) parts.push(`${state.children} 娃 +${fmtRmb(state.children * fam.childMonthlyRmb)}/月`);

  const summaryEl = document.getElementById('family-extra-summary');
  if (parts.length === 0) {
    summaryEl.innerHTML = `当前：<strong>单身一人</strong>，暂无额外养家开销`;
  } else {
    summaryEl.innerHTML = `家庭增量：<strong class="text-[#a63429]">${parts.join(' · ')}</strong>（月均多花 ${fmtRmb(monthlyExtra)}）`;
  }
}

export function renderCategoryFilters() {
  const era = getEra();
  document.getElementById('market-title').textContent = `${era.shortName} · 真实物价市集`;
  const cats = ['全部', ...Array.from(new Set(era.items.map(i => i.category)))];
  const wrap = document.getElementById('category-filters');
  wrap.innerHTML = cats.map(c => {
    const active = c === state.category;
    return `
      <button type="button" data-cat="${c}" class="px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
        active ? 'bg-[#231f20] text-[#fbf8f1]' : 'bg-[#ede5d5] text-[#5c5346] hover:bg-[#e1d4bc]'
      }">${c}</button>
    `;
  }).join('');
}

export function renderMarketItems() {
  const era = getEra();
  const items = state.category === '全部' ? era.items : era.items.filter(i => i.category === state.category);
  const grid = document.getElementById('items-grid');
  grid.innerHTML = items.map(item => {
    const qty = state.cart[item.id] || 0;
    return `
      <div class="scroll-card rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-[#b8863b] transition">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-start gap-3">
            <div class="w-11 h-11 rounded-xl bg-[#f1e8d6] border border-[#dfd2ba] flex items-center justify-center text-2xl shrink-0">
              ${item.icon}
            </div>
            <div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <h4 class="font-serif-cn font-bold text-base text-[#231f20]">${item.name}</h4>
                <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#efe6d5] text-[#6e6252]">${item.category}</span>
              </div>
              <div class="text-xs text-[#6e6252] mt-0.5">${item.spec}</div>
            </div>
          </div>
          <button type="button" data-hover-type="item" data-hover-id="${item.id}" class="hover-basis-trigger w-7 h-7 rounded-full bg-[#a63429]/12 hover:bg-[#a63429] text-[#a63429] hover:text-white flex items-center justify-center text-sm font-bold shrink-0 transition cursor-help">?</button>
        </div>

        <div class="flex items-end justify-between pt-2 border-t border-[#eee4d2]">
          <div>
            <div class="font-serif-cn text-xl font-bold text-[#a63429]">${fmtRmb(item.priceRmb)}</div>
            <div class="text-[11px] text-[#7c6f5e]">原价：${item.ancientPrice}</div>
          </div>

          <div class="flex items-center gap-1.5">
            ${qty > 0 ? `
              <button type="button" data-dec="${item.id}" class="w-7 h-7 rounded-lg bg-[#ede5d5] hover:bg-[#dfcfb5] text-[#231f20] font-bold flex items-center justify-center transition cursor-pointer">−</button>
              <span class="w-7 text-center text-sm font-bold text-[#231f20]">${qty}</span>
            ` : ''}
            <button type="button" data-inc="${item.id}" class="px-3 h-7 rounded-lg bg-[#231f20] hover:bg-[#a63429] text-[#fbf8f1] text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer">
              <span>${qty > 0 ? '+' : '购买'}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

export function renderCart() {
  const era = getEra();
  const role = getRole();
  const isMonth = state.cartPeriod === 'month';
  const budget = isMonth ? role.incomeYearRmb / 12 : role.incomeYearRmb;

  const btnM = document.getElementById('cart-period-month');
  const btnY = document.getElementById('cart-period-year');
  btnM.className = 'px-2 py-0.5 rounded font-medium cursor-pointer transition ' + (isMonth ? 'bg-[#fbf8f1] text-[#231f20] shadow-xs' : 'text-[#6e6252]');
  btnY.className = 'px-2 py-0.5 rounded font-medium cursor-pointer transition ' + (!isMonth ? 'bg-[#fbf8f1] text-[#231f20] shadow-xs' : 'text-[#6e6252]');

  const entries = Object.entries(state.cart)
    .filter(([, q]) => q > 0)
    .map(([id, qty]) => {
      const item = era.items.find(i => i.id === id);
      return item ? { item, qty } : null;
    })
    .filter(Boolean);

  const spent = entries.reduce((sum, e) => sum + e.item.priceRmb * e.qty, 0);
  const remaining = budget - spent;
  const ratio = budget > 0 ? (spent / budget) * 100 : 0;
  const ancientSpent = (spent / era.rmbPerUnit).toFixed(2);

  document.getElementById('cart-role-name').textContent = role.name;
  document.getElementById('cart-role-income').textContent = `${isMonth ? '月入' : '年入'} ${fmtRmb(budget)}`;
  document.getElementById('cart-spent-rmb').textContent = fmtRmb(spent);
  document.getElementById('cart-ancient-spent').textContent = `折合 ${ancientSpent} ${era.unitLabel}`;

  const bar = document.getElementById('cart-progress-bar');
  bar.style.width = `${Math.min(100, ratio)}%`;
  bar.className = 'h-full transition-all duration-300 ' + (remaining < 0 ? 'bg-[#a63429]' : ratio > 80 ? 'bg-amber-600' : 'bg-[#3d6b5e]');

  const remLabel = document.getElementById('cart-remaining-label');
  if (remaining >= 0) {
    remLabel.textContent = `结余 ${fmtRmb(remaining)}`;
    remLabel.className = 'font-medium text-[#3d6b5e]';
  } else {
    remLabel.textContent = `透支 ${fmtRmb(Math.abs(remaining))}`;
    remLabel.className = 'font-bold text-[#a63429]';
  }

  const commentBox = document.getElementById('cart-comment-box');
  if (entries.length === 0) {
    commentBox.className = 'rounded-xl p-3 text-xs leading-relaxed bg-amber-50/80 border border-amber-200/80 text-[#5c4828]';
    commentBox.textContent = `账房先生：您正扮演【${role.name}】，本${isMonth ? '月' : '年'}预算 ${fmtRmb(budget)}。可从左侧挑选三餐、衣袜、抓药、日用杂项，或点上方一键模拟！`;
  } else if (remaining < 0) {
    commentBox.className = 'rounded-xl p-3 text-xs leading-relaxed bg-red-50 border border-red-200 text-[#8a1f17]';
    commentBox.textContent = `⚠️ 透支预警！已超支 ${fmtRmb(Math.abs(remaining))}，账房先生擦汗提醒：再买下去怕是要典当衣被、找钱庄借印子钱了！`;
  } else if (ratio > 80) {
    commentBox.className = 'rounded-xl p-3 text-xs leading-relaxed bg-amber-50 border border-amber-300 text-[#754d11]';
    commentBox.textContent = `账房先生：已消耗预算 ${ratio.toFixed(0)}%，精打细算方能留出看病应急钱。`;
  } else {
    commentBox.className = 'rounded-xl p-3 text-xs leading-relaxed bg-emerald-50/80 border border-emerald-200 text-[#265445]';
    commentBox.textContent = `账房先生：游刃有余！仅花去 ${ratio.toFixed(1)}%，还剩 ${fmtRmb(remaining)} 可作储蓄。`;
  }

  const listEl = document.getElementById('cart-items-list');
  if (entries.length === 0) {
    listEl.innerHTML = `<div class="text-center py-6 text-xs text-[#918370]">账本空空如也，去市集挑几件日常开销吧</div>`;
  } else {
    listEl.innerHTML = entries.map(({ item, qty }) => `
      <div class="flex items-center justify-between gap-2 bg-[#fdfbf7] border border-[#e8decb] rounded-lg px-3 py-2 text-xs">
        <div class="min-w-0">
          <div class="font-medium text-[#231f20] truncate">${item.icon} ${item.name} × ${qty}</div>
          <div class="text-[11px] text-[#7c6f5e]">${fmtRmb(item.priceRmb)} / 份</div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="font-bold text-[#a63429]">${fmtRmb(item.priceRmb * qty)}</span>
          <button type="button" data-dec="${item.id}" class="w-5 h-5 rounded bg-[#ede5d5] hover:bg-[#decbb0] text-[#231f20] flex items-center justify-center cursor-pointer">−</button>
        </div>
      </div>
    `).join('');
  }
}

export function renderModeVisibility() {
  const isMarket = state.mode === 'market';
  document.getElementById('view-market').classList.toggle('hidden', !isMarket);
  document.getElementById('view-sim').classList.toggle('hidden', isMarket);

  const tabM = document.getElementById('tab-market');
  const tabS = document.getElementById('tab-sim');
  tabM.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ' +
    (isMarket ? 'bg-[#fbf8f1] text-[#231f20] shadow-sm' : 'text-[#6e6252] hover:text-[#231f20]');
  tabS.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ' +
    (!isMarket ? 'bg-[#fbf8f1] text-[#231f20] shadow-sm' : 'text-[#6e6252] hover:text-[#231f20]');
}

export function renderSimulation() {
  const era = getEra();
  const role = getRole();
  const isMonth = state.simPeriod === 'month';
  const mult = isMonth ? 1 : 12;

  const btnM = document.getElementById('sim-toggle-month');
  const btnY = document.getElementById('sim-toggle-year');
  btnM.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ' +
    (isMonth ? 'bg-[#3d6b5e] text-[#fbf8f1] shadow-sm' : 'text-[#6e6252] hover:text-[#231f20]');
  btnY.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ' +
    (!isMonth ? 'bg-[#a63429] text-[#fbf8f1] shadow-sm' : 'text-[#6e6252] hover:text-[#231f20]');

  const periodIncome = isMonth ? role.incomeYearRmb / 12 : role.incomeYearRmb;

  // 基础个人开销条目
  const rows = role.monthPlan.map(entry => {
    const item = era.items.find(i => i.id === entry.itemId);
    if (!item) return null;
    const qty = Number((entry.qty * mult).toFixed(1));
    const reason = isMonth ? entry.reason : entry.reason.replace('（30天）', '（全年360天）').replace('月均', '全年');
    return {
      icon: item.icon,
      category: item.category,
      title: `${item.name} × ${qty}`,
      reason: `${reason}（单价 ${fmtRmb(item.priceRmb)} / ${item.ancientPrice}）`,
      subtotal: item.priceRmb * qty,
      hoverType: 'item',
      hoverId: item.id
    };
  }).filter(Boolean);

  // 加上自定义娶妻开销
  if (state.married) {
    const wifeCost = era.family.wifeMonthlyRmb * mult;
    rows.push({
      icon: '💍',
      category: '养家',
      title: `配偶日常养家开销（${isMonth ? '1个月' : '12个月'}）`,
      reason: `含妻子一日三餐、衣裙鞋袜、脂粉日用与看病抓药（${fmtRmb(era.family.wifeMonthlyRmb)}/月）`,
      subtotal: wifeCost,
      hoverType: 'family_wife',
      hoverId: ''
    });
    if (state.includeDowry) {
      rows.push({
        icon: '🏮',
        category: '养家',
        title: '婚嫁聘礼与喜宴（一次性）',
        reason: `按本时代寻常婚俗置办彩礼与喜酒（${era.family.dowryAncient}）`,
        subtotal: era.family.dowryRmb,
        hoverType: 'family_wife',
        hoverId: ''
      });
    }
  }

  // 加上自定义养育孩子开销
  if (state.children > 0) {
    const childCost = era.family.childMonthlyRmb * state.children * mult;
    rows.push({
      icon: '👶',
      category: '养家',
      title: `养育 ${state.children} 个孩子（${isMonth ? '1个月' : '12个月'}）`,
      reason: `含饮食口粮、长身体换新衣鞋袜、看病抓药及私塾/小学学费（${fmtRmb(era.family.childMonthlyRmb)}/娃/月）`,
      subtotal: childCost,
      hoverType: 'family_child',
      hoverId: ''
    });
  }

  const totalExpense = rows.reduce((s, r) => s + r.subtotal, 0);
  const net = periodIncome - totalExpense;
  const foodSpend = rows.filter(r => r.category === '三餐').reduce((s, r) => s + r.subtotal, 0);
  const clothSpend = rows.filter(r => r.category === '衣袜').reduce((s, r) => s + r.subtotal, 0);
  const medSpend = rows.filter(r => r.category === '医药').reduce((s, r) => s + r.subtotal, 0);

  const famTag = state.married
    ? (state.children > 0 ? `（已婚+${state.children}娃）` : '（已婚娶妻）')
    : (state.children > 0 ? `（单亲+${state.children}娃）` : '（单身）');

  document.getElementById('sim-period-badge').textContent = isMonth ? '单月模拟（30天）' : '全年模拟（12个月）';
  document.getElementById('sim-headline').textContent = `${era.shortName} · 【${role.name}】${famTag}${isMonth ? '单月' : '全年'}生活账本`;
  document.getElementById('sim-list-title').textContent = `${isMonth ? '单月' : '全年'}生活开销明细`;

  let verdict = '';
  if (net < 0) {
    verdict = `残酷现实：算上一日三餐、衣裳鞋袜、看病抓药、柴米日用${state.married || state.children > 0 ? '以及娶妻养娃的家庭开销' : ''}后，这${isMonth ? '一个月' : '一整年'}透支了 ${fmtRmb(Math.abs(net))}！难怪历史上普通家庭必须全家齐上阵劳作。`;
  } else if (net / periodIncome > 0.5) {
    verdict = `稳居时代上游：吃穿用度、看病抓药${state.married || state.children > 0 ? '与养家糊口' : ''}全安排妥当后仍结余 ${fmtRmb(net)}（结余率 ${((net / periodIncome) * 100).toFixed(0)}%），堪称本时代赢家。`;
  } else {
    verdict = `勉强平稳度日：三餐花去 ${fmtRmb(foodSpend)}、衣袜 ${fmtRmb(clothSpend)}、医药 ${fmtRmb(medSpend)}，最终攒下 ${fmtRmb(net)}。只要不遇灾荒大病，尚可维持体面。`;
  }
  document.getElementById('sim-verdict').textContent = verdict;

  document.getElementById('sim-kpi-income-title').textContent = isMonth ? '单月总收入（RMB）' : '全年总收入（RMB）';
  document.getElementById('sim-kpi-income').textContent = fmtRmb(periodIncome);
  document.getElementById('sim-kpi-income-ancient').textContent = role.ancientIncome;

  document.getElementById('sim-kpi-expense-title').textContent = isMonth ? '单月总花销（衣食医住养家）' : '全年总花销（衣食医住养家）';
  document.getElementById('sim-kpi-expense').textContent = fmtRmb(totalExpense);
  document.getElementById('sim-kpi-expense-ancient').textContent = `折合 ${(totalExpense / era.rmbPerUnit).toFixed(1)} ${era.unitLabel}`;

  document.getElementById('sim-kpi-net-title').textContent = isMonth ? '月底结余 / 赤字' : '年底结余 / 赤字';
  const netEl = document.getElementById('sim-kpi-net');
  netEl.textContent = (net >= 0 ? '+' : '-') + fmtRmb(Math.abs(net));
  netEl.className = 'font-serif-cn text-xl sm:text-2xl font-bold mt-1 ' + (net >= 0 ? 'text-[#3d6b5e]' : 'text-[#a63429]');
  document.getElementById('sim-kpi-engel').textContent = `三餐 ${fmtRmb(foodSpend)} · 衣袜 ${fmtRmb(clothSpend)} · 医药 ${fmtRmb(medSpend)}`;

  const annualNet = isMonth ? net * 12 : net;
  const houseEl = document.getElementById('sim-kpi-house');
  const houseNote = document.getElementById('sim-kpi-house-note');
  if (annualNet <= 0) {
    houseEl.textContent = '遥遥无期';
    houseNote.textContent = `本时代住宅约 ${fmtRmb(era.housePriceRmb)}（当前赤字）`;
  } else {
    const years = era.housePriceRmb / annualNet;
    houseEl.textContent = years < 1 ? '不到 1 年' : `${years.toFixed(1)} 年`;
    houseNote.textContent = `本时代住宅约 ${fmtRmb(era.housePriceRmb)}`;
  }

  const listEl = document.getElementById('sim-breakdown-list');
  listEl.innerHTML = rows.map(r => `
    <div class="p-3.5 flex items-center justify-between gap-3 hover:bg-[#f7f1e4] transition">
      <div class="flex items-start gap-3 min-w-0">
        <span class="text-xl shrink-0">${r.icon}</span>
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#efe6d5] text-[#6e5532] font-medium">${r.category}</span>
            <span class="font-medium text-sm text-[#231f20]">${r.title}</span>
            <button type="button" data-hover-type="${r.hoverType}" data-hover-id="${r.hoverId}" class="hover-basis-trigger w-5 h-5 rounded-full bg-[#a63429]/12 hover:bg-[#a63429] text-[#a63429] hover:text-white inline-flex items-center justify-center text-[11px] font-bold transition cursor-help">?</button>
          </div>
          <div class="text-xs text-[#6e6252] mt-0.5">${r.reason}</div>
        </div>
      </div>
      <div class="text-right shrink-0">
        <div class="font-serif-cn font-bold text-sm sm:text-base text-[#a63429]">${fmtRmb(r.subtotal)}</div>
        <div class="text-[11px] text-[#7c6f5e]">占比 ${totalExpense > 0 ? ((r.subtotal / totalExpense) * 100).toFixed(1) : 0}%</div>
      </div>
    </div>
  `).join('');

  // 分类汇总并绘制两个零依赖 SVG 图表
  const catTotals = {};
  rows.forEach(r => {
    catTotals[r.category] = (catTotals[r.category] || 0) + r.subtotal;
  });
  renderSvgDonutChart(catTotals, totalExpense);
  renderSvgErasBarChart();
}

export function openReceiptModal() {
  const era = getEra();
  const role = getRole();
  const isMonth = state.cartPeriod === 'month';
  const budget = isMonth ? role.incomeYearRmb / 12 : role.incomeYearRmb;

  const entries = Object.entries(state.cart)
    .filter(([, q]) => q > 0)
    .map(([id, qty]) => {
      const item = era.items.find(i => i.id === id);
      return item ? { item, qty } : null;
    })
    .filter(Boolean);

  const spent = entries.reduce((s, e) => s + e.item.priceRmb * e.qty, 0);
  const remaining = budget - spent;
  let badge = '持家有道', summary = '';
  if (entries.length === 0) {
    badge = '一毛不拔';
    summary = `您在${era.shortName}转了一圈分文未花，保住了全部 ${fmtRmb(budget)} 预算。`;
  } else if (remaining < 0) {
    badge = '负债累累';
    summary = `您扮演【${role.name}】在${era.shortName}豪掷 ${fmtRmb(spent)}，超支 ${fmtRmb(Math.abs(remaining))}，已光荣登上当地钱庄黑名单！`;
  } else if (spent / budget > 0.75) {
    badge = '精打细算';
    summary = `算清柴米衣袜与日常花销后，本${isMonth ? '月' : '年'}结余 ${fmtRmb(remaining)}，日子过得紧实踏实。`;
  } else {
    badge = '游刃有余';
    summary = `在享受${era.shortName}风物之余，还能稳稳存下 ${fmtRmb(remaining)}，堪称跨时代财务赢家。`;
  }

  document.getElementById('receipt-body').innerHTML = `
    <div class="text-center py-2"><span class="seal-badge px-3 py-1 rounded-lg text-base font-bold">${badge}</span></div>
    <p class="text-[#3d352d] leading-relaxed text-center">${summary}</p>
    <div class="rounded-xl bg-[#f3ecde] border border-[#e2d6c0] p-3.5 space-y-1.5 text-xs">
      <div class="flex justify-between"><span>时代与身份</span><strong>${era.shortName} · ${role.name}</strong></div>
      <div class="flex justify-between"><span>${isMonth ? '单月' : '全年'}收入</span><strong class="text-[#3d6b5e]">${fmtRmb(budget)}</strong></div>
      <div class="flex justify-between"><span>本次采购总计</span><strong class="text-[#a63429]">${fmtRmb(spent)}</strong></div>
      <div class="flex justify-between"><span>最终结余</span><strong>${remaining >= 0 ? fmtRmb(remaining) : '-' + fmtRmb(Math.abs(remaining))}</strong></div>
    </div>
  `;
  const modal = document.getElementById('receipt-modal');
  modal.classList.remove('hidden'); modal.classList.add('flex');
  playSound('guzheng');
}

export function closeReceiptModal() {
  const modal = document.getElementById('receipt-modal');
  modal.classList.add('hidden'); modal.classList.remove('flex');
}
