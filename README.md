# NorthStarTrade — MetaTrader-style Trading Web App

A polished, dark-themed forex/CFD trading platform UI (landing page, strict multi-step login, trading terminal with candlestick charts, portfolio, deposits/withdrawals, economic calendar, settings, support). Pure HTML/CSS/JS — no build step, deploys instantly on **GitHub Pages**.

## Run locally
```bash
# just open index.html in a browser, or:
python3 -m http.server 8080
# visit http://localhost:8080
```

## Deploy free with GitHub Pages
1. Push these files to your repo (root, not a subfolder).
2. Repo → Settings → Pages → Source: **Deploy from a branch** → Branch: `main` / root → Save.
3. Your site goes live at `https://<username>.github.io/<repo>/` in ~1 minute.

## Demo login (strict gate)
- **Account ID:** `demo`  **Password:** `demo1234`
- Then any **6-digit** 2FA code (authenticator flow is simulated client-side).
- Security behaviors included: mandatory 2FA step, 5-attempt lockout (5 min), device-trust option, 12-hour session expiry, risk-disclosure acknowledgment before entering the terminal.

## Pages
| File | Purpose |
|---|---|
| `index.html` | Marketing landing page with live-style market watch |
| `login.html` | Strict 3-step login (credentials → 2FA → session review) + registration |
| `dashboard.html` | Trading terminal: candlestick chart, market watch, order ticket, positions |
| `market.html` | Instruments directory with filters |
| `portfolio.html` | Equity curve + trade history |
| `deposit.html` / `withdrawal.html` | Simulated cashier |
| `activity.html` | Trade activity + economic calendar |
| `settings.html` | Profile, leverage, security posture, demo-data reset |
| `support.html` | FAQ + contact form |

## ⚠️ Important disclaimer
This is a **front-end demo for illustration/learning**. All auth, balances, orders and prices are simulated in the browser (localStorage) — there is no real security backend and no real broker connection. Do not present it as a licensed broker or use it to accept real customer funds; running a real brokerage requires regulatory licensing (e.g., FCA/SEC/CySEC) and a real backend.
