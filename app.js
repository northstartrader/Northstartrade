// Northstar — app.js (Supabase JS v2 + Vanilla JS)

const SUPABASE_URL = "https://qjkmrqqjrlzwqmgcmzbh.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY"; // Replace with your Supabase anon/publishable key

const supabaseClient =
  window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const DEMO_STORAGE_KEY = "northstar_demo_state_v1";
const LANG_STORAGE_KEY = "northstar_lang_v1";
const TRANSLATION_CACHE_KEY = "northstar_translation_cache_v1";

const DEPOSIT_CONFIG = {
  network: "TRON (TRC-20)",
  address: "TN5k1CLsXEgerL463wsxS3rXTyQiE5rHnj"
};

// Simple global country list (plain names, easy to read and expand)
const COUNTRIES = [
  "Argentina",
  "Australia",
  "Austria",
  "Belgium",
  "Brazil",
  "Canada",
  "Chile",
  "Colombia",
  "Denmark",
  "Egypt",
  "France",
  "Germany",
  "Ghana",
  "Greece",
  "India",
  "Indonesia",
  "Ireland",
  "Israel",
  "Italy",
  "Japan",
  "Kenya",
  "Malaysia",
  "Mexico",
  "Morocco",
  "Netherlands",
  "New Zealand",
  "Norway",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Rwanda",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sweden",
  "Switzerland",
  "Tanzania",
  "Thailand",
  "Uganda",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Vietnam"
];

// Maps country/region name -> primary language code (ISO 639-1)
const COUNTRY_TO_LANGUAGE = {
  Argentina: "es",
  Australia: "en",
  Austria: "de",
  Belgium: "fr",
  Brazil: "pt",
  Canada: "en",
  Chile: "es",
  Colombia: "es",
  Denmark: "da",
  Egypt: "ar",
  France: "fr",
  Germany: "de",
  Ghana: "en",
  Greece: "el",
  India: "hi",
  Indonesia: "id",
  Ireland: "en",
  Israel: "he",
  Italy: "it",
  Japan: "ja",
  Kenya: "en",
  Malaysia: "ms",
  Mexico: "es",
  Morocco: "ar",
  Netherlands: "nl",
  "New Zealand": "en",
  Norway: "no",
  Peru: "es",
  Philippines: "tl",
  Poland: "pl",
  Portugal: "pt",
  Qatar: "ar",
  Rwanda: "rw",
  "Saudi Arabia": "ar",
  Singapore: "en",
  "South Africa": "en",
  "South Korea": "ko",
  Spain: "es",
  Sweden: "sv",
  Switzerland: "de",
  Tanzania: "sw",
  Thailand: "th",
  Uganda: "en",
  "United Arab Emirates": "ar",
  "United Kingdom": "en",
  "United States": "en",
  Vietnam: "vi"
};

const SUPPORTED_LANGUAGES = {
  en: { label: "English", dir: "ltr" },
  es: { label: "Español", dir: "ltr" },
  fr: { label: "Français", dir: "ltr" },
  de: { label: "Deutsch", dir: "ltr" },
  pt: { label: "Português", dir: "ltr" },
  it: { label: "Italiano", dir: "ltr" },
  ar: { label: "العربية", dir: "rtl" },
  ja: { label: "日本語", dir: "ltr" },
  ko: { label: "한국어", dir: "ltr" },
  hi: { label: "हिन्दी", dir: "ltr" },
  id: { label: "Bahasa Indonesia", dir: "ltr" },
  vi: { label: "Tiếng Việt", dir: "ltr" },
  th: { label: "ไทย", dir: "ltr" },
  nl: { label: "Nederlands", dir: "ltr" },
  pl: { label: "Polski", dir: "ltr" },
  sv: { label: "Svenska", dir: "ltr" },
  no: { label: "Norsk", dir: "ltr" },
  da: { label: "Dansk", dir: "ltr" },
  el: { label: "Ελληνικά", dir: "ltr" },
  he: { label: "עברית", dir: "rtl" },
  tl: { label: "Filipino", dir: "ltr" },
  sw: { label: "Kiswahili", dir: "ltr" },
  rw: { label: "Kinyarwanda", dir: "ltr" },
  ms: { label: "Bahasa Melayu", dir: "ltr" }
};

