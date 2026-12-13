  // ------------------------------------------
  // LIVE MARKET TICKER & CHART SYNC
  // ------------------------------------------
  let liveMarketTimer = null;

  function tickLivePrices() {
    MARKET_ASSETS.forEach(asset => {
      const volatility = asset.category === 'Crypto' ? 0.0035 : 0.0018;
      const pctMove = (Math.random() - 0.49) * volatility;
      const nextPrice = Math.max(0.01, +(asset.price * (1 + pctMove)).toFixed(2));
      const deltaPct = (pctMove * 100).toFixed(2);
      asset.price = nextPrice;
      asset.change = `${pctMove >= 0 ? '+' : ''}${deltaPct}%`;
    });

    // Update dropdown prices in Buy/Sell modal while keeping selection
    if (assetSelectEl) {
      const selectedSym = assetSelectEl.value;
      const categories = ['Crypto', 'Stocks', 'Shares'];
      assetSelectEl.innerHTML = categories.map(cat => {
        const items = MARKET_ASSETS.filter(a => a.category === cat);
        const opts = items.map(a =>
          `<option value="${a.symbol}">${a.name} (${a.symbol}) — $${a.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</option>`
        ).join('');
        return `<optgroup label="${cat}">${opts}</optgroup>`;
      }).join('');
      if (selectedSym) assetSelectEl.value = selectedSym;
    }

    // Push live price into latest candle if on dashboard
    if (typeof candleData !== 'undefined' && Array.isArray(candleData) && candleData.length > 0) {
      const activeAsset = MARKET_ASSETS.find(a => a.symbol === activeCandleSymbol);
      if (activeAsset) {
        const last = candleData[candleData.length - 1];
        last.close = activeAsset.price;
        last.high = Math.max(last.high, last.close);
        last.low = Math.min(last.low, last.close);
        if (typeof drawCandles === 'function') drawCandles();
      }
    }

    refreshActivePage();
  }

  if (!liveMarketTimer) {
    liveMarketTimer = setInterval(tickLivePrices, 2500);
  }
