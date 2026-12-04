import { ERAS } from '../data/eras.js';

export const state = {
  eraId: 'tang',
  roleId: 'tang_sima',
  mode: 'market',       // 'market' | 'sim'
  simPeriod: 'month',   // 'month' | 'year'
  cartPeriod: 'month',  // 'month' | 'year'
  married: false,
  includeDowry: false,
  children: 0,
  category: '全部',
  cart: {},
  quickRmb: 1000,
  cinemaPlaying: true,
  tourActive: false,
  tourTimer: null,
  soundEnabled: true,
  audioCtx: null,
  popHideTimer: null
};

export const getEra = () => ERAS.find(e => e.id === state.eraId) || ERAS[0];

export const getRole = () => {
  const era = getEra();
  return era.roles.find(r => r.id === state.roleId) || era.roles[0];
};

export const fmtRmb = (n) => {
  if (Math.abs(n) >= 100) return '¥' + Math.round(n).toLocaleString('zh-CN');
  return '¥' + Number(n.toFixed(1)).toLocaleString('zh-CN');
};