const UI_TRANSLATIONS = {
  en: {
    signIn: "Sign In",
    signUp: "Create Account",
    signOut: "Sign Out",
    demoAccount: "Open a Demo Account",
    country: "Country / Region",
    language: "Language",
    cashBalance: "Cash Balance",
    saveCountry: "Save Country",
    countrySaved: "Country saved.",
    selectCountryFirst: "Please select a country first.",
    demoUpdated: "Country updated in demo mode.",
    signInAgain: "Please sign in again to save settings.",
    validAmount: "Enter a valid positive amount.",
    validTxHash: "Please enter a valid transaction hash (TXID).",
    depositSubmitted: "Deposit submitted as PENDING. It will be credited after confirmation.",
    demoDepositSuccess: "Added to demo balance."
  },
  es: {
    signIn: "Iniciar sesión",
    signUp: "Crear cuenta",
    signOut: "Cerrar sesión",
    demoAccount: "Abrir cuenta demo",
    country: "País / Región",
    language: "Idioma",
    cashBalance: "Saldo en efectivo",
    saveCountry: "Guardar país",
    countrySaved: "País guardado.",
    selectCountryFirst: "Selecciona un país primero.",
    demoUpdated: "País actualizado en modo demo.",
    signInAgain: "Vuelve a iniciar sesión para guardar la configuración.",
    validAmount: "Ingresa un monto positivo válido.",
    validTxHash: "Ingresa un hash de transacción (TXID) válido.",
    depositSubmitted: "Depósito enviado como PENDIENTE. Se acreditará tras confirmarse.",
    demoDepositSuccess: "Agregado al saldo demo."
  },
  fr: {
    signIn: "Connexion",
    signUp: "Créer un compte",
    signOut: "Déconnexion",
    demoAccount: "Ouvrir un compte démo",
    country: "Pays / Région",
    language: "Langue",
    cashBalance: "Solde en espèces",
    saveCountry: "Enregistrer le pays",
    countrySaved: "Pays enregistré.",
    selectCountryFirst: "Veuillez d'abord choisir un pays.",
    demoUpdated: "Pays mis à jour en mode démo.",
    signInAgain: "Veuillez vous reconnecter pour enregistrer les paramètres.",
    validAmount: "Saisissez un montant positif valide.",
    validTxHash: "Saisissez un identifiant de transaction (TXID) valide.",
    depositSubmitted: "Dépôt envoyé en ATTENTE. Il sera crédité après confirmation.",
    demoDepositSuccess: "Ajouté au solde démo."
  },
  de: {
    signIn: "Anmelden",
    signUp: "Konto erstellen",
    signOut: "Abmelden",
    demoAccount: "Demokonto öffnen",
    country: "Land / Region",
    language: "Sprache",
    cashBalance: "Barguthaben",
    saveCountry: "Land speichern",
    countrySaved: "Land gespeichert.",
    selectCountryFirst: "Bitte wähle zuerst ein Land aus.",
    demoUpdated: "Land im Demomodus aktualisiert.",
    signInAgain: "Bitte melde dich erneut an, um Einstellungen zu speichern.",
    validAmount: "Gib einen gültigen positiven Betrag ein.",
    validTxHash: "Bitte gib einen gültigen Transaktions-Hash (TXID) ein.",
    depositSubmitted: "Einzahlung als AUSSTEHEND gesendet. Gutschrift nach Bestätigung.",
    demoDepositSuccess: "Zum Demoguthaben hinzugefügt."
  },
  pt: {
    signIn: "Entrar",
    signUp: "Criar conta",
    signOut: "Sair",
    demoAccount: "Abrir conta demo",
    country: "País / Região",
    language: "Idioma",
    cashBalance: "Saldo em caixa",
    saveCountry: "Salvar país",
    countrySaved: "País salvo.",
    selectCountryFirst: "Selecione um país primeiro.",
    demoUpdated: "País atualizado no modo demo.",
    signInAgain: "Faça login novamente para salvar as configurações.",
    validAmount: "Insira um valor positivo válido.",
    validTxHash: "Insira um hash de transação (TXID) válido.",
    depositSubmitted: "Depósito enviado como PENDENTE. Será creditado após confirmação.",
    demoDepositSuccess: "Adicionado ao saldo demo."
  },
  ar: {
    signIn: "تسجيل الدخول",
    signUp: "إنشاء حساب",
    signOut: "تسجيل الخروج",
    demoAccount: "فتح حساب تجريبي",
    country: "الدولة / المنطقة",
    language: "اللغة",
    cashBalance: "الرصيد النقدي",
    saveCountry: "حفظ الدولة",
    countrySaved: "تم حفظ الدولة.",
    selectCountryFirst: "يرجى اختيار دولة أولاً.",
    demoUpdated: "تم تحديث الدولة في الوضع التجريبي.",
    signInAgain: "يرجى تسجيل الدخول مرة أخرى لحفظ الإعدادات.",
    validAmount: "أدخل مبلغاً موجباً صحيحاً.",
    validTxHash: "أدخل تجزئة معاملة (TXID) صحيحة.",
    depositSubmitted: "تم إرسال الإيداع كـ قيد الانتظار وسيُضاف بعد التأكيد.",
    demoDepositSuccess: "تمت الإضافة إلى الرصيد التجريبي."
  }
};

