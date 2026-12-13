  // ------------------------------------------
  // MOVING LIVE CANDLESTICK ENGINE
  // ------------------------------------------
  const liveCanvas = document.getElementById('candlestickCanvas');
  if (liveCanvas) {
    let movingCandles = [];
    let movingSymbol = document.getElementById('candle-symbol-select')?.value || 'SPY';
    let ticksInCurrentCandle = 0;
    const TICKS_PER_CANDLE = 4; // New candle shifts onto chart every 4 ticks

    function seedMovingCandles(sym, count = 16) {
      const match = MARKET_ASSETS.find(a => a.symbol === sym);
      const base = match ? match.price : (sym === 'SPY' ? 773.88 : 100);
      const step = Math.max(0.02, base * 0.0018);
      let cur = base * 0.9985;
      const list = [];

      for (let i = 0; i < count; i++) {
        const open = cur;
        const delta = (Math.sin(i * 1.15) * 0.6 + (Math.random() - 0.48)) * step;
        const close = Math.max(0.01, +(open + delta).toFixed(2));
        const high = Math.max(open, close) + +(Math.random() * step * 0.8).toFixed(2);
        const low = Math.max(0.01, +(Math.min(open, close) - Math.random() * step * 0.85).toFixed(2));
        const now = new Date(Date.now() - (count - 1 - i) * 60000);
        const label = now.toTimeString().slice(0, 5);
        list.push({ time: label, open, high, low, close });
        cur = close;
      }
      return list;
    }

    function renderMovingCandles() {
      if (!movingCandles.length) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = liveCanvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = Math.max(220, rect.height);

      if (liveCanvas.width !== Math.floor(w * dpr) || liveCanvas.height !== Math.floor(h * dpr)) {
        liveCanvas.width = Math.floor(w * dpr);
        liveCanvas.height = Math.floor(h * dpr);
      }

      const ctx = liveCanvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#080a12';
      ctx.fillRect(0, 0, w, h);

      const axisW = 56;
      const axisH = 22;
      const plotW = w - axisW;
      const plotH = h - axisH;

      let minP = Infinity;
      let maxP = -Infinity;
      movingCandles.forEach(c => {
        if (c.low < minP) minP = c.low;
        if (c.high > maxP) maxP = c.high;
      });
      const pad = (maxP - minP) * 0.14 || 0.05;
      minP -= pad;
      maxP += pad;

      const toY = p => plotH - ((p - minP) / (maxP - minP)) * plotH;
      const slotW = plotW / movingCandles.length;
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

      movingCandles.forEach((c, idx) => {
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

        if (idx % 4 === 0 || idx === movingCandles.length - 1) {
          ctx.fillStyle = '#64748b';
          ctx.textAlign = 'center';
          ctx.fillText(c.time, cx, plotH + axisH / 2 + 2);
          ctx.textAlign = 'left';
        }
      });

      const last = movingCandles[movingCandles.length - 1];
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
        ohlcEl.textContent = `${movingSymbol} • ${last.close.toFixed(2)} ${sign}${diff.toFixed(2)} (${pct}%)`;
      }

      ctx.restore();
    }

    function advanceMovingChart() {
      if (!movingCandles.length) return;
      const last = movingCandles[movingCandles.length - 1];
      const step = Math.max(0.02, last.close * 0.0022);
      const delta = (Math.random() - 0.48) * step;
      const nextClose = Math.max(0.01, +(last.close + delta).toFixed(2));

      last.close = nextClose;
      last.high = Math.max(last.high, nextClose, +(last.high + Math.abs(delta) * 0.35).toFixed(2));
      last.low = Math.max(0.01, Math.min(last.low, nextClose, +(last.low - Math.abs(delta) * 0.35).toFixed(2)));

      const assetObj = MARKET_ASSETS.find(a => a.symbol === movingSymbol);
      if (assetObj) {
        assetObj.price = nextClose;
      }

      ticksInCurrentCandle += 1;
      if (ticksInCurrentCandle >= TICKS_PER_CANDLE) {
        ticksInCurrentCandle = 0;
        const newOpen = nextClose;
        const newClose = Math.max(0.01, +(newOpen + (Math.random() - 0.48) * step).toFixed(2));
        const newHigh = Math.max(newOpen, newClose) + +(Math.random() * step * 0.6).toFixed(2);
        const newLow = Math.max(0.01, +(Math.min(newOpen, newClose) - Math.random() * step * 0.6).toFixed(2));
        const label = new Date().toTimeString().slice(0, 5);

        movingCandles.shift();
        movingCandles.push({ time: label, open: newOpen, high: newHigh, low: newLow, close: newClose });
      }

      renderMovingCandles();
    }

    const symSel = document.getElementById('candle-symbol-select');
    if (symSel) {
      symSel.addEventListener('change', (e) => {
        movingSymbol = e.target.value;
        ticksInCurrentCandle = 0;
        movingCandles = seedMovingCandles(movingSymbol, 16);
        renderMovingCandles();
      });
    }

    document.querySelectorAll('.tf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        ticksInCurrentCandle = 0;
        movingCandles = seedMovingCandles(movingSymbol, 16);
        renderMovingCandles();
      });
    });

    window.addEventListener('resize', renderMovingCandles);
    movingCandles = seedMovingCandles(movingSymbol, 16);
    renderMovingCandles();
    setInterval(advanceMovingChart, 1500);
  }
