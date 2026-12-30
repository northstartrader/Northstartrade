/* NorthStarTrade v3 terminal app (client-side demo) */
'use strict';
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const SESSION_KEY = 'nst_session', TRADES_KEY = 'nst_trades', FUND_KEY = 'nst_fund', LOG_KEY = 'nst_logins';

function getSession() { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; } }
function getFund() { const f = JSON.parse(localStorage.getItem(FUND_KEY) || 'null'); return f || { balance: 10000, equity: 10000, currency: 'USD' }; }
function saveFund(f) { localStorage.setItem(FUND_KEY, JSON.stringify(f)); }
function getTrades() { try { return JSON.parse(localStorage.getItem(TRADES_KEY) || '[]'); } catch { return []; } }
function saveTrades(t) { localStorage.setItem(TRADES_KEY, JSON.stringify(t)); }

const SYMBOLS = [
  { s: 'EURUSD', n: 'Euro / US Dollar', p: 1.0842, d: 4, c: 'Forex' },
  { s: 'GBPUSD', n: 'Pound / US Dollar', p: 1.2718, d: 4, c: 'Forex' },
  { s: 'USDJPY', n: 'US Dollar / Yen', p: 152.36, d: 2, c: 'Forex' },
  { s: 'XAUUSD', n: 'Gold / US Dollar', p: 2338.4, d: 1, c: 'Metals' },
  { s: 'BTCUSD', n: 'Bitcoin / US Dollar', p: 61240, d: 0, c: 'Crypto' },
  { s: 'US30', n: 'Dow Jones 30', p: 39218, d: 0, c: 'Indices' },
  { s: 'NAS100', n: 'Nasdaq 100', p: 18234, d: 0, c: 'Indices' },
  { s: 'USOIL', n: 'WTI Crude Oil', p: 78.42, d: 2, c: 'Energy' },
];
function quoteOfDay(sym, dateKey) {
  let h = 0; const str = sym + dateKey;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  const pct = ((h % 200) - 100) / 10000;
  const meta = SYMBOLS.find(x => x.s === sym);
  return { price: meta.p * (1 + pct), chg: pct * 100 };
}
function fmt(n, d) { return n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); }
function guard() {
  const s = getSession();
  if (!s) { location.replace('login.html'); return null; }
  return s;
}

/* deterministic OHLC series */
function series(sym, bars) {
  const key = new Date().toISOString().slice(0, 10);
  let seed = 0; const str = sym + key;
  for (let i = 0; i < str.length; i++) seed = (seed * 31 + str.charCodeAt(i)) >>> 0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const meta = SYMBOLS.find(x => x.s === sym);
  let price = meta.p * (1 + (((seed % 200) - 100) / 10000));
  const out = [];
  for (let i = 0; i < bars; i++) {
    const o = price, drift = (rnd() - 0.48) * meta.p * 0.004;
    const c = o + drift, hi = Math.max(o, c) * (1 + rnd() * 0.0015), lo = Math.min(o, c) * (1 - rnd() * 0.0015);
    out.push({ o, h: hi, l: lo, c }); price = c;
  }
  return out;
}
function sma(data, n) {
  return data.map((_, i) => {
    if (i < n - 1) return null;
    let sum = 0; for (let k = i - n + 1; k <= i; k++) sum += data[k].c;
    return sum / n;
  });
}
function rsi(data, n = 14) {
  return data.map((_, i) => {
    if (i < n) return null;
    let g = 0, l = 0;
    for (let k = i - n + 1; k <= i; k++) { const diff = data[k].c - data[k - 1].c; if (diff > 0) g += diff; else l -= diff; }
    return 100 - 100 / (1 + (l === 0 ? 100 : g / l));
  });
}