// 56 Stocks, Gold/ETFs & Crypto Assets for Market & Trading UI
const MARKET_ASSETS = [
  // Gold & Commodities / ETFs
  { symbol: "GLD", name: "SPDR Gold Shares", category: "Gold & ETFs", price: 245.0 },
  { symbol: "IAU", name: "iShares Gold Trust", category: "Gold & ETFs", price: 49.5 },
  { symbol: "AAAU", name: "Goldman Sachs Physical Gold ETF", category: "Gold & ETFs", price: 25.4 },
  { symbol: "SLV", name: "iShares Silver Trust", category: "Gold & ETFs", price: 28.2 },
  { symbol: "SPY", name: "SPDR S&P 500 ETF Trust", category: "Gold & ETFs", price: 585.0 },
  { symbol: "QQQ", name: "Invesco QQQ Trust", category: "Gold & ETFs", price: 505.0 },
  { symbol: "VOO", name: "Vanguard S&P 500 ETF", category: "Gold & ETFs", price: 535.0 },
  { symbol: "USO", name: "United States Oil Fund", category: "Gold & ETFs", price: 76.0 },

  // Mega-Cap Tech & AI
  { symbol: "TSLA", name: "Tesla, Inc.", category: "Stocks", price: 255.0 },
  { symbol: "AAPL", name: "Apple Inc.", category: "Stocks", price: 235.0 },
  { symbol: "NVDA", name: "NVIDIA Corporation", category: "Stocks", price: 138.0 },
  { symbol: "MSFT", name: "Microsoft Corporation", category: "Stocks", price: 428.0 },
  { symbol: "AMZN", name: "Amazon.com, Inc.", category: "Stocks", price: 205.0 },
  { symbol: "GOOGL", name: "Alphabet Inc.", category: "Stocks", price: 178.0 },
  { symbol: "META", name: "Meta Platforms, Inc.", category: "Stocks", price: 580.0 },
  { symbol: "AMD", name: "Advanced Micro Devices, Inc.", category: "Stocks", price: 155.0 },
  { symbol: "NFLX", name: "Netflix, Inc.", category: "Stocks", price: 710.0 },
  { symbol: "CRM", name: "Salesforce, Inc.", category: "Stocks", price: 295.0 },
  { symbol: "ORCL", name: "Oracle Corporation", category: "Stocks", price: 172.0 },
  { symbol: "ADBE", name: "Adobe Inc.", category: "Stocks", price: 495.0 },
  { symbol: "INTC", name: "Intel Corporation", category: "Stocks", price: 24.0 },
  { symbol: "QCOM", name: "Qualcomm Incorporated", category: "Stocks", price: 170.0 },
  { symbol: "AVGO", name: "Broadcom Inc.", category: "Stocks", price: 175.0 },

  // Consumer, Retail & Mobility
  { symbol: "COST", name: "Costco Wholesale Corporation", category: "Stocks", price: 890.0 },
  { symbol: "WMT", name: "Walmart Inc.", category: "Stocks", price: 84.0 },
  { symbol: "KO", name: "The Coca-Cola Company", category: "Stocks", price: 64.0 },
  { symbol: "PEP", name: "PepsiCo, Inc.", category: "Stocks", price: 172.0 },
  { symbol: "MCD", name: "McDonald's Corporation", category: "Stocks", price: 298.0 },
  { symbol: "NKE", name: "NIKE, Inc.", category: "Stocks", price: 82.0 },
  { symbol: "SBUX", name: "Starbucks Corporation", category: "Stocks", price: 96.0 },
  { symbol: "DIS", name: "The Walt Disney Company", category: "Stocks", price: 102.0 },
  { symbol: "ABNB", name: "Airbnb, Inc.", category: "Stocks", price: 135.0 },
  { symbol: "UBER", name: "Uber Technologies, Inc.", category: "Stocks", price: 74.0 },

  // Finance & Payments
  { symbol: "JPM", name: "JPMorgan Chase & Co.", category: "Stocks", price: 225.0 },
  { symbol: "BAC", name: "Bank of America Corporation", category: "Stocks", price: 42.0 },
  { symbol: "GS", name: "The Goldman Sachs Group, Inc.", category: "Stocks", price: 515.0 },
  { symbol: "MS", name: "Morgan Stanley", category: "Stocks", price: 118.0 },
  { symbol: "V", name: "Visa Inc.", category: "Stocks", price: 292.0 },
  { symbol: "MA", name: "Mastercard Incorporated", category: "Stocks", price: 495.0 },
  { symbol: "AXP", name: "American Express Company", category: "Stocks", price: 270.0 },
  { symbol: "BLK", name: "BlackRock, Inc.", category: "Stocks", price: 940.0 },

  // Healthcare & Energy
  { symbol: "JNJ", name: "Johnson & Johnson", category: "Stocks", price: 160.0 },
  { symbol: "LLY", name: "Eli Lilly and Company", category: "Stocks", price: 880.0 },
  { symbol: "UNH", name: "UnitedHealth Group Incorporated", category: "Stocks", price: 585.0 },
  { symbol: "PFE", name: "Pfizer Inc.", category: "Stocks", price: 28.0 },
  { symbol: "ABBV", name: "AbbVie Inc.", category: "Stocks", price: 192.0 },
  { symbol: "MRK", name: "Merck & Co., Inc.", category: "Stocks", price: 114.0 },
  { symbol: "XOM", name: "Exxon Mobil Corporation", category: "Stocks", price: 120.0 },
  { symbol: "CVX", name: "Chevron Corporation", category: "Stocks", price: 152.0 },

  // Crypto
  { symbol: "BTC", name: "Bitcoin", category: "Crypto", price: 96000.0 },
  { symbol: "ETH", name: "Ethereum", category: "Crypto", price: 3500.0 },
  { symbol: "SOL", name: "Solana", category: "Crypto", price: 215.0 },
  { symbol: "XRP", name: "XRP", category: "Crypto", price: 2.35 },
  { symbol: "BNB", name: "BNB", category: "Crypto", price: 680.0 },
  { symbol: "ADA", name: "Cardano", category: "Crypto", price: 0.95 }
];

