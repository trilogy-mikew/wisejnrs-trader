export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  peRatio?: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
}

export type Signal = "BUY" | "SELL" | "HOLD";

export interface Analysis {
  signal: Signal;
  confidence: number; // 0-100
  reasoning: string;
  risks: string[];
  priceTarget?: number;
}

export interface Trade {
  symbol: string;
  signal: Signal;
  price: number;
  quantity: number;
  timestamp: Date;
}
