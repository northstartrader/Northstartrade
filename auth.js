/* NorthStarTrade v3 — strict client-side auth gate (demo only; no real security) */
'use strict';
const SESSION_KEY = 'nst_session';
const PENDING_KEY = 'nst_pending';
const LOCK_KEY = 'nst_lock';
const LOG_KEY = 'nst_logins';
const DEMO_USER = 'demo', DEMO_PASS = 'demo1234';

const $ = (s) => document.querySelector(s);

function isAuthed() {
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    return !!(s && s.user && s.ts && (Date.now() - s.ts) < 1000 * 60 * 60 * 12);
  } catch { return false; }
}
function requireAuth() {
  if (!isAuthed()) {
    localStorage.setItem('nst_return', location.pathname);
    location.replace('login.html');
    return false;
  }
  return true;
}
function logout() { localStorage.removeItem(SESSION_KEY); location.href = 'login.html'; }

function lockState() { try { return JSON.parse(localStorage.getItem(LOCK_KEY) || 'null') || { fails: 0, until: 0 }; } catch { return { fails: 0, until: 0 }; } }
function lockedOut() { return lockState().until > Date.now(); }
function lockSecondsLeft() { return Math.max(0, Math.ceil((lockState().until - Date.now()) / 1000)); }
function recordFailure() {
  const l = lockState();
  l.fails += 1;
  if (l.fails >= 5) { l.until = Date.now() + 5 * 60 * 1000; l.fails = 0; }
  localStorage.setItem(LOCK_KEY, JSON.stringify(l));
}
function clearFailures() { localStorage.removeItem(LOCK_KEY); }

function showErr(msg) {
  const box = $('#errBox');
  if (!box) return alert(msg);
  box.textContent = msg; box.classList.add('show');
}
function hideErr() { const b = $('#errBox'); if (b) b.classList.remove('show'); }

function fingerprint() {
  const c = navigator;
  return (c.platform || 'web') + ' · ' + (c.language || 'en') + ' · ' + c.userAgent.split(')')[0].split('(').pop();
}
function logLogin(user, ok) {
  const log = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
  log.unshift({ ts: Date.now(), user, ok, fp: fingerprint() });
  localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(0, 20)));
}

