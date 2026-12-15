// Northstar — app.js (Supabase JS v2 + Vanilla JS + Region Auto-Language & Translation)

const SUPABASE_URL = "https://qjkmrqqjrlzwqmgcmzbh.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY"; // Replace with your Supabase anon/publishable key

const supabaseClient =
  window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const DEMO_STORAGE_KEY = "northstar_demo_state_v1";
const LANG_STORAGE_KEY = "northstar_lang_v1";
const TRANSLATION_CACHE_KEY = "northstar_translation_cache_v1";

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

// Built-in UI dictionary for instant translation without network delay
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
    liveDepositGuard: "Live real-money deposits require verified payment processing.",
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
    liveDepositGuard: "Los depósitos reales requieren procesamiento de pagos verificado.",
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
    liveDepositGuard: "Les dépôts en argent réel nécessitent un paiement vérifié.",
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
    liveDepositGuard: "Echtgeld-Einzahlungen erfordern eine geprüfte Zahlungsabwicklung.",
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
    liveDepositGuard: "Depósitos com dinheiro real exigem processamento verificado.",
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
    liveDepositGuard: "تتطلب الإيداعات الحقيقية معالجة دفع موثقة.",
    demoDepositSuccess: "تمت الإضافة إلى الرصيد التجريبي."
  }
};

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

// Translates arbitrary strings via MyMemory API when language is not English, with caching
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
    // Fall back gracefully to original text if offline or rate-limited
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

  // 1. Update all elements with data-i18n="key"
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  });

  // 2. Auto-translate any elements marked with data-auto-translate="true"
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
/* Country Dropdown Helpers                                                   */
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

/* -------------------------------------------------------------------------- */
/* Demo & Session State Helpers                                               */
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

/* -------------------------------------------------------------------------- */
/* Authentication (Sign Up, Sign In, Sign Out)                                */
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

/* -------------------------------------------------------------------------- */
/* Profile Loading & Settings Updates                                         */
/* -------------------------------------------------------------------------- */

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
    .update({ country: newCountry, language: appState.language })
    .eq("id", user.id);

  if (error) {
    showMessage(error.message, true);
  } else {
    showMessage(t("countrySaved"));
  }
}

/* -------------------------------------------------------------------------- */
/* Demo / Simulated Balance Actions                                           */
/* -------------------------------------------------------------------------- */

function recordSimulatedDeposit(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) {
    showMessage(t("validAmount"), true);
    return;
  }

  if (!appState.isDemo) {
    showMessage(t("liveDepositGuard"), true);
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
  renderDashboardUI();

  // When a user picks a country on sign-up or settings, preview matching language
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

  const signOutBtn = document.getElementById("signOutBtn");
  if (signOutBtn) {
    signOutBtn.addEventListener("click", async () => {
      await signOutUser();
    });
  }
});