const DEFAULT_STATE = {
  isDemo: false,
  email: "",
  country: "United States",
  language: "en",
  cashBalance: 10000,
  holdings: {
    BTC: 0.15,
    ETH: 1.2,
    AAPL: 10
  },
  history: []
};

let appState = { ...DEFAULT_STATE };

/* -------------------------------------------------------------------------- */
/* Language & Auto-Translation Helpers                                        */
/* -------------------------------------------------------------------------- */

function getBrowserLanguageCode() {
  const raw = (navigator.language || navigator.userLanguage || "en").toLowerCase();
  const base = raw.split("-")[0];
  return SUPPORTED_LANGUAGES[base] ? base : "en";
}

function resolveLanguageFromCountryOrBrowser(countryName) {
  if (countryName && COUNTRY_TO_LANGUAGE[countryName]) {
    const mapped = COUNTRY_TO_LANGUAGE[countryName];
    if (SUPPORTED_LANGUAGES[mapped]) return mapped;
  }
  return getBrowserLanguageCode();
}

function t(key) {
  const lang = appState.language || "en";
  return (
    (UI_TRANSLATIONS[lang] && UI_TRANSLATIONS[lang][key]) ||
    UI_TRANSLATIONS.en[key] ||
    key
  );
}

function getTranslationCache() {
  try {
    return JSON.parse(localStorage.getItem(TRANSLATION_CACHE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveTranslationCache(cache) {
  try {
    localStorage.setItem(TRANSLATION_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota errors
  }
}

async function translateDynamicText(text, targetLang = appState.language, sourceLang = "en") {
  if (!text || !targetLang || targetLang === sourceLang) return text;

  const cache = getTranslationCache();
  const cacheKey = `${sourceLang}->${targetLang}:${text}`;
  if (cache[cacheKey]) return cache[cacheKey];

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=${encodeURIComponent(`${sourceLang}|${targetLang}`)}`;
    const res = await fetch(url);
    if (!res.ok) return text;
    const data = await res.json();
    const translated = data?.responseData?.translatedText;
    if (
      translated &&
      typeof translated === "string" &&
      !translated.toUpperCase().includes("MYMEMORY WARNING")
    ) {
      cache[cacheKey] = translated;
      saveTranslationCache(cache);
      return translated;
    }
  } catch {
    // Fall back gracefully if offline or rate-limited
  }

  return text;
}

async function applyLanguage(langCode, persist = true) {
  const validLang = SUPPORTED_LANGUAGES[langCode] ? langCode : "en";
  appState.language = validLang;

  if (persist) {
    localStorage.setItem(LANG_STORAGE_KEY, validLang);
  }

  const meta = SUPPORTED_LANGUAGES[validLang] || SUPPORTED_LANGUAGES.en;
  document.documentElement.lang = validLang;
  document.documentElement.dir = meta.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  });

  if (validLang !== "en") {
    const autoEls = document.querySelectorAll("[data-auto-translate='true']");
    for (const el of autoEls) {
      if (!el.dataset.originalText) {
        el.dataset.originalText = el.textContent.trim();
      }
      const sourceText = el.dataset.originalText;
      if (sourceText) {
        el.textContent = await translateDynamicText(sourceText, validLang, "en");
      }
    }
  } else {
    document.querySelectorAll("[data-auto-translate='true']").forEach((el) => {
      if (el.dataset.originalText) {
        el.textContent = el.dataset.originalText;
      }
    });
  }

  const langSelect = document.getElementById("languageSelect");
  if (langSelect) {
    langSelect.value = validLang;
  }
}

function populateLanguageSelect(selectId = "languageSelect") {
  const select = document.getElementById(selectId);
  if (!select) return;

  select.innerHTML = "";
  Object.entries(SUPPORTED_LANGUAGES).forEach(([code, info]) => {
    const opt = document.createElement("option");
    opt.value = code;
    opt.textContent = info.label;
    if (code === appState.language) opt.selected = true;
    select.appendChild(opt);
  });
}

/* -------------------------------------------------------------------------- */
/* Country Dropdown & Market Rendering                                        */
/* -------------------------------------------------------------------------- */

function populateCountrySelect(selectId, selectedCountry = "") {
  const select = document.getElementById(selectId);
  if (!select) return;

  select.innerHTML = `<option value="">Choose a country</option>`;

  COUNTRIES.forEach((country) => {
    const option = document.createElement("option");
    option.value = country;
    option.textContent = country;
    if (selectedCountry && country === selectedCountry) {
      option.selected = true;
    }
    select.appendChild(option);
  });
}

function initCountrySelectors() {
  const initialCountry = appState.country || "United States";
  populateCountrySelect("countrySelect", initialCountry);
  populateCountrySelect("settingsCountrySelect", initialCountry);
}

function renderMarketAssets(containerId = "marketList", filterText = "", category = "ALL") {
  const container = document.getElementById(containerId);
  if (!container) return;

  const query = filterText.trim().toLowerCase();
  const filtered = MARKET_ASSETS.filter((asset) => {
    const matchesCategory = category === "ALL" || asset.category === category;
    const matchesQuery =
      !query ||
      asset.symbol.toLowerCase().includes(query) ||
      asset.name.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  container.innerHTML = filtered
    .map(
      (asset) => `
      <div class="market-asset-row" data-symbol="${asset.symbol}">
        <div>
          <strong>${asset.symbol}</strong>
          <span>${asset.name}</span>
          <small>${asset.category}</small>
        </div>
        <div>
          <span>$${Number(asset.price).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}</span>
        </div>
      </div>
    `
    )
    .join("");
}

/* -------------------------------------------------------------------------- */
/* Demo, Session & Deposit Helpers                                            */
/* -------------------------------------------------------------------------- */

function saveDemoState() {
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(appState));
}

function loadDemoState() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return null;
    return { ...DEFAULT_STATE, ...JSON.parse(raw), isDemo: true };
  } catch {
    return null;
  }
}

function startDemoAccount(country = "United States") {
  const chosenCountry = country || "United States";
  const detectedLang = resolveLanguageFromCountryOrBrowser(chosenCountry);

  appState = {
    ...DEFAULT_STATE,
    isDemo: true,
    email: "demo@northstar.app",
    country: chosenCountry,
    language: detectedLang,
    history: [
      {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        type: "DEMO_SEED",
        detail: "Demo account initialized",
        amount: 10000,
        timestamp: new Date().toISOString()
      }
    ]
  };
  saveDemoState();
  window.location.href = "dashboard.html";
}

function showMessage(message, isError = false) {
  const box = document.getElementById("authMessage") || document.getElementById("statusMessage");
  if (box) {
    box.textContent = message;
    box.style.color = isError ? "#f87171" : "#34d399";
  } else {
    console[isError ? "error" : "log"](message);
  }
}

function initDepositAddressUI() {
  const addrEl = document.getElementById("depositAddressText");
  if (addrEl) {
    addrEl.textContent = DEPOSIT_CONFIG.address;
  }

  const netEl = document.getElementById("depositNetworkText");
  if (netEl) {
    netEl.textContent = DEPOSIT_CONFIG.network;
  }

  const copyBtn = document.getElementById("copyDepositAddressBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DEPOSIT_CONFIG.address);
        showMessage("Deposit address copied.");
      } catch {
        showMessage("Could not copy automatically. Copy the address manually.", true);
      }
    });
  }
}

function recordSimulatedDeposit(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) {
    showMessage(t("validAmount"), true);
    return;
  }

  appState.cashBalance = Number((appState.cashBalance + num).toFixed(2));
  appState.history.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    type: "DEMO_DEPOSIT",
    amount: num,
    timestamp: new Date().toISOString()
  });

  saveDemoState();
  renderDashboardUI();
  showMessage(`$${num.toFixed(2)} — ${t("demoDepositSuccess")}`);
}

async function submitPendingDeposit(txHash, amount) {
  const cleanHash = (txHash || "").trim();
  const numAmount = Number(amount);

  if (!cleanHash || cleanHash.length < 10) {
    showMessage(t("validTxHash"), true);
    return;
  }

  if (!Number.isFinite(numAmount) || numAmount <= 0) {
    showMessage(t("validAmount"), true);
    return;
  }

  if (appState.isDemo) {
    recordSimulatedDeposit(numAmount);
    return;
  }

  if (!supabaseClient) {
    showMessage("Supabase client is not configured.", true);
    return;
  }

  const {
    data: { user }
  } = await supabaseClient.auth.getUser();

  if (!user) {
    showMessage("Please sign in first to submit a deposit.", true);
    return;
  }

  const { error } = await supabaseClient.from("deposits").insert({
    user_id: user.id,
    network: DEPOSIT_CONFIG.network,
    deposit_address: DEPOSIT_CONFIG.address,
    tx_hash: cleanHash,
    amount: numAmount,
    status: "pending"
  });

  if (error) {
    showMessage(error.message, true);
    return;
  }

  showMessage(t("depositSubmitted"));
  await renderUserDeposits();
}

async function renderUserDeposits(containerId = "depositHistoryList") {
  const container = document.getElementById(containerId);
  if (!container || !supabaseClient || appState.isDemo) return;

  const {
    data: { user }
  } = await supabaseClient.auth.getUser();
  if (!user) return;

  const { data, error } = await supabaseClient
    .from("deposits")
    .select("id, tx_hash, amount, status, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10);

  if (error || !data) return;

  container.innerHTML = data
    .map(
      (d) => `
      <div class="deposit-item">
        <span>$${Number(d.amount).toFixed(2)} — <strong>${String(d.status).toUpperCase()}</strong></span>
        <small>${d.tx_hash}</small>
      </div>
    `
    )
    .join("");
}

/* -------------------------------------------------------------------------- */
/* Authentication & Profile Actions                                           */
/* -------------------------------------------------------------------------- */

async function signUpUser(email, password, country) {
  if (!supabaseClient) {
    showMessage("Supabase client is not configured yet.", true);
    return null;
  }

  const chosenCountry = country || "United States";
  const detectedLang = resolveLanguageFromCountryOrBrowser(chosenCountry);

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: { country: chosenCountry, language: detectedLang }
    }
  });

  if (error) {
    showMessage(error.message, true);
    return null;
  }

  if (data?.user) {
    await supabaseClient.from("profiles").upsert(
      {
        id: data.user.id,
        email: data.user.email,
        country: chosenCountry,
        language: detectedLang,
        cash_balance: DEFAULT_STATE.cashBalance,
        holdings: DEFAULT_STATE.holdings
      },
      { onConflict: "id" }
    );
  }

  localStorage.setItem(LANG_STORAGE_KEY, detectedLang);

  if (data?.session) {
    window.location.href = "dashboard.html";
  } else {
    showMessage("Account created. You can now sign in with your email and password.");
  }

  return data;
}

async function signInUser(email, password) {
  if (!supabaseClient) {
    showMessage("Supabase client is not configured yet.", true);
    return null;
  }

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    showMessage(error.message, true);
    return null;
  }

  if (data?.session) {
    localStorage.removeItem(DEMO_STORAGE_KEY);
    window.location.href = "dashboard.html";
  }

  return data;
}

async function signOutUser() {
  localStorage.removeItem(DEMO_STORAGE_KEY);
  if (supabaseClient) {
    await supabaseClient.auth.signOut();
  }
  window.location.href = "index.html";
}

async function loadActiveUserState() {
  const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
  const demo = loadDemoState();

  if (demo) {
    appState = {
      ...demo,
      language: savedLang || demo.language || resolveLanguageFromCountryOrBrowser(demo.country)
    };
    return appState;
  }

  if (!supabaseClient) {
    appState.language = savedLang || getBrowserLanguageCode();
    return appState;
  }

  const {
    data: { session }
  } = await supabaseClient.auth.getSession();

  if (!session?.user) {
    appState.language = savedLang || getBrowserLanguageCode();
    return null;
  }

  const user = session.user;
  const { data: profile } = await supabaseClient
    .from("profiles")
    .select("country, language, cash_balance, holdings")
    .eq("id", user.id)
    .single();

  const resolvedCountry =
    profile?.country || user.user_metadata?.country || "United States";
  const resolvedLang =
    savedLang ||
    profile?.language ||
    user.user_metadata?.language ||
    resolveLanguageFromCountryOrBrowser(resolvedCountry);

  appState = {
    ...DEFAULT_STATE,
    isDemo: false,
    email: user.email || "",
    country: resolvedCountry,
    language: resolvedLang,
    cashBalance:
      typeof profile?.cash_balance === "number"
        ? profile.cash_balance
        : DEFAULT_STATE.cashBalance,
    holdings:
      profile?.holdings && typeof profile.holdings === "object"
        ? profile.holdings
        : DEFAULT_STATE.holdings
  };

  return appState;
}

async function saveSettingsCountry(newCountry, autoSwitchLanguage = true) {
  if (!newCountry) {
    showMessage(t("selectCountryFirst"), true);
    return;
  }

  appState.country = newCountry;
  if (autoSwitchLanguage) {
    const newLang = resolveLanguageFromCountryOrBrowser(newCountry);
    await applyLanguage(newLang, true);
  }

  if (appState.isDemo) {
    saveDemoState();
    showMessage(t("demoUpdated"));
    return;
  }

  if (!supabaseClient) return;

  const {
    data: { user }
  } = await supabaseClient.auth.getUser();

  if (!user) {
    showMessage(t("signInAgain"), true);
    return;
  }

  const { error } = await supabaseClient
    .from("profiles")
    .update({
      country: newCountry,
      language: appState.language,
      updated_at: new Date().toISOString()
    })
    .eq("id", user.id);

  if (error) {
    showMessage(error.message, true);
  } else {
    showMessage(t("countrySaved"));
  }
}

function renderDashboardUI() {
  const greetingEl = document.getElementById("userGreeting");
  if (greetingEl && appState.email) {
    greetingEl.textContent = appState.email;
  }

  const countryEl = document.getElementById("userCountryDisplay");
  if (countryEl) {
    countryEl.textContent = appState.country;
  }

  const balanceEl = document.getElementById("cashBalanceDisplay");
  if (balanceEl) {
    balanceEl.textContent = `$${Number(appState.cashBalance || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  }
}

/* -------------------------------------------------------------------------- */
/* DOM Event Wiring                                                           */
/* -------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", async () => {
  await loadActiveUserState();
  initCountrySelectors();
  populateLanguageSelect("languageSelect");
  await applyLanguage(appState.language, false);
  initDepositAddressUI();
  renderMarketAssets("marketList");
  renderDashboardUI();
  await renderUserDeposits();

  const countrySelect = document.getElementById("countrySelect");
  if (countrySelect) {
    countrySelect.addEventListener("change", async (e) => {
      const pickedCountry = e.target.value;
      if (pickedCountry) {
        const suggestedLang = resolveLanguageFromCountryOrBrowser(pickedCountry);
        await applyLanguage(suggestedLang, true);
      }
    });
  }

  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect) {
    languageSelect.addEventListener("change", async (e) => {
      await applyLanguage(e.target.value, true);
    });
  }

  const signInForm = document.getElementById("signInForm");
  if (signInForm) {
    signInForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail")?.value.trim() || "";
      const password = document.getElementById("loginPassword")?.value || "";
      await signInUser(email, password);
    });
  }

  const signUpForm = document.getElementById("signUpForm");
  if (signUpForm) {
    signUpForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("signupEmail")?.value.trim() || "";
      const password = document.getElementById("signupPassword")?.value || "";
      const country =
        document.getElementById("countrySelect")?.value || "United States";
      await signUpUser(email, password, country);
    });
  }

  const demoBtn = document.getElementById("demoAccountBtn");
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      const country =
        document.getElementById("countrySelect")?.value || "United States";
      startDemoAccount(country);
    });
  }

  const saveCountryBtn = document.getElementById("saveCountryBtn");
  if (saveCountryBtn) {
    saveCountryBtn.addEventListener("click", async () => {
      const country = document.getElementById("settingsCountrySelect")?.value || "";
      await saveSettingsCountry(country, true);
    });
  }

  const depositForm = document.getElementById("depositSubmitForm");
  if (depositForm) {
    depositForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const txHash = document.getElementById("depositTxHashInput")?.value || "";
      const amount = document.getElementById("depositAmountInput")?.value || "";
      await submitPendingDeposit(txHash, amount);
    });
  }

  const signOutBtn = document.getElementById("signOutBtn");
  if (signOutBtn) {
    signOutBtn.addEventListener("click", async () => {
      await signOutUser();
    });
  }
});
