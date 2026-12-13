// ==========================================
// NORTHSTAR SHARED STATE & DATA
// ==========================================
const STORAGE_KEY = 'northstar_user_data_v2';
const TRON_USDT_ADDRESS = 'TN5k1CLsXEgerL463wsxS3rXTyQiE5rHnj';

const MARKET_ASSETS = [
  // Cryptocurrencies
  { symbol: 'BTC', name: 'Bitcoin', category: 'Crypto', price: 67125.00, change: '+2.4%', color: 'bg-amber-500/20 text-amber-400', icon: '₿' },
  { symbol: 'ETH', name: 'Ethereum', category: 'Crypto', price: 3422.87, change: '+1.8%', color: 'bg-slate-200/15 text-slate-200', icon: 'Ξ' },
  { symbol: 'SOL', name: 'Solana', category: 'Crypto', price: 158.90, change: '+5.1%', color: 'bg-purple-500/20 text-purple-300', icon: 'SOL' },
  { symbol: 'BNB', name: 'Binance Coin', category: 'Crypto', price: 615.34, change: '-0.6%', color: 'bg-yellow-400/20 text-yellow-300', icon: 'BNB' },
  { symbol: 'XRP', name: 'Ripple', category: 'Crypto', price: 0.62, change: '+0.9%', color: 'bg-slate-500/20 text-slate-300', icon: 'XRP' },
  { symbol: 'ADA', name: 'Cardano', category: 'Crypto', price: 0.48, change: '+1.3%', color: 'bg-blue-500/20 text-blue-300', icon: 'ADA' },
  { symbol: 'AVAX', name: 'Avalanche', category: 'Crypto', price: 36.40, change: '-1.2%', color: 'bg-rose-500/20 text-rose-300', icon: 'AVAX' },
  { symbol: 'LINK', name: 'Chainlink', category: 'Crypto', price: 14.85, change: '+3.7%', color: 'bg-indigo-500/20 text-indigo-300', icon: 'LINK' },

  // US Stocks
  { symbol: 'AAPL', name: 'Apple Inc.', category: 'Stocks', price: 228.50, change: '+1.1%', color: 'bg-zinc-500/20 text-zinc-200', icon: 'AAPL' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', category: 'Stocks', price: 138.20, change: '+4.6%', color: 'bg-emerald-500/20 text-emerald-400', icon: 'NVDA' },
  { symbol: 'TSLA', name: 'Tesla Inc.', category: 'Stocks', price: 254.10, change: '-1.9%', color: 'bg-red-500/20 text-red-400', icon: 'TSLA' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', category: 'Stocks', price: 429.80, change: '+0.8%', color: 'bg-sky-500/20 text-sky-400', icon: 'MSFT' },
  { symbol: 'AMZN', name: 'Amazon.com', category: 'Stocks', price: 198.40, change: '+1.5%', color: 'bg-orange-500/20 text-orange-400', icon: 'AMZN' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', category: 'Stocks', price: 176.90, change: '+0.9%', color: 'bg-blue-500/20 text-blue-400', icon: 'GOOG' },
  { symbol: 'META', name: 'Meta Platforms', category: 'Stocks', price: 582.30, change: '+2.2%', color: 'bg-indigo-500/20 text-indigo-400', icon: 'META' },

  // ETFs & Shares
  { symbol: 'SPY', name: 'S&P 500 ETF', category: 'Shares', price: 584.60, change: '+0.7%', color: 'bg-teal-500/20 text-teal-300', icon: 'SPY' },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', category: 'Shares', price: 498.15, change: '+1.2%', color: 'bg-violet-500/20 text-violet-300', icon: 'QQQ' },
  { symbol: 'VOO', name: 'Vanguard S&P 500', category: 'Shares', price: 536.40, change: '+0.7%', color: 'bg-rose-500/20 text-rose-300', icon: 'VOO' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway', category: 'Shares', price: 456.80, change: '+0.4%', color: 'bg-cyan-500/20 text-cyan-300', icon: 'BRK' }
];

function getDefaultUser(email, name = 'John Doe') {
  return {
    name,
    email,
    cashBalance: 12345.67,
    holdings: {},
    history: [
      { type: 'Deposit (USDT TRC20)', asset: 'USD', amount: 12345.67, date: new Date().toLocaleDateString(), status: 'Completed' }
    ]
  };
}

function loadUserData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

function saveUserData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function calculateInvestedValue(user) {
  let total = 0;
  MARKET_ASSETS.forEach(asset => {
    total += (user.holdings[asset.symbol] || 0) * asset.price;
  });
  return total;
}

function calculateTotalPortfolio(user) {
  return user.cashBalance + calculateInvestedValue(user);
}

// ==========================================
// 1. SIGN IN / SIGN UP (index.html)
// ==========================================
const authForm = document.getElementById('auth-form');
if (authForm) {
  let isSignup = false;

  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const fullnameInput = document.getElementById('fullname');
  const submitBtn = document.getElementById('submit-btn');
  const switchModeBtn = document.getElementById('switch-mode-btn');
  const authTitle = document.getElementById('auth-title');
  const authSubtitle = document.getElementById('auth-subtitle');
  const nameWrapper = document.getElementById('name-field-wrapper');
  const loginOptions = document.getElementById('login-options');
  const clearEmailBtn = document.getElementById('clear-email');
  const togglePasswordBtn = document.getElementById('toggle-password');
  const eyeIcon = document.getElementById('eye-icon');

  function updateButtonState() {
    const valid = emailInput.value.trim().length > 3 && passwordInput.value.trim().length >= 4;
    submitBtn.disabled = !valid;
    if (valid) {
      submitBtn.classList.remove('bg-[#252c42]', 'text-slate-400');
      submitBtn.classList.add('bg-[#5b46f6]', 'hover:bg-[#6c5ce7]', 'text-white', 'shadow-lg', 'shadow-[#5b46f6]/30');
    } else {
      submitBtn.classList.add('bg-[#252c42]', 'text-slate-400');
      submitBtn.classList.remove('bg-[#5b46f6]', 'hover:bg-[#6c5ce7]', 'text-white', 'shadow-lg', 'shadow-[#5b46f6]/30');
    }
  }

  emailInput.addEventListener('input', updateButtonState);
  passwordInput.addEventListener('input', updateButtonState);

  clearEmailBtn.addEventListener('click', () => {
    emailInput.value = '';
    updateButtonState();
    emailInput.focus();
  });

  togglePasswordBtn.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    eyeIcon.className = isHidden ? 'fa-regular fa-eye' : 'fa-regular fa-eye-slash';
  });

  switchModeBtn.addEventListener('click', () => {
    isSignup = !isSignup;
    authTitle.textContent = isSignup ? 'Create account' : 'Welcome back!';
    authSubtitle.textContent = isSignup ? 'Start trading with Northstar today' : 'Please sign in to continue';
    submitBtn.textContent = isSignup ? 'Create account' : 'Sign in';
    switchModeBtn.textContent = isSignup ? 'I already have an account' : 'I don’t have an account yet';
    nameWrapper.classList.toggle('hidden', !isSignup);
    loginOptions.classList.toggle('hidden', isSignup);
  });

  authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const existing = loadUserData();

    if (!existing || existing.email !== email || isSignup) {
      const displayName = (isSignup && fullnameInput.value.trim())
        ? fullnameInput.value.trim()
        : email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ');
      saveUserData(getDefaultUser(email, displayName));
    }

    sessionStorage.setItem('northstar_logged_in', 'true');
    window.location.href = 'dashboard.html';
  });
}

