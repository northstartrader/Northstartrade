// ==========================================
// NORTHSTAR SUPABASE & SHARED CONFIG
// ==========================================
const SUPABASE_URL = 'https://qjkmrqqjrlzwqmgcmzbh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_t8w6mUtEI6tVfBr5QrF1_Q_ix4g6vzN';

const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'service_uza5u3k';
const EMAILJS_TEMPLATE_ID = 'template_7ra5tit';

const DEMO_STORAGE_KEY = 'northstar_demo_user_v1';
const TRON_USDT_ADDRESS = 'TN5k1CLsXEgerL463wsxS3rXTyQiE5rHnj';

const sb = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

const MARKET_ASSETS = [
  { symbol: 'BTC', name: 'Bitcoin', category: 'Crypto', price: 67125.00, change: '+2.4%', color: 'bg-amber-500/20 text-amber-400', icon: '₿' },
  { symbol: 'ETH', name: 'Ethereum', category: 'Crypto', price: 3422.87, change: '+1.8%', color: 'bg-slate-200/15 text-slate-200', icon: 'Ξ' },
  { symbol: 'SOL', name: 'Solana', category: 'Crypto', price: 158.90, change: '+5.1%', color: 'bg-purple-500/20 text-purple-300', icon: 'SOL' },
  { symbol: 'BNB', name: 'Binance Coin', category: 'Crypto', price: 615.34, change: '-0.6%', color: 'bg-yellow-400/20 text-yellow-300', icon: 'BNB' },
  { symbol: 'XRP', name: 'Ripple', category: 'Crypto', price: 0.62, change: '+0.9%', color: 'bg-slate-500/20 text-slate-300', icon: 'XRP' },
  { symbol: 'ADA', name: 'Cardano', category: 'Crypto', price: 0.48, change: '+1.3%', color: 'bg-blue-500/20 text-blue-300', icon: 'ADA' },
  { symbol: 'AVAX', name: 'Avalanche', category: 'Crypto', price: 36.40, change: '-1.2%', color: 'bg-rose-500/20 text-rose-300', icon: 'AVAX' },
  { symbol: 'LINK', name: 'Chainlink', category: 'Crypto', price: 14.85, change: '+3.7%', color: 'bg-indigo-500/20 text-indigo-300', icon: 'LINK' },
  { symbol: 'AAPL', name: 'Apple Inc.', category: 'Stocks', price: 228.50, change: '+1.1%', color: 'bg-zinc-500/20 text-zinc-200', icon: 'AAPL' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', category: 'Stocks', price: 138.20, change: '+4.6%', color: 'bg-emerald-500/20 text-emerald-400', icon: 'NVDA' },
  { symbol: 'TSLA', name: 'Tesla Inc.', category: 'Stocks', price: 254.10, change: '-1.9%', color: 'bg-red-500/20 text-red-400', icon: 'TSLA' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', category: 'Stocks', price: 429.80, change: '+0.8%', color: 'bg-sky-500/20 text-sky-400', icon: 'MSFT' },
  { symbol: 'AMZN', name: 'Amazon.com', category: 'Stocks', price: 198.40, change: '+1.5%', color: 'bg-orange-500/20 text-orange-400', icon: 'AMZN' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', category: 'Stocks', price: 176.90, change: '+0.9%', color: 'bg-blue-500/20 text-blue-400', icon: 'GOOG' },
  { symbol: 'META', name: 'Meta Platforms', category: 'Stocks', price: 582.30, change: '+2.2%', color: 'bg-indigo-500/20 text-indigo-400', icon: 'META' },
  { symbol: 'SPY', name: 'S&P 500 ETF', category: 'Shares', price: 584.60, change: '+0.7%', color: 'bg-teal-500/20 text-teal-300', icon: 'SPY' },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', category: 'Shares', price: 498.15, change: '+1.2%', color: 'bg-violet-500/20 text-violet-300', icon: 'QQQ' },
  { symbol: 'VOO', name: 'Vanguard S&P 500', category: 'Shares', price: 536.40, change: '+0.7%', color: 'bg-rose-500/20 text-rose-300', icon: 'VOO' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway', category: 'Shares', price: 456.80, change: '+0.4%', color: 'bg-cyan-500/20 text-cyan-300', icon: 'BRK' }
];

const COUNTRIES = [
  'Nigeria', 'Ghana', 'Kenya', 'South Africa', 'United Kingdom', 'United States',
  'Canada', 'United Arab Emirates', 'Germany', 'France', 'Netherlands', 'Spain',
  'Italy', 'Switzerland', 'Sweden', 'Norway', 'Ireland', 'Poland', 'Portugal',
  'Australia', 'New Zealand', 'Singapore', 'Japan', 'South Korea', 'India',
  'Malaysia', 'Indonesia', 'Philippines', 'Thailand', 'Vietnam', 'Turkey',
  'Saudi Arabia', 'Qatar', 'Kuwait', 'Egypt', 'Morocco', 'Rwanda', 'Uganda',
  'Tanzania', 'Cameroon', 'Senegal', 'Botswana', 'Namibia', 'Brazil', 'Mexico'
];

const fmtMoney = n => '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const $ = id => document.getElementById(id);

function getDefaultDemoUser() {
  return {
    id: 'demo',
    isDemo: true,
    name: 'Demo Trader',
    email: 'demo@northstar.trade',
    country: 'Nigeria',
    cashBalance: 12345.67,
    holdings: {},
    history: [{ type: 'Demo Deposit (USDT TRC20)', asset: 'USD', amount: 12345.67, date: new Date().toLocaleDateString(), status: 'Completed' }]
  };
}

function calcInvested(user) {
  return MARKET_ASSETS.reduce((sum, a) => sum + (user.holdings[a.symbol] || 0) * a.price, 0);
}

async function initNorthstarApp() {
  // ==========================================
  // 1. AUTH & REGISTRATION (index.html)
  // ==========================================
  const signinForm = $('signin-form');
  if (signinForm) {
    const hasEmailJs = Boolean(window.emailjs && EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY');
    if (hasEmailJs) { try { emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY }); } catch {} }

    let currentView = 'signin';
    let pending = { country: 'Nigeria', email: '', password: '', otp: '' };
    let otpTimer = null;

    function showView(name) {
      currentView = name;
      ['signin', 'reg-step1', 'reg-step2', 'reg-step3'].forEach(v => {
        const el = $('view-' + v);
        if (el) el.classList.toggle('hidden', v !== name);
      });
      const isSub = name === 'reg-step2' || name === 'reg-step3';
      $('main-top-header')?.classList.toggle('hidden', isSub);
      const backHdr = $('step-back-header');
      if (backHdr) {
        backHdr.classList.toggle('hidden', !isSub);
        backHdr.classList.toggle('flex', isSub);
      }
      if ($('step-header-title')) {
        $('step-header-title').textContent = name === 'reg-step2' ? 'Create account' : name === 'reg-step3' ? 'Verify your email' : '';
      }
    }

    $('go-register-btn')?.addEventListener('click', e => { e.preventDefault(); showView('reg-step1'); });
    $('step1-signin-btn')?.addEventListener('click', e => { e.preventDefault(); showView('signin'); });
    $('step2-signin-btn')?.addEventListener('click', e => { e.preventDefault(); showView('signin'); });
    $('step-back-btn')?.addEventListener('click', () => showView(currentView === 'reg-step3' ? 'reg-step2' : 'reg-step1'));

    $('clear-signin-email')?.addEventListener('click', () => { if ($('signin-email')) { $('signin-email').value = ''; $('signin-email').focus(); } });
    $('toggle-signin-password')?.addEventListener('click', () => {
      const inp = $('signin-password');
      if (!inp) return;
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      if ($('signin-eye-icon')) $('signin-eye-icon').className = show ? 'fa-regular fa-eye' : 'fa-regular fa-eye-slash text-sm';
    });

    signinForm.addEventListener('submit', async e => {
      e.preventDefault();
      const errEl = $('signin-error');
      const btn = $('signin-submit-btn');
      errEl?.classList.add('hidden');
      if (!sb) {
        if (errEl) { errEl.textContent = 'Supabase SDK missing.'; errEl.classList.remove('hidden'); }
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = 'Signing in...'; }
      const { error } = await sb.auth.signInWithPassword({
        email: ($('signin-email')?.value || '').trim(),
        password: ($('signin-password')?.value || '').trim()
      });
      if (error) {
        if (errEl) { errEl.textContent = error.message || 'Invalid login credentials.'; errEl.classList.remove('hidden'); }
        if (btn) { btn.disabled = false; btn.textContent = 'Sign in'; }
        return;
      }
      sessionStorage.removeItem('northstar_demo_mode');
      window.location.href = 'dashboard.html';
    });

    // Country Picker
    const regCountry = $('reg-country');
    const countryDrop = $('country-dropdown');
    function renderCountries(q = '') {
      if (!countryDrop || !regCountry) return;
      const list = COUNTRIES.filter(c => c.toLowerCase().includes(q.trim().toLowerCase()));
      countryDrop.innerHTML = list.length
        ? list.map(c => `<button type="button" data-c="${c}" class="c-opt w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-[#5b46f6]/20">${c}</button>`).join('')
        : `<div class="px-4 py-2.5 text-xs text-slate-400">No matching country</div>`;
      countryDrop.classList.remove('hidden');
      countryDrop.querySelectorAll('.c-opt').forEach(b => b.addEventListener('click', () => {
        regCountry.value = b.dataset.c;
        countryDrop.classList.add('hidden');
        $('step1-error')?.classList.add('hidden');
      }));
    }

    regCountry?.addEventListener('focus', () => renderCountries(''));
    regCountry?.addEventListener('input', () => renderCountries(regCountry.value));
    $('toggle-country-dropdown')?.addEventListener('click', () => countryDrop?.classList.contains('hidden') ? renderCountries('') : countryDrop?.classList.add('hidden'));
    $('clear-country')?.addEventListener('click', () => { if (regCountry) { regCountry.value = ''; renderCountries(''); regCountry.focus(); } });
    document.addEventListener('click', e => { if (!$('country-picker-wrapper')?.contains(e.target)) countryDrop?.classList.add('hidden'); });

    $('reg-next-btn')?.addEventListener('click', () => {
      const typed = (regCountry?.value || '').trim();
      const match = COUNTRIES.find(c => c.toLowerCase() === typed.toLowerCase());
      if (!match) {
        if ($('step1-error')) { $('step1-error').textContent = 'Select a valid country from the list.'; $('step1-error').classList.remove('hidden'); }
        return;
      }
      pending.country = match;
      showView('reg-step2');
    });

    $('open-demo-btn')?.addEventListener('click', () => {
      const demo = getDefaultDemoUser();
      demo.country = (regCountry?.value || '').trim() || 'Nigeria';
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(demo));
      sessionStorage.setItem('northstar_demo_mode', 'true');
      window.location.href = 'dashboard.html';
    });

    // Step 2: Email & Password
    $('clear-reg-email')?.addEventListener('click', () => { if ($('reg-email')) { $('reg-email').value = ''; $('reg-email').focus(); } });
    $('toggle-reg-password')?.addEventListener('click', () => {
      const inp = $('reg-password');
      if (!inp) return;
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      if ($('reg-eye-icon')) $('reg-eye-icon').className = show ? 'fa-regular fa-eye' : 'fa-regular fa-eye-slash text-sm';
    });

    function startOtpClock() {
      if (otpTimer) clearInterval(otpTimer);
      let sec = 567;
      otpTimer = setInterval(() => {
        sec = Math.max(0, sec - 1);
        if ($('otp-timer-text')) $('otp-timer-text').textContent = `in ${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
      }, 1000);
    }

    $('reg-step2-form')?.addEventListener('submit', async e => {
      e.preventDefault();
      $('step2-error')?.classList.add('hidden');
      const email = ($('reg-email')?.value || '').trim();
      const pass = ($('reg-password')?.value || '').trim();
      if (!email.includes('@') || pass.length < 6) {
        if ($('step2-error')) { $('step2-error').textContent = 'Enter a valid email and 6+ character password.'; $('step2-error').classList.remove('hidden'); }
        return;
      }
      pending.email = email;
      pending.password = pass;
      pending.otp = String(Math.floor(1000 + Math.random() * 9000));

      const btn = $('create-account-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending code...'; }
      let showFallback = true;
      if (hasEmailJs) {
        try {
          await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { email, to_email: email, otp_code: pending.otp, passcode: pending.otp });
          showFallback = false;
        } catch {}
      }
      if (btn) { btn.disabled = false; btn.textContent = 'Create my account'; }

      if ($('otp-target-email')) $('otp-target-email').textContent = email;
      if ($('otp-fallback-hint')) {
        $('otp-fallback-hint').textContent = `Verification code: ${pending.otp}`;
        $('otp-fallback-hint').classList.toggle('hidden', !showFallback);
      }
      document.querySelectorAll('.otp-box').forEach(b => (b.value = ''));
      $('otp-error')?.classList.add('hidden');
      showView('reg-step3');
      startOtpClock();
      document.querySelector('.otp-box[data-otp-idx="0"]')?.focus();
    });

    // Step 3: OTP & Supabase SignUp
    const boxes = Array.from(document.querySelectorAll('.otp-box'));
    boxes.forEach((b, i) => {
      b.addEventListener('input', () => { b.value = b.value.replace(/\D/g, '').slice(0, 1); if (b.value && i < 3) boxes[i + 1].focus(); });
      b.addEventListener('keydown', e => { if (e.key === 'Backspace' && !b.value && i > 0) boxes[i - 1].focus(); });
    });

    $('resend-otp-btn')?.addEventListener('click', () => {
      pending.otp = String(Math.floor(1000 + Math.random() * 9000));
      if ($('otp-fallback-hint')) { $('otp-fallback-hint').textContent = `New code: ${pending.otp}`; $('otp-fallback-hint').classList.remove('hidden'); }
      startOtpClock();
    });

    $('otp-verify-form')?.addEventListener('submit', async e => {
      e.preventDefault();
      const code = boxes.map(b => b.value).join('');
      const errEl = $('otp-error');
      const btn = $('otp-submit-btn');
      if (code !== pending.otp) {
        if (errEl) { errEl.textContent = 'Incorrect 4-digit passcode.'; errEl.classList.remove('hidden'); }
        return;
      }
      if (!sb) return;
      if (btn) { btn.disabled = true; btn.textContent = 'Creating account...'; }

      const name = pending.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ');
      const { data, error } = await sb.auth.signUp({
        email: pending.email,
        password: pending.password,
        options: { data: { full_name: name, country: pending.country } }
      });

      if (error) {
        if (errEl) { errEl.textContent = error.message; errEl.classList.remove('hidden'); }
        if (btn) { btn.disabled = false; btn.textContent = 'Submit'; }
        return;
      }

      if (data?.user) {
        await sb.from('profiles').upsert({
          id: data.user.id, email: pending.email, full_name: name,
          country: pending.country, cash_balance: 0, holdings: {}, history: []
        });
      }

      if (!data?.session) {
        if (errEl) { errEl.textContent = 'Account created! Disable "Confirm email" in Supabase Auth or confirm your email link, then Sign in.'; errEl.classList.remove('hidden'); }
        if (btn) { btn.disabled = false; btn.textContent = 'Submit'; }
        return;
      }

      sessionStorage.removeItem('northstar_demo_mode');
      window.location.href = 'dashboard.html';
    });

    return;
  }

  // ==========================================
  // 2. PROTECTED PAGES & PROFILE SYNC
  // ==========================================
  let user = null;
  if (sessionStorage.getItem('northstar_demo_mode') === 'true') {
    user = JSON.parse(localStorage.getItem(DEMO_STORAGE_KEY) || 'null') || getDefaultDemoUser();
  } else {
    if (!sb) { window.location.href = 'index.html'; return; }
    const { data: { session } } = await sb.auth.getSession();
    if (!session?.user) { window.location.href = 'index.html'; return; }

    const au = session.user;
    let { data: prof } = await sb.from('profiles').select('*').eq('id', au.id).single();
    if (!prof) {
      const row = { id: au.id, email: au.email, full_name: au.user_metadata?.full_name || au.email.split('@')[0], country: au.user_metadata?.country || 'Nigeria', cash_balance: 0, holdings: {}, history: [] };
      const ins = await sb.from('profiles').upsert(row).select().single();
      prof = ins.data || row;
    }
    user = {
      id: au.id, isDemo: false, name: prof.full_name || 'Trader', email: prof.email || au.email,
      country: prof.country || 'Nigeria', cashBalance: Number(prof.cash_balance) || 0,
      holdings: prof.holdings || {}, history: Array.isArray(prof.history) ? prof.history : []
    };
  }

  async function saveUser(u) {
    if (u.isDemo) { localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(u)); return; }
    await sb.from('profiles').update({
      full_name: u.name, email: u.email, country: u.country,
      cash_balance: u.cashBalance, holdings: u.holdings, history: u.history
    }).eq('id', u.id);
  }

  document.querySelectorAll('#logout-btn, #logout-btn-mobile').forEach(b => b.addEventListener('click', async () => {
    sessionStorage.removeItem('northstar_demo_mode');
    if (sb) await sb.auth.signOut();
    window.location.href = 'index.html';
  }));

  // ==========================================
  // 3. BUY / SELL MODAL
  // ==========================================
  const modalAsset = $('modal-asset');
  function fillAssetDropdown() {
    if (!modalAsset) return;
    const prev = modalAsset.value;
    modalAsset.innerHTML = ['Crypto', 'Stocks', 'Shares'].map(cat =>
      `<optgroup label="${cat}">${MARKET_ASSETS.filter(a => a.category === cat).map(a => `<option value="${a.symbol}">${a.name} (${a.symbol}) — ${fmtMoney(a.price)}</option>`).join('')}</optgroup>`
    ).join('');
    if (prev) modalAsset.value = prev;
  }
  fillAssetDropdown();

  let tradeSide = 'Buy';
  window.openActionModal = (side, sym = null) => {
    tradeSide = side;
    if ($('modal-title')) $('modal-title').textContent = `${side} Asset`;
    $('modal-error')?.classList.add('hidden');
    if ($('modal-amount')) $('modal-amount').value = '';
    if (sym && modalAsset) modalAsset.value = sym;
    $('action-modal')?.classList.remove('hidden');
    $('action-modal')?.classList.add('flex');
  };
  window.quickBuyAsset = sym => window.openActionModal('Buy', sym);
  window.closeActionModal = () => { $('action-modal')?.classList.add('hidden'); $('action-modal')?.classList.remove('flex'); };

  $('action-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const amt = parseFloat($('modal-amount').value);
    const sym = modalAsset.value;
    const err = $('modal-error');
    const asset = MARKET_ASSETS.find(a => a.symbol === sym);
    if (isNaN(amt) || amt <= 0) { err.textContent = 'Enter a valid amount.'; err.classList.remove('hidden'); return; }

    if (tradeSide === 'Buy') {
      if (amt > user.cashBalance) { err.textContent = 'Insufficient cash balance.'; err.classList.remove('hidden'); return; }
      user.cashBalance -= amt;
      user.holdings[sym] = (user.holdings[sym] || 0) + amt / asset.price;
    } else {
      const maxUsd = (user.holdings[sym] || 0) * asset.price;
      if (amt > maxUsd) { err.textContent = `Insufficient ${sym} (${fmtMoney(maxUsd)} available).`; err.classList.remove('hidden'); return; }
      user.holdings[sym] -= amt / asset.price;
      user.cashBalance += amt;
    }
    user.history.push({ type: `${tradeSide} (${asset.category})`, asset: sym, amount: amt, date: new Date().toLocaleDateString(), status: 'Completed' });
    await saveUser(user);
    window.closeActionModal();
    refreshPages();
  });

  // ==========================================
  // 4. DASHBOARD, PORTFOLIO & MARKET RENDERERS
  // ==========================================
  let dashCat = 'All';
  let mktCat = 'All';
  let mktQuery = '';
  let allocChart = null;

  function renderDashboard() {
    if (!$('total-balance')) return;
    const capName = user.name.replace(/\b\w/g, c => c.toUpperCase());
    if ($('user-greeting')) $('user-greeting').textContent = `Hello, ${capName}${user.isDemo ? ' (Demo)' : ''}`;
    if ($('user-initials')) $('user-initials').textContent = capName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'NS';
    $('total-balance').textContent = fmtMoney(user.cashBalance + calcInvested(user));
    if ($('cash-balance')) $('cash-balance').textContent = fmtMoney(user.cashBalance);

    const wl = $('watchlist-items');
    if (wl) {
      const items = dashCat === 'All' ? MARKET_ASSETS : MARKET_ASSETS.filter(a => a.category === dashCat);
      wl.innerHTML = items.map(a => `
        <div onclick="quickBuyAsset('${a.symbol}')" class="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-white/5 cursor-pointer">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full ${a.color} flex items-center justify-center font-bold text-[10px]">${a.icon}</div>
            <div><p class="text-sm font-medium text-white">${a.name}</p><p class="text-xs text-slate-400">${a.symbol}</p></div>
          </div>
          <div class="text-right">
            <p class="text-sm font-semibold text-white">${fmtMoney(a.price)}</p>
            <p class="text-xs ${a.change.startsWith('-') ? 'text-rose-400' : 'text-emerald-400'}">${a.change}</p>
          </div>
        </div>`).join('');
    }

    const hb = $('history-table-body');
    if (hb) {
      hb.innerHTML = user.history.length
        ? user.history.slice().reverse().map(h => `<tr><td class="py-3 text-white">${h.type}</td><td class="py-3">${h.asset}</td><td class="py-3 text-white">${fmtMoney(h.amount)}</td><td class="py-3 text-slate-400">${h.date}</td><td class="py-3 text-right"><span class="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px]">${h.status}</span></td></tr>`).join('')
        : `<tr><td colspan="5" class="py-5 text-center text-slate-400">No activity yet. Deposit funds to begin trading.</td></tr>`;
    }
  }

  document.querySelectorAll('.cat-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(x => { x.classList.remove('bg-[#5b46f6]', 'text-white'); x.classList.add('text-slate-400'); });
    b.classList.add('bg-[#5b46f6]', 'text-white'); b.classList.remove('text-slate-400');
    dashCat = b.dataset.category;
    renderDashboard();
  }));

  // Live Candlestick Chart
  const candleCanvas = $('candlestickCanvas');
  if (candleCanvas) {
    let sym = 'SPY';
    let candles = [];
    const symSel = $('candle-symbol-select');
    if (symSel) {
      symSel.innerHTML = ['SPY', ...MARKET_ASSETS.map(a => a.symbol).filter(s => s !== 'SPY')].map(s => `<option value="${s}">${s}</option>`).join('');
      symSel.addEventListener('change', e => { sym = e.target.value; seedCandles(); drawCandles(); });
    }
    function seedCandles() {
      const base = (MARKET_ASSETS.find(a => a.symbol === sym) || { price: 584 }).price;
      let cur = base * 0.998;
      candles = Array.from({ length: 16 }, (_, i) => {
        const o = cur, c = +(o + (Math.random() - 0.48) * base * 0.002).toFixed(2);
        cur = c;
        return { o, c, h: +(Math.max(o, c) + base * 0.001).toFixed(2), l: +(Math.min(o, c) - base * 0.001).toFixed(2), t: new Date(Date.now() - (15 - i) * 60000).toTimeString().slice(0, 5) };
      });
    }
    function drawCandles() {
      const r = candleCanvas.getBoundingClientRect();
      const w = Math.max(260, r.width), h = Math.max(220, r.height);
      candleCanvas.width = w; candleCanvas.height = h;
      const ctx = candleCanvas.getContext('2d');
      ctx.fillStyle = '#080a12'; ctx.fillRect(0, 0, w, h);
      const minP = Math.min(...candles.map(c => c.l)) * 0.999, maxP = Math.max(...candles.map(c => c.h)) * 1.001;
      const toY = p => (h - 20) - ((p - minP) / (maxP - minP || 1)) * (h - 20);
      const slot = (w - 54) / candles.length;
      candles.forEach((c, i) => {
        const x = i * slot + slot / 2, col = c.c >= c.o ? '#10b981' : '#f43f5e';
        ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(x, toY(c.h)); ctx.lineTo(x, toY(c.l)); ctx.stroke();
        ctx.fillStyle = col; ctx.fillRect(x - 4, Math.min(toY(c.o), toY(c.c)), 8, Math.max(2, Math.abs(toY(c.c) - toY(c.o))));
      });
      const last = candles[candles.length - 1];
      if ($('ohlc-text')) $('ohlc-text').textContent = `${sym} • ${last.c.toFixed(2)}`;
    }
    $('fullscreen-candle-btn')?.addEventListener('click', () => {
      const box = $('candle-chart-box');
      if (!document.fullscreenElement) box?.requestFullscreen?.(); else document.exitFullscreen?.();
      setTimeout(drawCandles, 80);
    });
    seedCandles(); drawCandles();
    setInterval(() => {
      const last = candles[candles.length - 1];
      last.c = +(last.c + (Math.random() - 0.48) * last.c * 0.002).toFixed(2);
      last.h = Math.max(last.h, last.c); last.l = Math.min(last.l, last.c);
      drawCandles();
    }, 1500);
  }

  function renderPortfolio() {
    if (!$('pf-net-worth')) return;
    const inv = calcInvested(user);
    $('pf-net-worth').textContent = fmtMoney(user.cashBalance + inv);
    $('pf-cash').textContent = fmtMoney(user.cashBalance);
    $('pf-invested').textContent = fmtMoney(inv);
    if ($('sidebar-cash')) $('sidebar-cash').textContent = fmtMoney(user.cashBalance);

    const held = MARKET_ASSETS.filter(a => (user.holdings[a.symbol] || 0) > 0);
    $('holdings-table-body').innerHTML = held.length
      ? held.map(a => `<tr><td class="py-3 text-white">${a.name} (${a.symbol})</td><td class="py-3">${a.category}</td><td class="py-3">${user.holdings[a.symbol].toFixed(4)}</td><td class="py-3">${fmtMoney(a.price)}</td><td class="py-3 text-white">${fmtMoney(user.holdings[a.symbol] * a.price)}</td><td class="py-3 text-right space-x-2"><button type="button" onclick="openActionModal('Buy','${a.symbol}')" class="px-2 py-1 rounded bg-emerald-500/15 text-emerald-400">Buy</button><button type="button" onclick="openActionModal('Sell','${a.symbol}')" class="px-2 py-1 rounded bg-rose-500/15 text-rose-400">Sell</button></td></tr>`).join('')
      : `<tr><td colspan="6" class="py-6 text-center text-slate-400">No active positions yet.</td></tr>`;

    if ($('allocationChart') && window.Chart) {
      if (allocChart) allocChart.destroy();
      const sumCat = c => MARKET_ASSETS.filter(a => a.category === c).reduce((s, a) => s + (user.holdings[a.symbol] || 0) * a.price, 0);
      allocChart = new Chart($('allocationChart').getContext('2d'), {
        type: 'doughnut',
        data: { labels: ['Cash', 'Crypto', 'Stocks', 'Shares'], datasets: [{ data: [Math.max(0.01, user.cashBalance), sumCat('Crypto'), sumCat('Stocks'), sumCat('Shares')], backgroundColor: ['#5b46f6', '#f59e0b', '#10b981', '#38bdf8'], borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
    }
  }

  function renderMarket() {
    if (!$('full-market-tbody')) return;
    if ($('market-cash')) $('market-cash').textContent = fmtMoney(user.cashBalance);
    const list = MARKET_ASSETS.filter(a => (mktCat === 'All' || a.category === mktCat) && (!mktQuery || a.name.toLowerCase().includes(mktQuery) || a.symbol.toLowerCase().includes(mktQuery)));
    $('full-market-tbody').innerHTML = list.map(a => `<tr><td class="py-3 text-white font-medium">${a.name} <span class="text-xs text-slate-400">${a.symbol}</span></td><td class="py-3 text-slate-400">${a.category}</td><td class="py-3 text-white font-semibold">${fmtMoney(a.price)}</td><td class="py-3 ${a.change.startsWith('-') ? 'text-rose-400' : 'text-emerald-400'}">${a.change}</td><td class="py-3">${(user.holdings[a.symbol] || 0) > 0 ? user.holdings[a.symbol].toFixed(4) : '—'}</td><td class="py-3 text-right"><button type="button" onclick="openActionModal('Buy','${a.symbol}')" class="glow-btn px-3 py-1 rounded-lg text-xs text-white">Buy</button></td></tr>`).join('');
  }
  $('market-search')?.addEventListener('input', e => { mktQuery = e.target.value.trim().toLowerCase(); renderMarket(); });
  document.querySelectorAll('.mkt-filter').forEach(b => b.addEventListener('click', () => { mktCat = b.dataset.cat; renderMarket(); }));

  // ==========================================
  // 5. DEPOSIT, WITHDRAW, ACTIVITY, SUPPORT, SETTINGS
  // ==========================================
  function syncCash() { if ($('page-cash-balance')) $('page-cash-balance').textContent = fmtMoney(user.cashBalance); }
  syncCash();

  if ($('deposit-page-form')) {
    const dm = $('deposit-method'), db = $('deposit-method-box');
    const drawDep = () => {
      db.innerHTML = dm.value === 'USDT (TRC20)'
        ? `<p class="text-slate-400 mb-1">Send USDT (TRC20) to:</p><p class="font-mono text-xs text-indigo-300 break-all bg-[#121626] p-2 rounded">${TRON_USDT_ADDRESS}</p>`
        : `<p class="text-slate-300">Method: <strong>${dm.value}</strong></p>`;
    };
    dm.addEventListener('change', drawDep); drawDep();
    $('deposit-page-form').addEventListener('submit', async e => {
      e.preventDefault();
      const amt = parseFloat($('deposit-amount').value);
      if (isNaN(amt) || amt <= 0) return;
      user.cashBalance += amt;
      user.history.push({ type: `Deposit (${dm.value})`, asset: 'USD', amount: amt, date: new Date().toLocaleDateString(), status: 'Completed' });
      await saveUser(user); syncCash(); e.target.reset(); drawDep();
      $('deposit-success').textContent = `Deposited ${fmtMoney(amt)} via ${dm.value}.`;
      $('deposit-success').classList.remove('hidden');
    });
  }

  if ($('withdraw-page-form')) {
    const wm = $('withdraw-method'), wb = $('withdraw-method-box');
    const drawWd = () => { wb.innerHTML = `<input type="text" id="wd-dest" placeholder="Destination (${wm.value})" required class="w-full px-3 py-2 rounded bg-[#121626] border border-[#1d243b] text-white" />`; };
    wm.addEventListener('change', drawWd); drawWd();
    $('withdraw-page-form').addEventListener('submit', async e => {
      e.preventDefault();
      const amt = parseFloat($('withdraw-amount').value);
      if (isNaN(amt) || amt <= 0 || amt > user.cashBalance) {
        $('withdraw-error').textContent = 'Invalid amount or insufficient balance.';
        $('withdraw-error').classList.remove('hidden');
        return;
      }
      user.cashBalance -= amt;
      user.history.push({ type: `Withdraw (${wm.value})`, asset: 'USD', amount: amt, date: new Date().toLocaleDateString(), status: 'Processing' });
      await saveUser(user); syncCash(); e.target.reset(); drawWd();
      $('withdraw-success').textContent = `Withdrawal of ${fmtMoney(amt)} submitted.`;
      $('withdraw-success').classList.remove('hidden');
    });
  }

  if ($('activity-page-tbody')) {
    if ($('activity-cash-balance')) $('activity-cash-balance').textContent = fmtMoney(user.cashBalance);
    $('activity-page-tbody').innerHTML = user.history.length
      ? user.history.slice().reverse().map(h => `<tr><td class="py-3 text-white">${h.type}</td><td class="py-3">${h.asset}</td><td class="py-3 text-white">${fmtMoney(h.amount)}</td><td class="py-3 text-slate-400">${h.date}</td><td class="py-3 text-right text-emerald-400">${h.status}</td></tr>`).join('')
      : `<tr><td colspan="5" class="py-6 text-center text-slate-400">No activity records yet.</td></tr>`;
  }

  if ($('profile-form')) {
    $('settings-name').value = user.name;
    $('settings-email').value = user.email;
    if ($('settings-sidebar-email')) $('settings-sidebar-email').textContent = user.email;
    $('profile-form').addEventListener('submit', async e => {
      e.preventDefault();
      user.name = $('settings-name').value.trim() || user.name;
      user.email = $('settings-email').value.trim() || user.email;
      await saveUser(user);
      $('profile-saved-msg')?.classList.remove('hidden');
    });
    $('reset-demo-btn')?.addEventListener('click', async () => {
      user.cashBalance = user.isDemo ? 12345.67 : 0; user.holdings = {}; user.history = [];
      await saveUser(user); alert('Account reset.');
    });
  }

  function refreshPages() { renderDashboard(); renderPortfolio(); renderMarket(); syncCash(); }
  refreshPages();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initNorthstarApp);
else initNorthstarApp();
