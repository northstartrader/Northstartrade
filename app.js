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

  // US Tech & Blue-Chip Stocks
  { symbol: 'AAPL', name: 'Apple Inc.', category: 'Stocks', price: 228.50, change: '+1.1%', color: 'bg-zinc-500/20 text-zinc-200', icon: 'AAPL' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', category: 'Stocks', price: 138.20, change: '+4.6%', color: 'bg-emerald-500/20 text-emerald-400', icon: 'NVDA' },
  { symbol: 'TSLA', name: 'Tesla Inc.', category: 'Stocks', price: 254.10, change: '-1.9%', color: 'bg-red-500/20 text-red-400', icon: 'TSLA' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', category: 'Stocks', price: 429.80, change: '+0.8%', color: 'bg-sky-500/20 text-sky-400', icon: 'MSFT' },
  { symbol: 'AMZN', name: 'Amazon.com', category: 'Stocks', price: 198.40, change: '+1.5%', color: 'bg-orange-500/20 text-orange-400', icon: 'AMZN' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', category: 'Stocks', price: 176.90, change: '+0.9%', color: 'bg-blue-500/20 text-blue-400', icon: 'GOOG' },
  { symbol: 'META', name: 'Meta Platforms', category: 'Stocks', price: 582.30, change: '+2.2%', color: 'bg-indigo-500/20 text-indigo-400', icon: 'META' },

  // Index ETFs & Global Shares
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

// ==========================================
// 1. LOGIN & SIGNUP PAGE LOGIC (index.html)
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
// 2. DASHBOARD LOGIC (dashboard.html)
// ==========================================
const totalBalanceEl = document.getElementById('total-balance');
if (totalBalanceEl) {
  let user = loadUserData();
  if (!user) {
    user = getDefaultUser('trader@northstar.trade', 'John Doe');
    saveUserData(user);
  }

  let currentAction = 'Deposit';
  let activeCategory = 'All';
  let mainChart = null;
  let heroChart = null;

  function calculateTotalPortfolio() {
    let investedValue = 0;
    MARKET_ASSETS.forEach(asset => {
      const qty = user.holdings[asset.symbol] || 0;
      investedValue += qty * asset.price;
    });
    return user.cashBalance + investedValue;
  }

  function populateAssetDropdown() {
    const selectEl = document.getElementById('modal-asset');
    if (!selectEl) return;

    const categories = ['Crypto', 'Stocks', 'Shares'];
    selectEl.innerHTML = categories.map(cat => {
      const items = MARKET_ASSETS.filter(a => a.category === cat);
      const optionsHtml = items.map(a =>
        `<option value="${a.symbol}">${a.name} (${a.symbol}) — $${a.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</option>`
      ).join('');
      return `<optgroup label="${cat}">${optionsHtml}</optgroup>`;
    }).join('');
  }

  function renderWatchlist() {
    const watchlistContainer = document.getElementById('watchlist-items');
    const filteredAssets = activeCategory === 'All'
      ? MARKET_ASSETS
      : MARKET_ASSETS.filter(a => a.category === activeCategory);

    watchlistContainer.innerHTML = filteredAssets.map(asset => {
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
  }

  function renderDashboard() {
    const formattedName = user.name.replace(/\b\w/g, c => c.toUpperCase());
    document.getElementById('user-greeting').textContent = `Hello, ${formattedName}`;
    const initials = formattedName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'NS';
    document.getElementById('user-initials').textContent = initials;

    const totalVal = calculateTotalPortfolio();
    totalBalanceEl.textContent = '$' + totalVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('cash-balance').textContent = '$' + user.cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    renderWatchlist();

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

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(b => {
        b.classList.remove('bg-[#5b46f6]', 'text-white', 'font-medium');
        b.classList.add('text-slate-400');
      });
      btn.classList.add('bg-[#5b46f6]', 'text-white', 'font-medium');
      btn.classList.remove('text-slate-400');

      activeCategory = btn.dataset.category;
      renderWatchlist();
    });
  });

  function createPurpleGradient(ctx, height) {
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(108, 92, 231, 0.45)');
    gradient.addColorStop(1, 'rgba(108, 92, 231, 0.0)');
    return gradient;
  }

  function initCharts() {
    const total = calculateTotalPortfolio();

    const heroCtx = document.getElementById('heroSparkline').getContext('2d');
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
          backgroundColor: createPurpleGradient(heroCtx, 100)
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } }
      }
    });

    const mainCtx = document.getElementById('mainPortfolioChart').getContext('2d');
    const getSeries = (mults) => mults.map(m => +(total * m).toFixed(2));

    const ranges = {
      '1D': [0.96, 0.97, 0.965, 0.98, 0.985, 0.99, 0.995, 1],
      '1W': [0.89, 0.91, 0.90, 0.94, 0.96, 0.95, 0.98, 1],
      '1M': [0.68, 0.72, 0.70, 0.76, 0.79, 0.77, 0.82, 0.85, 0.84, 0.89, 0.93, 0.91, 0.96, 0.98, 1],
      '1Y': [0.35, 0.42, 0.50, 0.48, 0.60, 0.70, 0.68, 0.80, 0.88, 0.93, 0.97, 1],
      'ALL': [0.15, 0.28, 0.42, 0.38, 0.62, 0.80, 0.92, 1]
    };

    mainChart = new Chart(mainCtx, {
      type: 'line',
      data: {
        labels: ranges['1M'].map((_, i) => `Day ${i + 1}`),
        datasets: [{
          label: 'Portfolio ($)',
          data: getSeries(ranges['1M']),
          borderColor: '#7c69ef',
          borderWidth: 2.5,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: '#ffffff',
          tension: 0.3,
          fill: true,
          backgroundColor: createPurpleGradient(mainCtx, 260)
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#161b2e',
            titleColor: '#94a3b8',
            bodyColor: '#ffffff',
            borderColor: '#2a3454',
            borderWidth: 1,
            displayColors: false
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 11 } } },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.04)' },
            ticks: { color: '#64748b', font: { size: 11 }, callback: v => '$' + v.toLocaleString() }
          }
        }
      }
    });

    document.querySelectorAll('.tf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tf-btn').forEach(b => {
          b.classList.remove('active', 'bg-[#5b46f6]', 'text-white', 'font-medium');
          b.classList.add('text-slate-400');
        });
        btn.classList.add('active', 'bg-[#5b46f6]', 'text-white', 'font-medium');
        btn.classList.remove('text-slate-400');

        const r = btn.dataset.range;
        const freshTotal = calculateTotalPortfolio();
        mainChart.data.labels = ranges[r].map((_, i) => `${r} ${i + 1}`);
        mainChart.data.datasets[0].data = ranges[r].map(m => +(freshTotal * m).toFixed(2));
        mainChart.update();
      });
    });
  }

  // ==========================================
  // MODAL CONTROLS & PAYMENT METHODS
  // ==========================================
  const paymentMethodSelect = document.getElementById('modal-payment-method');
  const paymentDetailsBox = document.getElementById('payment-details-box');

  function updatePaymentDetailsUI() {
    const method = paymentMethodSelect.value;

    if (currentAction === 'Deposit') {
      if (method === 'USDT (TRC20)') {
        paymentDetailsBox.innerHTML = `
          <div class="flex items-center justify-between mb-1.5">
            <p class="text-slate-400">Send USDT (TRC20 / Tron Network) to:</p>
            <button
              type="button"
              onclick="navigator.clipboard.writeText('${TRON_USDT_ADDRESS}'); this.textContent='Copied!'; setTimeout(() => this.textContent='Copy', 2000);"
              class="px-2 py-0.5 rounded bg-[#5b46f6]/20 border border-[#5b46f6]/40 text-[#9888ff] hover:text-white text-[11px] font-medium transition"
            >
              Copy
            </button>
          </div>
          <p class="font-mono text-xs text-indigo-300 break-all bg-[#121626] p-2.5 rounded border border-[#1d243b] select-all">${TRON_USDT_ADDRESS}</p>
          <p class="text-[11px] text-amber-400/90 mt-1.5">Only send USDT via the TRON (TRC20) network.</p>
        `;
      } else if (method === 'Bank Transfer') {
        paymentDetailsBox.innerHTML = `
          <p class="text-slate-400">Transfer funds to your Northstar Virtual Account:</p>
          <p class="font-semibold text-white">Bank: Northstar Clearing Bank</p>
          <p class="font-semibold text-white">Account Number: 8829104421</p>
          <p class="text-[11px] text-emerald-400">Instant confirmation after transfer.</p>
        `;
      } else if (method === 'Debit / Credit Card') {
        paymentDetailsBox.innerHTML = `
          <label class="block text-slate-400 mb-1">Card Number</label>
          <input type="text" id="payment-ref-input" placeholder="4532 •••• •••• 8891" required class="w-full px-3 py-2 rounded bg-[#121626] border border-[#1d243b] text-white focus:outline-none" />
        `;
      } else if (method === 'Bitcoin (BTC)') {
        paymentDetailsBox.innerHTML = `
          <p class="text-slate-400">Send BTC to this deposit address:</p>
          <p class="font-mono text-[11px] text-amber-300 break-all bg-[#121626] p-2 rounded border border-[#1d243b]">bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</p>
        `;
      } else {
        paymentDetailsBox.innerHTML = `
          <label class="block text-slate-400 mb-1">Mobile Wallet / Phone Number</label>
          <input type="text" id="payment-ref-input" placeholder="+234 800 000 0000" required class="w-full px-3 py-2 rounded bg-[#121626] border border-[#1d243b] text-white focus:outline-none" />
        `;
      }
    } else if (currentAction === 'Withdraw') {
      if (method === 'Bank Transfer') {
        paymentDetailsBox.innerHTML = `
          <label class="block text-slate-400 mb-1">Bank Name & Account Number</label>
          <input type="text" id="payment-ref-input" placeholder="e.g., GTBank - 0123456789" required class="w-full px-3 py-2 rounded bg-[#121626] border border-[#1d243b] text-white focus:outline-none" />
        `;
      } else if (method === 'Debit / Credit Card') {
        paymentDetailsBox.innerHTML = `
          <label class="block text-slate-400 mb-1">Destination Card Number</label>
          <input type="text" id="payment-ref-input" placeholder="4532 •••• •••• 8891" required class="w-full px-3 py-2 rounded bg-[#121626] border border-[#1d243b] text-white focus:outline-none" />
        `;
      } else if (method === 'USDT (TRC20)' || method === 'Bitcoin (BTC)') {
        paymentDetailsBox.innerHTML = `
          <label class="block text-slate-400 mb-1">Your ${method} Wallet Address</label>
          <input type="text" id="payment-ref-input" placeholder="Paste destination wallet address" required class="w-full px-3 py-2 rounded bg-[#121626] border border-[#1d243b] text-white focus:outline-none" />
        `;
      } else {
        paymentDetailsBox.innerHTML = `
          <label class="block text-slate-400 mb-1">Mobile Money Number / Tag</label>
          <input type="text" id="payment-ref-input" placeholder="Enter wallet ID or phone number" required class="w-full px-3 py-2 rounded bg-[#121626] border border-[#1d243b] text-white focus:outline-none" />
        `;
      }
    }
  }

  paymentMethodSelect.addEventListener('change', updatePaymentDetailsUI);

  window.openActionModal = function(action, preselectedSymbol = null) {
    currentAction = action;
    document.getElementById('modal-error').classList.add('hidden');
    document.getElementById('modal-amount').value = '';

    const isCashAction = (action === 'Deposit' || action === 'Withdraw');
    document.getElementById('modal-title').textContent = isCashAction
      ? `${action} Funds`
      : `${action} Crypto / Stocks / Shares`;

    document.getElementById('asset-select-wrapper').classList.toggle('hidden', isCashAction);
    document.getElementById('payment-method-wrapper').classList.toggle('hidden', !isCashAction);

    if (isCashAction) {
      document.getElementById('method-label').textContent = action === 'Deposit' ? 'Deposit Method' : 'Withdrawal Method';
      updatePaymentDetailsUI();
    } else if (preselectedSymbol) {
      document.getElementById('modal-asset').value = preselectedSymbol;
    }

    const modal = document.getElementById('action-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  window.quickBuyAsset = function(symbol) {
    openActionModal('Buy', symbol);
  };

  window.closeActionModal = function() {
    const modal = document.getElementById('action-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };

  document.getElementById('action-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('modal-amount').value);
    const symbol = document.getElementById('modal-asset').value;
    const method = paymentMethodSelect.value;
    const refInput = document.getElementById('payment-ref-input');
    const errorEl = document.getElementById('modal-error');

    if (isNaN(amount) || amount <= 0) {
      errorEl.textContent = 'Please enter a valid amount.';
      errorEl.classList.remove('hidden');
      return;
    }

    const asset = MARKET_ASSETS.find(a => a.symbol === symbol);

    if (currentAction === 'Deposit') {
      user.cashBalance += amount;
      user.history.push({
        type: `Deposit (${method})`,
        asset: 'USD',
        amount,
        date: new Date().toLocaleDateString(),
        status: 'Completed'
      });
    } else if (currentAction === 'Withdraw') {
      if (amount > user.cashBalance) {
        errorEl.textContent = 'Insufficient available cash balance.';
        errorEl.classList.remove('hidden');
        return;
      }
      const dest = refInput && refInput.value.trim() ? ` → ${refInput.value.trim()}` : '';
      user.cashBalance -= amount;
      user.history.push({
        type: `Withdraw (${method}${dest})`,
        asset: 'USD',
        amount,
        date: new Date().toLocaleDateString(),
        status: 'Processing'
      });
    } else if (currentAction === 'Buy') {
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
    } else if (currentAction === 'Sell') {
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
    renderDashboard();
    closeActionModal();
  });

  window.logoutAndSwitch = function() {
    sessionStorage.removeItem('northstar_logged_in');
    window.location.href = 'index.html';
  };

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', window.logoutAndSwitch);
  }

  populateAssetDropdown();
  renderDashboard();
  initCharts();
}