// ==========================================
// 2. AUTHENTICATED PAGES CONTROLLER
// ==========================================
let user = loadUserData();
if (!authForm) {
  if (!user) {
    user = getDefaultUser('trader@northstar.trade', 'John Doe');
    saveUserData(user);
  }

  document.querySelectorAll('#logout-btn, #logout-btn-mobile').forEach(btn => {
    btn.addEventListener('click', () => {
      sessionStorage.removeItem('northstar_logged_in');
      window.location.href = 'index.html';
    });
  });

  const assetSelectEl = document.getElementById('modal-asset');
  if (assetSelectEl) {
    const categories = ['Crypto', 'Stocks', 'Shares'];
    assetSelectEl.innerHTML = categories.map(cat => {
      const items = MARKET_ASSETS.filter(a => a.category === cat);
      const opts = items.map(a =>
        `<option value="${a.symbol}">${a.name} (${a.symbol}) — $${a.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</option>`
      ).join('');
      return `<optgroup label="${cat}">${opts}</optgroup>`;
    }).join('');
  }

  let currentTradeAction = 'Buy';

  window.openActionModal = function(action, preselectedSymbol = null) {
    currentTradeAction = action;
    const modal = document.getElementById('action-modal');
    if (!modal) return;

    document.getElementById('modal-title').textContent = `${action} Crypto / Stocks / Shares`;
    document.getElementById('modal-error').classList.add('hidden');
    document.getElementById('modal-amount').value = '';
    if (preselectedSymbol && assetSelectEl) {
      assetSelectEl.value = preselectedSymbol;
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  window.quickBuyAsset = function(symbol) {
    openActionModal('Buy', symbol);
  };

  window.closeActionModal = function() {
    const modal = document.getElementById('action-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };

  const actionForm = document.getElementById('action-form');
  if (actionForm) {
    actionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = parseFloat(document.getElementById('modal-amount').value);
      const symbol = assetSelectEl.value;
      const errorEl = document.getElementById('modal-error');

      if (isNaN(amount) || amount <= 0) {
        errorEl.textContent = 'Please enter a valid amount.';
        errorEl.classList.remove('hidden');
        return;
      }

      const asset = MARKET_ASSETS.find(a => a.symbol === symbol);

      if (currentTradeAction === 'Buy') {
        if (amount > user.cashBalance) {
          errorEl.textContent = 'Insufficient cash balance to complete purchase.';
          errorEl.classList.remove('hidden');
          return;
        }
        const qtyBought = amount / asset.price;
        user.cashBalance -= amount;
        user.holdings[symbol] = (user.holdings[symbol] || 0) + qtyBought;
        user.history.push({
          type: `Buy (${asset.category})`,
          asset: symbol,
          amount,
          date: new Date().toLocaleDateString(),
          status: 'Completed'
        });
      } else if (currentTradeAction === 'Sell') {
        const currentQty = user.holdings[symbol] || 0;
        const currentUsdVal = currentQty * asset.price;
        if (amount > currentUsdVal) {
          errorEl.textContent = `Insufficient ${asset.symbol} balance ($${currentUsdVal.toFixed(2)} available).`;
          errorEl.classList.remove('hidden');
          return;
        }
        const qtySold = amount / asset.price;
        user.holdings[symbol] = currentQty - qtySold;
        user.cashBalance += amount;
        user.history.push({
          type: `Sell (${asset.category})`,
          asset: symbol,
          amount,
          date: new Date().toLocaleDateString(),
          status: 'Completed'
        });
      }

      saveUserData(user);
      closeActionModal();
      refreshActivePage();
    });
  }

  // DASHBOARD PAGE (dashboard.html)
  let activeCategory = 'All';
  let heroChart = null;
  let candleData = [];
  let activeCandleSymbol = 'SPY';

  function getCandleBasePrice(symbol) {
    if (symbol === 'SPY') return 773.88;
    const found = MARKET_ASSETS.find(a => a.symbol === symbol);
    return found ? found.price : 100;
  }

  function buildCandles(symbol, count = 16) {
    const base = getCandleBasePrice(symbol);
    const step = base > 1000 ? base * 0.0015 : base > 10 ? base * 0.002 : 0.006;
    let p = base * 0.9992;
    const times = [
      '10:02', '10:03', '10:04', '10:05', '10:06', '10:07', '10:08', '10:09',
      '10:10', '10:11', '10:12', '10:13', '10:14', '10:15', '10:16', '10:17'
    ];
    const out = [];
    for (let i = 0; i < count; i++) {
      const open = p;
      const move = (Math.sin(i * 1.4) * 0.6 + (Math.random() - 0.48)) * step;
      const close = Math.max(0.01, open + move);
      const high = Math.max(open, close) + Math.random() * step * 0.85;
      const low = Math.max(0.01, Math.min(open, close) - Math.random() * step * 0.9);
      out.push({ time: times[i % times.length], open, high, low, close });
      p = close;
    }
    out[out.length - 1].close = base;
    out[out.length - 1].high = Math.max(out[out.length - 1].high, base);
    out[out.length - 1].low = Math.min(out[out.length - 1].low, base);
    return out;
  }

  function drawCandles() {
    const canvas = document.getElementById('candlestickCanvas');
    if (!canvas || !candleData.length) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, rect.width);
    const h = Math.max(220, rect.height);

    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);

    ctx.fillStyle = '#080a12';
    ctx.fillRect(0, 0, w, h);

    const axisW = 54;
    const axisH = 22;
    const plotW = w - axisW;
    const plotH = h - axisH;

    let minP = Infinity;
    let maxP = -Infinity;
    candleData.forEach(c => {
      if (c.low < minP) minP = c.low;
      if (c.high > maxP) maxP = c.high;
    });
    const pad = (maxP - minP) * 0.12 || 0.05;
    minP -= pad;
    maxP += pad;

    const toY = p => plotH - ((p - minP) / (maxP - minP)) * plotH;
    const slotW = plotW / candleData.length;
    const bodyW = Math.max(5, Math.min(18, slotW * 0.55));

    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    for (let i = 0; i <= 7; i++) {
      const pVal = minP + (i / 7) * (maxP - minP);
      const y = toY(pVal);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(plotW, y);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.fillText(pVal.toFixed(2), plotW + 6, y);
    }

    candleData.forEach((c, idx) => {
      const cx = idx * slotW + slotW / 2;
      const yOpen = toY(c.open);
      const yClose = toY(c.close);
      const yHigh = toY(c.high);
      const yLow = toY(c.low);
      const bull = c.close >= c.open;
      const col = bull ? '#10b981' : '#f43f5e';

      ctx.strokeStyle = col;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, yHigh);
      ctx.lineTo(cx, yLow);
      ctx.stroke();

      ctx.fillStyle = col;
      ctx.fillRect(cx - bodyW / 2, Math.min(yOpen, yClose), bodyW, Math.max(2, Math.abs(yClose - yOpen)));

      if (idx % 4 === 0 || idx === candleData.length - 1) {
        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'center';
        ctx.fillText(c.time, cx, plotH + axisH / 2 + 2);
        ctx.textAlign = 'left';
      }
    });

    const last = candleData[candleData.length - 1];
    const lastY = toY(last.close);
    const lastBull = last.close >= last.open;
    ctx.fillStyle = lastBull ? '#10b981' : '#f43f5e';
    ctx.fillRect(plotW + 2, lastY - 9, axisW - 4, 18);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.fillText(last.close.toFixed(2), plotW + 6, lastY);

    const ohlcEl = document.getElementById('ohlc-text');
    if (ohlcEl) {
      const diff = last.close - last.open;
      const pct = Math.abs((diff / last.open) * 100).toFixed(2);
      const sign = diff >= 0 ? '+' : '';
      ohlcEl.textContent = `At close: ${last.close.toFixed(2)} ${sign}${diff.toFixed(2)} (${pct}%)`;
    }

    ctx.restore();
  }

  function renderDashboardPage() {
    const totalBalanceEl = document.getElementById('total-balance');
    if (!totalBalanceEl) return;

    const formattedName = user.name.replace(/\b\w/g, c => c.toUpperCase());
    document.getElementById('user-greeting').textContent = `Hello, ${formattedName}`;
    const initials = formattedName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'NS';
    document.getElementById('user-initials').textContent = initials;

    const totalVal = calculateTotalPortfolio(user);
    totalBalanceEl.textContent = '$' + totalVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('cash-balance').textContent = '$' + user.cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const watchlistContainer = document.getElementById('watchlist-items');
    const filtered = activeCategory === 'All'
      ? MARKET_ASSETS
      : MARKET_ASSETS.filter(a => a.category === activeCategory);

    watchlistContainer.innerHTML = filtered.map(asset => {
      const isNegative = asset.change.startsWith('-');
      const heldQty = user.holdings[asset.symbol] || 0;
      const unitLabel = asset.category === 'Crypto' ? 'coins' : 'sh';
      return `
        <div onclick="quickBuyAsset('${asset.symbol}')" class="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-white/5 cursor-pointer transition">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full ${asset.color} flex items-center justify-center font-bold text-[11px] shrink-0">${asset.icon}</div>
            <div>
              <div class="flex items-center gap-1.5">
                <p class="text-sm font-medium text-white">${asset.name}</p>
                <span class="text-[10px] px-1.5 py-0.2 rounded bg-white/5 text-slate-400">${asset.category}</span>
              </div>
              <p class="text-xs text-slate-400">${asset.symbol}${heldQty > 0 ? ` • ${heldQty.toFixed(4)} ${unitLabel}` : ''}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-sm font-semibold text-white">$${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
            <p class="text-xs ${isNegative ? 'text-rose-400' : 'text-emerald-400'}">${asset.change}</p>
          </div>
        </div>
      `;
    }).join('');

    const historyBody = document.getElementById('history-table-body');
    historyBody.innerHTML = user.history.slice().reverse().map(item => `
      <tr>
        <td class="py-3 font-medium text-white">${item.type}</td>
        <td class="py-3 text-slate-300">${item.asset}</td>
        <td class="py-3 font-medium text-white">$${Number(item.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        <td class="py-3 text-slate-400">${item.date}</td>
        <td class="py-3 text-right">
          <span class="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px]">${item.status}</span>
        </td>
      </tr>
    `).join('');
  }

  function initDashboardCharts() {
    const heroCanvas = document.getElementById('heroSparkline');
    if (heroCanvas) {
      const total = calculateTotalPortfolio(user);
      const heroCtx = heroCanvas.getContext('2d');
      const g = heroCtx.createLinearGradient(0, 0, 0, 100);
      g.addColorStop(0, 'rgba(108, 92, 231, 0.45)');
      g.addColorStop(1, 'rgba(108, 92, 231, 0.0)');

      heroChart = new Chart(heroCtx, {
        type: 'line',
        data: {
          labels: Array.from({ length: 16 }, (_, i) => i),
          datasets: [{
            data: [0.75, 0.78, 0.76, 0.81, 0.80, 0.84, 0.87, 0.85, 0.89, 0.91, 0.90, 0.94, 0.96, 0.95, 0.98, 1].map(m => +(total * m).toFixed(2)),
            borderColor: '#7c69ef',
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.35,
            fill: true,
            backgroundColor: g
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { enabled: false } },
          scales: { x: { display: false }, y: { display: false } }
        }
      });
    }

    const symSelect = document.getElementById('candle-symbol-select');
    if (symSelect) {
      const ordered = [
        ...MARKET_ASSETS.filter(a => a.symbol === 'SPY'),
        ...MARKET_ASSETS.filter(a => a.symbol !== 'SPY')
      ];
      symSelect.innerHTML = ordered.map(a => `<option value="${a.symbol}">${a.symbol}</option>`).join('');
      symSelect.value = activeCandleSymbol;
      symSelect.addEventListener('change', (e) => {
        activeCandleSymbol = e.target.value;
        candleData = buildCandles(activeCandleSymbol, 16);
        drawCandles();
      });
    }

    if (document.getElementById('candlestickCanvas')) {
      candleData = buildCandles(activeCandleSymbol, 16);
      drawCandles();
      window.addEventListener('resize', drawCandles);
    }

    document.querySelectorAll('.tf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tf-btn').forEach(b => {
          b.classList.remove('active', 'bg-[#5b46f6]', 'text-white', 'font-medium');
          b.classList.add('text-slate-400');
        });
        btn.classList.add('active', 'bg-[#5b46f6]', 'text-white', 'font-medium');
        btn.classList.remove('text-slate-400');
        candleData = buildCandles(activeCandleSymbol, 16);
        drawCandles();
      });
    });

    document.querySelectorAll('.cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => {
          b.classList.remove('bg-[#5b46f6]', 'text-white', 'font-medium');
          b.classList.add('text-slate-400');
        });
        btn.classList.add('bg-[#5b46f6]', 'text-white', 'font-medium');
        btn.classList.remove('text-slate-400');
        activeCategory = btn.dataset.category;
        renderDashboardPage();
      });
    });
  }

  // PORTFOLIO PAGE (portfolio.html)
  let allocationChart = null;

  function renderPortfolioPage() {
    const netWorthEl = document.getElementById('pf-net-worth');
    if (!netWorthEl) return;

    const invested = calculateInvestedValue(user);
    const netWorth = user.cashBalance + invested;
    const fmt = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    netWorthEl.textContent = fmt(netWorth);
    document.getElementById('pf-cash').textContent = fmt(user.cashBalance);
    document.getElementById('pf-invested').textContent = fmt(invested);
    const sidebarCash = document.getElementById('sidebar-cash');
    if (sidebarCash) sidebarCash.textContent = fmt(user.cashBalance);

    const tbody = document.getElementById('holdings-table-body');
    const heldAssets = MARKET_ASSETS.filter(a => (user.holdings[a.symbol] || 0) > 0);

    if (heldAssets.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-slate-400">No active positions yet. Buy Crypto, Stocks, or Shares to get started.</td></tr>`;
    } else {
      tbody.innerHTML = heldAssets.map(a => {
        const qty = user.holdings[a.symbol];
        const val = qty * a.price;
        return `
          <tr>
            <td class="py-3 font-medium text-white">${a.name} (${a.symbol})</td>
            <td class="py-3 text-slate-400">${a.category}</td>
            <td class="py-3">${qty.toFixed(6)}</td>
            <td class="py-3">${fmt(a.price)}</td>
            <td class="py-3 font-semibold text-white">${fmt(val)}</td>
            <td class="py-3 text-right space-x-2">
              <button type="button" onclick="openActionModal('Buy', '${a.symbol}')" class="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25">Buy</button>
              <button type="button" onclick="openActionModal('Sell', '${a.symbol}')" class="px-2.5 py-1 rounded bg-rose-500/15 text-rose-400 hover:bg-rose-500/25">Sell</button>
            </td>
          </tr>
        `;
      }).join('');
    }

    const allocCanvas = document.getElementById('allocationChart');
    if (allocCanvas) {
      let cryptoTotal = 0, stocksTotal = 0, sharesTotal = 0;
      MARKET_ASSETS.forEach(a => {
        const v = (user.holdings[a.symbol] || 0) * a.price;
        if (a.category === 'Crypto') cryptoTotal += v;
        else if (a.category === 'Stocks') stocksTotal += v;
        else if (a.category === 'Shares') sharesTotal += v;
      });

      if (allocationChart) allocationChart.destroy();
      allocationChart = new Chart(allocCanvas.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: ['Cash', 'Crypto', 'Stocks', 'Shares'],
          datasets: [{
            data: [user.cashBalance, cryptoTotal, stocksTotal, sharesTotal],
            backgroundColor: ['#5b46f6', '#f59e0b', '#10b981', '#38bdf8'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } }
        }
      });
    }
  }

  // MARKET PAGE (market.html)
  let marketCategory = 'All';
  let marketQuery = '';

  function renderMarketPage() {
    const tbody = document.getElementById('full-market-tbody');
    if (!tbody) return;

    const cashEl = document.getElementById('market-cash');
    if (cashEl) {
      cashEl.textContent = '$' + user.cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    const list = MARKET_ASSETS.filter(a => {
      const matchesCat = marketCategory === 'All' || a.category === marketCategory;
      const q = marketQuery.trim().toLowerCase();
      const matchesQuery = !q || a.name.toLowerCase().includes(q) || a.symbol.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    tbody.innerHTML = list.map(a => {
      const isNegative = a.change.startsWith('-');
      const qty = user.holdings[a.symbol] || 0;
      return `
        <tr>
          <td class="py-3.5">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full ${a.color} flex items-center justify-center font-bold text-[10px]">${a.icon}</div>
              <div>
                <p class="font-medium text-white">${a.name}</p>
                <p class="text-[11px] text-slate-400">${a.symbol}</p>
              </div>
            </div>
          </td>
          <td class="py-3.5 text-slate-400">${a.category}</td>
          <td class="py-3.5 font-semibold text-white">$${a.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
          <td class="py-3.5 ${isNegative ? 'text-rose-400' : 'text-emerald-400'} font-medium">${a.change}</td>
          <td class="py-3.5 text-slate-300">${qty > 0 ? qty.toFixed(4) : '—'}</td>
          <td class="py-3.5 text-right">
            <button type="button" onclick="openActionModal('Buy', '${a.symbol}')" class="glow-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-white">
              Buy
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  const searchInput = document.getElementById('market-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      marketQuery = e.target.value;
      renderMarketPage();
    });
  }

  document.querySelectorAll('.mkt-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mkt-filter').forEach(b => {
        b.classList.remove('bg-[#5b46f6]', 'text-white', 'font-medium');
        b.classList.add('bg-[#121626]', 'border', 'border-[#1d243b]', 'text-slate-300');
      });
      btn.classList.add('bg-[#5b46f6]', 'text-white', 'font-medium');
      btn.classList.remove('bg-[#121626]', 'border', 'border-[#1d243b]', 'text-slate-300');
      marketCategory = btn.dataset.cat;
      renderMarketPage();
    });
  });

  // DEPOSIT & WITHDRAW PAGES (deposit.html & withdraw.html)
  const pageCashEl = document.getElementById('page-cash-balance');
  function syncCashDisplay() {
    if (pageCashEl) {
      pageCashEl.textContent = '$' + user.cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
  }
  syncCashDisplay();

  const depositForm = document.getElementById('deposit-page-form');
  if (depositForm) {
    const depMethod = document.getElementById('deposit-method');
    const depBox = document.getElementById('deposit-method-box');

    function renderDepositBox() {
      const m = depMethod.value;
      if (m === 'USDT (TRC20)') {
        depBox.innerHTML = `
          <div class="flex items-center justify-between mb-1.5">
            <p class="text-slate-400">Send USDT (TRC20 / Tron Network) to:</p>
            <button type="button" onclick="navigator.clipboard.writeText('${TRON_USDT_ADDRESS}'); this.textContent='Copied!'; setTimeout(() => this.textContent='Copy', 2000);" class="px-2 py-0.5 rounded bg-[#5b46f6]/20 border border-[#5b46f6]/40 text-[#9888ff] hover:text-white text-[11px] font-medium">Copy</button>
          </div>
          <p class="font-mono text-xs text-indigo-300 break-all bg-[#121626] p-2.5 rounded border border-[#1d243b] select-all">${TRON_USDT_ADDRESS}</p>
          <p class="text-[11px] text-amber-400/90 mt-1.5">Only send USDT via the TRON (TRC20) network.</p>
        `;
      } else if (m === 'Bank Transfer') {
        depBox.innerHTML = `
          <p class="text-slate-400">Transfer to Northstar Virtual Account:</p>
          <p class="font-semibold text-white">Bank: Northstar Clearing Bank</p>
          <p class="font-semibold text-white">Account Number: 8829104421</p>
        `;
      } else if (m === 'Bitcoin (BTC)') {
        depBox.innerHTML = `
          <p class="text-slate-400">Send BTC to:</p>
          <p class="font-mono text-xs text-amber-300 break-all bg-[#121626] p-2.5 rounded border border-[#1d243b]">bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</p>
        `;
      } else {
        depBox.innerHTML = `
          <label class="block text-slate-400 mb-1">Account / Card / Wallet Reference</label>
          <input type="text" id="dep-ref" placeholder="Enter reference details" required class="w-full px-3 py-2 rounded bg-[#121626] border border-[#1d243b] text-white focus:outline-none" />
        `;
      }
    }

    depMethod.addEventListener('change', renderDepositBox);
    renderDepositBox();

    depositForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = parseFloat(document.getElementById('deposit-amount').value);
      const errEl = document.getElementById('deposit-error');
      const okEl = document.getElementById('deposit-success');
      errEl.classList.add('hidden');
      okEl.classList.add('hidden');

      if (isNaN(amount) || amount <= 0) {
        errEl.textContent = 'Enter a valid deposit amount.';
        errEl.classList.remove('hidden');
        return;
      }

      user.cashBalance += amount;
      user.history.push({
        type: `Deposit (${depMethod.value})`,
        asset: 'USD',
        amount,
        date: new Date().toLocaleDateString(),
        status: 'Completed'
      });
      saveUserData(user);
      syncCashDisplay();
      depositForm.reset();
      renderDepositBox();
      okEl.textContent = `Deposited $${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} via ${depMethod.value}.`;
      okEl.classList.remove('hidden');
    });
  }

  const withdrawForm = document.getElementById('withdraw-page-form');
  if (withdrawForm) {
    const wdMethod = document.getElementById('withdraw-method');
    const wdBox = document.getElementById('withdraw-method-box');

    function renderWithdrawBox() {
      const m = wdMethod.value;
      const placeholderMap = {
        'Bank Transfer': 'e.g., GTBank - 0123456789',
        'USDT (TRC20)': 'Paste destination TRC20 wallet address',
        'Debit / Credit Card': '4532 •••• •••• 8891',
        'Bitcoin (BTC)': 'Paste destination BTC address',
        'Mobile Money': 'Enter mobile wallet ID or phone number'
      };
      wdBox.innerHTML = `
        <label class="block text-slate-400 mb-1">Destination (${m})</label>
        <input type="text" id="wd-dest" placeholder="${placeholderMap[m] || 'Enter destination'}" required class="w-full px-3 py-2 rounded bg-[#121626] border border-[#1d243b] text-white focus:outline-none" />
      `;
    }

    wdMethod.addEventListener('change', renderWithdrawBox);
    renderWithdrawBox();

    withdrawForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = parseFloat(document.getElementById('withdraw-amount').value);
      const dest = document.getElementById('wd-dest').value.trim();
      const errEl = document.getElementById('withdraw-error');
      const okEl = document.getElementById('withdraw-success');
      errEl.classList.add('hidden');
      okEl.classList.add('hidden');

      if (isNaN(amount) || amount <= 0) {
        errEl.textContent = 'Enter a valid withdrawal amount.';
        errEl.classList.remove('hidden');
        return;
      }
      if (amount > user.cashBalance) {
        errEl.textContent = 'Insufficient available cash balance.';
        errEl.classList.remove('hidden');
        return;
      }

      user.cashBalance -= amount;
      user.history.push({
        type: `Withdraw (${wdMethod.value}${dest ? ' → ' + dest : ''})`,
        asset: 'USD',
        amount,
        date: new Date().toLocaleDateString(),
        status: 'Processing'
      });
      saveUserData(user);
      syncCashDisplay();
      withdrawForm.reset();
      renderWithdrawBox();
      okEl.textContent = `Withdrawal of $${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} via ${wdMethod.value} submitted.`;
      okEl.classList.remove('hidden');
    });
  }

  // SETTINGS PAGE (settings.html)
  const profileForm = document.getElementById('profile-form');
  if (profileForm) {
    const nameInput = document.getElementById('settings-name');
    const emailInput = document.getElementById('settings-email');
    const sidebarEmail = document.getElementById('settings-sidebar-email');
    const savedMsg = document.getElementById('profile-saved-msg');

    nameInput.value = user.name;
    emailInput.value = user.email;
    if (sidebarEmail) sidebarEmail.textContent = user.email;

    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      user.name = nameInput.value.trim() || user.name;
      user.email = emailInput.value.trim() || user.email;
      saveUserData(user);
      if (sidebarEmail) sidebarEmail.textContent = user.email;
      savedMsg.classList.remove('hidden');
      setTimeout(() => savedMsg.classList.add('hidden'), 2500);
    });

    const copyBtn = document.getElementById('copy-settings-addr');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(TRON_USDT_ADDRESS);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = 'Copy Address'), 2000);
      });
    }

    const resetBtn = document.getElementById('reset-demo-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        user = getDefaultUser(user.email, user.name);
        saveUserData(user);
        alert('Account balance and holdings have been reset.');
      });
    }
  }

  function refreshActivePage() {
    renderDashboardPage();
    renderPortfolioPage();
    renderMarketPage();
    syncCashDisplay();
  }

  refreshActivePage();
  initDashboardCharts();
}