/* ---------- shared chrome ---------- */
function buildChrome(active) {
  const s = guard(); if (!s) return;
  const fund = getFund();
  const links = [
    ['dashboard.html', 'Terminal', 'M4 6h16M4 12h16M4 18h10'],
    ['market.html', 'Markets', 'M3 17l6-6 4 4 7-7'],
    ['portfolio.html', 'Portfolio', 'M4 4v16h16'],
    ['deposit.html', 'Deposit', 'M12 5v14M5 12h14'],
    ['withdrawal.html', 'Withdraw', 'M5 12h14'],
    ['activity.html', 'History', 'M12 8v4l3 3'],
    ['settings.html', 'Settings', 'M12 8a4 4 0 100 8 4 4 0 000-8z'],
    ['support.html', 'Support', 'M21 12a9 9 0 11-9-9'],
  ];
  const sb = $('#sidebar'); if (!sb) return;
  sb.innerHTML = `
    <a class="brand" href="dashboard.html"><svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#0284c7"/></linearGradient></defs><path d="M16 2 L28 28 L16 22 L4 28 Z" fill="url(#g)"/></svg><span>NorthStar<b>Trade</b></span></a>
    ${links.map(([href, label, d]) => `<a class="side-link ${href === active ? 'active' : ''}" href="${href}"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${d}"/></svg>${label}</a>`).join('')}
    <div class="side-foot"><a class="side-link" href="#" id="logoutLink">Sign out</a><div class="badge-ver">v3.0 · demo</div></div>`;
  $('#logoutLink').addEventListener('click', (e) => { e.preventDefault(); localStorage.removeItem(SESSION_KEY); location.href = 'login.html'; });
  const tb = $('#topbarUser'); if (tb) {
    tb.innerHTML = `<span class="bal">Balance <strong>$${fmt(fund.balance, 2)}</strong></span><span class="avatar" title="${s.user}">${s.user.slice(0, 1).toUpperCase()}</span>`;
  }
  /* session countdown */
  const cd = $('#sessionCountdown');
  if (cd) {
    const tick = () => {
      const s2 = getSession(); if (!s2) return;
      const left = Math.max(0, 12 * 3600 - Math.floor((Date.now() - s2.ts) / 1000));
      cd.textContent = Math.floor(left / 3600) + 'h ' + Math.floor(left % 3600 / 60) + 'm';
    };
    tick(); setInterval(tick, 30000);
  }
}

/* ---------- dashboard ---------- */
function initDashboard() {
  buildChrome('dashboard.html'); if (!getSession()) return;
  const fund = getFund(), trades = getTrades();
  const pnl = trades.reduce((a, t) => a + t.pnl, 0);
  $('#kpis').innerHTML = [
    ['Balance', '$' + fmt(fund.balance, 2)], ['Equity', '$' + fmt(fund.equity, 2)],
    ['Realized P/L', (pnl >= 0 ? '+$' : '-$') + fmt(Math.abs(pnl), 2)], ['Free margin', '$' + fmt(fund.equity * 0.9, 2)],
  ].map(([l, v]) => `<div class="kpi"><span>${l}</span><strong>${v}</strong></div>`).join('');
  drawChart('EURUSD', 120);
  renderDom('EURUSD');
  renderPositions(trades);
  renderWatch();
  $$('.tf-btns button').forEach(b => b.addEventListener('click', () => {
    $$('.tf-btns button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    drawChart($('#symSelect').value, +b.dataset.bars);
  }));
  $('#symSelect').addEventListener('change', () => { drawChart($('#symSelect').value, +$('.tf-btns button.on').dataset.bars); renderDom($('#symSelect').value); });
  ['indSMA', 'indRSI'].forEach(id => $('#' + id)?.addEventListener('change', () => drawChart($('#symSelect').value, +$('.tf-btns button.on').dataset.bars)));
  initOrderForm();
  startLiveTicks();
}
function drawChart(sym, bars) {
  const data = series(sym, bars);
  const q = quoteOfDay(sym, new Date().toISOString().slice(0, 10));
  const meta = SYMBOLS.find(x => x.s === sym);
  $('#chartSym').textContent = sym;
  $('#chartPx').textContent = fmt(data[data.length - 1].c, meta.d);
  $('#chartPx').className = 'big ' + (q.chg >= 0 ? 'up' : 'down');
  $('#chartChg').textContent = (q.chg >= 0 ? '▲ +' : '▼ ') + q.chg.toFixed(2) + '% today';
  $('#chartChg').className = 'chg ' + (q.chg >= 0 ? 'up' : 'down');
  const cv = $('#chart'); const w = cv.clientWidth || 600, h = 330;
  cv.width = w * devicePixelRatio; cv.height = h * devicePixelRatio;
  const ctx = cv.getContext('2d'); ctx.scale(devicePixelRatio, devicePixelRatio);
  const lo = Math.min(...data.map(d => d.l)), hi = Math.max(...data.map(d => d.h)), pad = (hi - lo) * 0.08;
  const y = v => h - 30 - ((v - lo + pad) / (hi - lo + 2 * pad)) * (h - 48);
  const bw = w / data.length;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(76,110,168,.35)'; ctx.fillStyle = '#8fa3c4'; ctx.font = '10px sans-serif';
  for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4, yy = y(v); ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(w, yy); ctx.stroke(); ctx.fillText(fmt(v, meta.d), 4, yy - 3); }
  data.forEach((d, i) => {
    const x = i * bw + bw / 2, up = d.c >= d.o;
    ctx.strokeStyle = ctx.fillStyle = up ? '#34d399' : '#f87171';
    ctx.beginPath(); ctx.moveTo(x, y(d.h)); ctx.lineTo(x, y(d.l)); ctx.stroke();
    const btop = y(Math.max(d.o, d.c)), bh = Math.max(1, Math.abs(y(d.o) - y(d.c)));
    ctx.fillRect(x - bw * 0.3, btop, bw * 0.6, bh);
  });
  if ($('#indSMA')?.checked) {
    const line = sma(data, 20);
    ctx.strokeStyle = '#f5b942'; ctx.lineWidth = 1.6; ctx.beginPath(); let started = false;
    line.forEach((v, i) => { if (v == null) return; const x = i * bw + bw / 2; started ? ctx.lineTo(x, y(v)) : ctx.moveTo(x, y(v)); started = true; });
    ctx.stroke(); ctx.lineWidth = 1;
  }
  if ($('#indRSI')?.checked) {
    const line = rsi(data, 14);
    ctx.strokeStyle = '#a78bfa'; ctx.beginPath(); let started = false;
    line.forEach((v, i) => { if (v == null) return; const x = i * bw + bw / 2, yy = h - 6 - (v / 100) * 22; started ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); started = true; });
    ctx.stroke();
    ctx.fillStyle = '#a78bfa'; ctx.font = '9px sans-serif'; ctx.fillText('RSI(14) bottom panel', 4, h - 2);
  }
}
function renderDom(sym) {
  const el = $('#dom'); if (!el) return;
  const meta = SYMBOLS.find(x => x.s === sym);
  const q = quoteOfDay(sym, new Date().toISOString().slice(0, 10));
  const step = meta.d >= 4 ? 0.0001 : meta.d >= 2 ? 0.01 : 0.1;
  let seed = sym.length * 7;
  const lvl = () => 1 + ((seed = (seed * 73 + 17) % 97) % 5);
  let asks = [], bids = [];
  for (let i = 5; i >= 1; i--) asks.push({ p: q.price + step * i, v: lvl() });
  for (let i = 1; i <= 5; i++) bids.push({ p: q.price + step * (i - 1) * 0.5 - step, v: lvl() });
  const maxV = Math.max(...asks.map(a => a.v), ...bids.map(b => b.v));
  const r = (p) => fmt(p, meta.d);
  el.innerHTML = `
    <div class="asks">${asks.map(a => `<div class="row"><span class="bar" style="width:${a.v / maxV * 100}%"></span><span class="down">${r(a.p)}</span><span style="direction:ltr">${a.v}</span></div>`).join('')}</div>
    <div class="mid">${r(q.price)}</div>
    <div class="bids">${bids.map(b => `<div class="row"><span class="bar" style="width:${b.v / maxV * 100}%"></span><span class="up">${r(b.p)}</span><span>${b.v}</span></div>`).join('')}</div>`;
}
function renderPositions(trades) {
  const open = trades.filter(t => !t.closed), closed = trades.filter(t => t.closed).slice(-8).reverse();
  $('#openBody').innerHTML = open.length ? open.map(t =>
    `<tr><td class="sym">${t.sym}</td><td><span class="tag ${t.side}">${t.side.toUpperCase()}</span></td><td>${t.lots.toFixed(2)}</td><td>${fmt(t.open, 4)}</td><td>${t.tp ? fmt(t.tp, 4) : '—'}</td><td>${t.sl ? fmt(t.sl, 4) : '—'}</td><td class="${t.pnl >= 0 ? 'up' : 'down'}">${t.pnl >= 0 ? '+' : ''}${fmt(t.pnl, 2)}</td><td><button class="btn btn-ghost" data-close="${t.id}">Close</button></td></tr>`).join('')
    : '<tr><td colspan="8" class="small" style="text-align:center;padding:22px">No open positions — place a trade from the order panel.</td></tr>';
  $('#histBody').innerHTML = closed.length ? closed.map(t =>
    `<tr><td class="sym">${t.sym}</td><td><span class="tag ${t.side}">${t.side.toUpperCase()}</span></td><td>${t.lots.toFixed(2)}</td><td class="${t.pnl >= 0 ? 'up' : 'down'}">${t.pnl >= 0 ? '+' : ''}${fmt(t.pnl, 2)}</td><td class="small">${new Date(t.closedAt).toLocaleString()}</td></tr>`).join('')
    : '<tr><td colspan="5" class="small" style="text-align:center;padding:22px">No closed trades yet.</td></tr>';
  $$('#openBody [data-close]').forEach(b => b.addEventListener('click', () => {
    const trades2 = getTrades(); const t = trades2.find(x => x.id === b.dataset.close); if (!t) return;
    const fund = getFund(); fund.balance += t.pnl; saveFund(fund);
    t.closed = true; t.closedAt = Date.now(); saveTrades(trades2); initDashboard();
  }));
}
function renderWatch() {
  const key = new Date().toISOString().slice(0, 10);
  $('#watchBody').innerHTML = SYMBOLS.map(m => {
    const q = quoteOfDay(m.s, key);
    return `<tr><td class="sym">${m.s}</td><td class="${q.chg >= 0 ? 'up' : 'down'}">${fmt(q.price, m.d)}</td><td class="chg ${q.chg >= 0 ? 'up' : 'down'}">${q.chg >= 0 ? '+' : ''}${q.chg.toFixed(2)}%</td><td><button class="btn btn-ghost" data-sel="${m.s}">Chart</button></td></tr>`;
  }).join('');
  $$('#watchBody [data-sel]').forEach(b => b.addEventListener('click', () => {
    $('#symSelect').value = b.dataset.sel;
    drawChart(b.dataset.sel, +$('.tf-btns button.on').dataset.bars);
    renderDom(b.dataset.sel);
  }));
}
function initOrderForm() {
  const sel = $('#orderSym');
  sel.innerHTML = SYMBOLS.map(m => `<option value="${m.s}">${m.s}</option>`).join('');
  const upd = () => { const m = SYMBOLS.find(x => x.s === sel.value); const q = quoteOfDay(m.s, new Date().toISOString().slice(0, 10)); $('#orderPx').textContent = fmt(q.price, m.d); };
  sel.addEventListener('change', () => { upd(); renderDom(sel.value); }); upd();
  $$('.seg button').forEach(b => b.addEventListener('click', () => { $$('.seg button').forEach(x => x.classList.remove('on')); b.classList.add('on'); }));
  const otSel = $('#orderType');
  const syncType = () => {
    const pending = otSel.value !== 'market';
    $('#pendingPxField').style.display = pending ? '' : 'none';
  };
  otSel.addEventListener('change', syncType); syncType();
  $('#placeOrder').addEventListener('click', () => {
    const lots = parseFloat($('#orderLots').value);
    if (!(lots > 0 && lots <= 100)) return alert('Lot size must be between 0.01 and 100.');
    const side = $('.seg button.on').dataset.side === 'sell' ? 'short' : 'long';
    const sym = sel.value, meta = SYMBOLS.find(x => x.s === sym);
    const q = quoteOfDay(sym, new Date().toISOString().slice(0, 10));
    const seedPnl = (Math.random() - 0.45) * lots * meta.d * 120;
    const tp = parseFloat($('#orderTP').value) || null;
    const sl = parseFloat($('#orderSL').value) || null;
    const trades = getTrades();
    trades.push({ id: 'T' + Date.now(), sym, side, lots, open: q.price, pnl: +seedPnl.toFixed(2), closed: false, tp, sl, type: otSel.value, pendPx: pending ? parseFloat($('#orderPendPx').value) || null : null });
    saveTrades(trades); renderPositions(trades);
    const note = $('#orderNote'); note.textContent = `${side.toUpperCase()} ${lots} lots ${sym} @ ${fmt(q.price, meta.d)} — TP ${tp ?? '—'} / SL ${sl ?? '—'} (demo fill).`; note.style.color = 'var(--green)';
  });
}
/* subtle "live" price flashing */
function startLiveTicks() {
  setInterval(() => {
    const cell = $('#chartPx'); if (cell) { cell.classList.remove('flash'); void cell.offsetWidth; cell.classList.add('flash'); }
  }, 5000);
}