/* ---------- login page wiring ---------- */
function initLoginPage() {
  if (!$('#step1') && !$('#regForm')) return;
  if (new URLSearchParams(location.search).get('mode') === 'register') {
    $('#authTitle').textContent = 'Open a live account';
    $('#authSub').textContent = 'Create your demo trading account in under a minute.';
    $('#demoNotice').style.display = 'none';
    $('#step1').style.display = 'none';
    $('#regForm').style.display = 'block';
  }
  if (isAuthed()) { location.replace('dashboard.html'); return; }

  const rp = $('#regPass');
  if (rp) rp.addEventListener('input', () => {
    const v = rp.value;
    let score = 0;
    if (v.length >= 10) score++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    $('#pwMeter').style.width = (score * 25) + '%';
    $('#pwMeter').style.background = score <= 1 ? 'var(--red)' : score === 2 ? 'var(--gold)' : 'var(--green)';
    $('#pwHint').textContent = score >= 4 ? 'Strong password ✓' : 'Use 10+ chars with upper, lower, number and symbol.';
    $('#pwHint').className = 'hint ' + (score >= 4 ? 'ok' : '');
  });
  const regForm = $('#regForm');
  if (regForm) regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!$('#regTerms').checked) return showErr('You must accept the terms and risk disclosure.');
    if ($('#regPass').value !== $('#regConfirm').value) return showErr('Passwords do not match.');
    const id = 'NST-' + Math.floor(100000 + Math.random() * 900000);
    const users = JSON.parse(localStorage.getItem('nst_users') || '[]');
    users.push({ id: id.toLowerCase(), email: $('#regEmail').value.toLowerCase(), pass: $('#regPass').value });
    localStorage.setItem('nst_users', JSON.stringify(users));
    location.href = 'login.html?registered=' + id;
  });

  const registered = new URLSearchParams(location.search).get('registered');
  if (registered) { $('#demoNotice').innerHTML = 'Account <b>' + registered + '</b> created. Sign in with it and your password.'; }

  const row = $('#otpRow');
  if (row) {
    for (let i = 0; i < 6; i++) {
      const inp = document.createElement('input');
      inp.type = 'text'; inp.inputMode = 'numeric'; inp.maxLength = 1; inp.setAttribute('aria-label', 'Digit ' + (i + 1));
      inp.addEventListener('input', () => {
        inp.value = inp.value.replace(/\D/g, '');
        if (inp.value && inp.nextElementSibling) inp.nextElementSibling.focus();
      });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !inp.value && inp.previousElementSibling) inp.previousElementSibling.focus(); });
      inp.addEventListener('paste', (e) => {
        const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
        if (d.length === 6) { [...row.children].forEach((el, i) => el.value = d[i]); e.preventDefault(); $('#otpBtn').click(); }
      });
      row.appendChild(inp);
    }
  }

  /* step 1 */
  $('#step1').addEventListener('submit', (e) => {
    e.preventDefault(); hideErr();
    if (lockedOut()) { logLogin($('#loginId').value || 'unknown', false); return showErr('Too many failed attempts. Account locked for ' + lockSecondsLeft() + 's.'); }
    const id = $('#loginId').value.trim().toLowerCase();
    const pass = $('#password').value;
    if (!id || !pass) return showErr('Enter your account ID/email and password.');
    const users = JSON.parse(localStorage.getItem('nst_users') || '[]');
    const ok = (id === DEMO_USER && pass === DEMO_PASS) || users.some(u => (u.id === id || u.email === id) && u.pass === pass);
    if (!ok) {
      recordFailure(); logLogin(id, false);
      const remaining = Math.max(0, 4 - lockState().fails);
      return showErr(lockedOut() ? 'Account locked for 5 minutes due to repeated failures.' : 'Invalid credentials. Attempts remaining: ' + remaining + '.');
    }
    clearFailures();
    localStorage.setItem(PENDING_KEY, JSON.stringify({ user: id, ts: Date.now() }));
    $('#otpMask').textContent = 'Demo: any 6 digits accepted.';
    $('#deviceLog').innerHTML = '<b>New sign-in detected</b><br>' + fingerprint() + '<br>If this wasn\'t you, do not proceed and reset your password.';
    $('#step1').style.display = 'none';
    $('#step2').style.display = 'block';
    document.querySelectorAll('#steps i')[1].classList.add('on');
    row.querySelector('input')?.focus();
    /* 60s OTP countdown */
    let left = 60;
    const cd = $('#otpCountdown');
    const timer = setInterval(() => {
      left--; cd.textContent = left;
      if (left <= 0) { clearInterval(timer); showErr('Code expired. Use ← to restart sign-in.'); $('#step2').style.display = 'none'; $('#step1').style.display = 'block'; document.querySelectorAll('#steps i')[1].classList.remove('on'); }
    }, 1000);
    $('#step2').dataset.timer = timer;
  });
  $('#backTo1').addEventListener('click', (e) => {
    e.preventDefault();
    clearInterval(Number($('#step2').dataset.timer));
    $('#step2').style.display = 'none'; $('#step1').style.display = 'block';
    document.querySelectorAll('#steps i')[1].classList.remove('on');
  });
  $('#forgotLink').addEventListener('click', (e) => { e.preventDefault(); showErr('Password reset is disabled in this demo. Use demo / demo1234.'); });

  /* step 2 */
  $('#step2').addEventListener('submit', (e) => {
    e.preventDefault(); hideErr();
    clearInterval(Number($('#step2').dataset.timer));
    const code = [...$('#otpRow').children].map(i => i.value).join('');
    if (code.length !== 6) return showErr('Enter all 6 digits of your authenticator code.');
    const pending = JSON.parse(localStorage.getItem(PENDING_KEY) || 'null');
    if (!pending) return showErr('Session expired. Please sign in again.');
    localStorage.removeItem(PENDING_KEY);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ user: pending.user, ts: Date.now(), device: fingerprint(), trust: $('#trustDevice').checked }));
    logLogin(pending.user, true);
    $('#step2').style.display = 'none';
    $('#step3').style.display = 'block';
    document.querySelectorAll('#steps i')[2].classList.add('on');
    $('#sessionInfo').textContent = 'Signed in as ' + pending.user + ' · device fingerprint: ' + fingerprint() + ' · session expires in 12 hours.';
    $('#ackRisk').addEventListener('change', () => $('#enterBtn').disabled = !$('#ackRisk').checked);
  });
  $('#enterBtn').addEventListener('click', () => {
    const ret = localStorage.getItem('nst_return') || 'dashboard.html';
    localStorage.removeItem('nst_return');
    location.href = ret;
  });
}

/* ---------- shared market data (deterministic pseudo-live) ---------- */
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

function renderHeroWatch() {
  const tbody = document.querySelector('#heroWatch tbody');
  if (!tbody) return;
  const key = new Date().toISOString().slice(0, 10);
  tbody.innerHTML = SYMBOLS.slice(0, 6).map(m => {
    const q = quoteOfDay(m.s, key);
    const spread = m.d >= 4 ? '0.6' : '1.2';
    return `<tr><td class="sym">${m.s}</td><td class="bid">${fmt(q.price, m.d)}</td><td class="ask">${fmt(q.price * 1.0001, m.d)}</td><td>${spread} pips</td><td class="chg ${q.chg >= 0 ? 'up' : 'down'}">${q.chg >= 0 ? '▲' : '▼'} ${Math.abs(q.chg).toFixed(2)}%</td></tr>`;
  }).join('');
}
function renderHeroSpark() {
  const cv = document.getElementById('heroSpark');
  if (!cv) return;
  const w = cv.clientWidth || 340, h = 70;
  cv.width = w * devicePixelRatio; cv.height = h * devicePixelRatio;
  const ctx = cv.getContext('2d'); ctx.scale(devicePixelRatio, devicePixelRatio);
  const data = series('EURUSD', 80);
  const lo = Math.min(...data.map(d => d.c)), hi = Math.max(...data.map(d => d.c));
  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  data.forEach((d, i) => { const x = i * (w / data.length), y = h - 6 - ((d.c - lo) / (hi - lo || 1)) * (h - 12); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(56,189,248,.28)'); grad.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = grad; ctx.fill();
}

initLoginPage();
