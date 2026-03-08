import type { StockQuote } from "./types.js";

// Uses Yahoo Finance v8 API directly - more reliable than the npm package
export async function getQuote(symbol: string): Promise<StockQuote> {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=1d`;

  const res = await fetch(url, {
    headers: { "User-Agent": "wisejnrs-trader/0.1" },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch quote for ${symbol}: ${res.status}`);
  }

  const data = await res.json();
  const meta = data.chart.result[0].meta;

  return {
    symbol: meta.symbol,
    name: meta.shortName ?? meta.symbol,
    price: meta.regularMarketPrice,
    change: meta.regularMarketPrice - meta.chartPreviousClose,
    changePercent:
      ((meta.regularMarketPrice - meta.chartPreviousClose) /
        meta.chartPreviousClose) *
      100,
    volume: meta.regularMarketVolume ?? 0,
    marketCap: undefined,
    peRatio: undefined,
    high: meta.regularMarketDayHigh ?? meta.regularMarketPrice,
    low: meta.regularMarketDayLow ?? meta.regularMarketPrice,
    open: meta.previousClose ?? meta.regularMarketPrice,
    previousClose: meta.chartPreviousClose,
  };
}
