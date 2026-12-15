// ==========================================
// NORTHSTAR TRADING PLATFORM - app.js
// ==========================================

const SUPABASE_URL = "https://tdulyjlmfggbnuxiiuli.supabase.co";
const SUPABASE_KEY = "sb_publishable_I9tt9U6hYf-vJVwFXICyBw_xJyMgAj3";

// Initialize Supabase client safely
const sb = (window.supabase && typeof window.supabase.createClient === "function")
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

// Default market assets for watchlist & trading
const MARKET_ASSETS = [
  { symbol: "BTC", name: "Bitcoin", type: "Crypto", price: 94250.00, change: 2.45 },
  { symbol: "ETH", name: "Ethereum", type: "Crypto", price: 3420.50, change: 1.82 },
  { symbol: "SOL", name: "Solana", type: "Crypto", price: 218.40, change: 4.15 },
  { symbol: "AAPL", name: "Apple Inc.", type: "Stock", price: 242.80, change: 0.74 },
  { symbol: "TSLA", name: "Tesla Inc.", type: "Stock", price: 389.20, change: -1.12 },
  { symbol: "NVDA", name: "NVIDIA Corp.", type: "Stock", price: 146.50, change: 3.10 }
];

// Session & Demo helpers
const DEMO_KEY = "northstar_demo_user";
let pendingSignup = null;
let generatedOtp = null;

function getDemoUser() {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveDemoUser(data) {
  localStorage.setItem(DEMO_KEY, JSON.stringify(data));
}

function clearDemoUser() {
  localStorage.removeItem(DEMO_KEY);
}

function showError(elementId, message) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = message || "";
  el.style.display = message ? "block" : "none";
}

function isDashboardPage() {
  return window.location.pathname.toLowerCase().includes("dashboard");
}

// ==========================================
// 1. AUTHENTICATION & REGISTRATION FLOW
// ==========================================

async function handleSignIn(email, password) {
  showError("login-error", "");
  if (!email || !password) {
    showError("login-error", "Please enter both email and password.");
    return;
  }
  if (!sb) {
    showError("login-error", "Supabase client not loaded. Check your script tag.");
    return;
  }

  const { data, error } = await sb.auth.signInWithPassword({
    email: email.trim(),
    password: password
  });

  if (error) {
    showError("login-error", error.message);
    return;
  }

  if (data && data.user) {
    clearDemoUser();
    await ensureUserProfile(data.user);
    window.location.href = "dashboard.html";
  }
}

function startVerificationStep(email, password, country = "", fullName = "") {
  showError("signup-error", "");
  if (!email || !password || password.length < 6) {
    showError("signup-error", "Enter a valid email and a password of at least 6 characters.");
    return false;
  }

  generatedOtp = String(Math.floor(1000 + Math.random() * 9000));
  pendingSignup = {
    email: email.trim(),
    password,
    country,
    fullName: fullName || email.split("@")[0]
  };

  const otpBanner = document.getElementById("verification-code-display");
  if (otpBanner) {
    otpBanner.textContent = `Verification code: ${generatedOtp}`;
  }
  const otpEmailText = document.getElementById("verify-email-address");
  if (otpEmailText) {
    otpEmailText.textContent = pendingSignup.email;
  }
  return true;
}

async function completeRegistration(enteredCode) {
  showError("verify-error", "");
  if (!pendingSignup) {
    showError("verify-error", "Session expired. Please go back and re-enter your details.");
    return;
  }

  if (String(enteredCode).trim() !== generatedOtp) {
    showError("verify-error", "Invalid 4-digit verification code.");
    return;
  }

  if (!sb) {
    showError("verify-error", "Supabase client not loaded.");
    return;
  }

  // Create account in Supabase (Confirm email should be OFF in Supabase Auth)
  const { data, error } = await sb.auth.signUp({
    email: pendingSignup.email,
    password: pendingSignup.password,
    options: {
      data: {
        full_name: pendingSignup.fullName,
        country: pendingSignup.country
      }
    }
  });

  if (error) {
    // If user already exists, attempt direct sign-in
    if (error.message.toLowerCase().includes("already registered")) {
      await handleSignIn(pendingSignup.email, pendingSignup.password);
      return;
    }
    showError("verify-error", error.message);
    return;
  }

  // If session was returned immediately, ensure profile and redirect
  if (data && data.session && data.user) {
    clearDemoUser();
    await ensureUserProfile(data.user, pendingSignup);
    window.location.href = "dashboard.html";
    return;
  }

  // Fallback sign-in if session wasn't attached on signUp response
  await handleSignIn(pendingSignup.email, pendingSignup.password);
}

function startDemoAccount() {
  const demoProfile = {
    id: "demo-user",
    email: "demo@northstarmarkets.io",
    full_name: "Demo Trader",
    country: "Global",
    cash_balance: 10000.00,
    holdings: { BTC: 0.05 },
    transactions: [
      {
        id: "TX-1001",
        type: "DEPOSIT",
        asset: "USD",
        amount: 10000.00,
        status: "Completed",
        date: new Date().toISOString()
      }
    ],
    kyc_status: "verified"
  };
  saveDemoUser(demoProfile);
  window.location.href = "dashboard.html";
}

async function handleSignOut() {
  clearDemoUser();
  if (sb) {
    try {
      await sb.auth.signOut();
    } catch (e) {
      console.warn("Sign out warning:", e);
    }
  }
  window.location.href = "index.html";
}

// ==========================================
// 2. PROFILE & DATABASE SYNC
// ==========================================

async function ensureUserProfile(user, extra = {}) {
  if (!sb || !user) return null;

  const { data: existing, error: fetchError } = await sb
    .from("profiles")
