import { getQuote } from "./market-data.js";
import { analyzeStock } from "./agent.js";

const symbol = process.argv[2] ?? "AAPL";

console.log(`\n--- wisejnrs-trader ---`);
console.log(`Analyzing ${symbol}...\n`);

try {
  const quote = await getQuote(symbol);

  console.log(`${quote.name} (${quote.symbol})`);
  console.log(`Price: $${quote.price.toFixed(2)} (${quote.changePercent >= 0 ? "+" : ""}${quote.changePercent.toFixed(2)}%)`);
  console.log(`Volume: ${quote.volume.toLocaleString()}`);
  console.log(`Range: $${quote.low.toFixed(2)} - $${quote.high.toFixed(2)}`);
  console.log(`\nAsking AI agent for analysis...\n`);

  const analysis = await analyzeStock(quote);

  const signalColor =
    analysis.signal === "BUY" ? "\x1b[32m" : analysis.signal === "SELL" ? "\x1b[31m" : "\x1b[33m";

  console.log(`Signal: ${signalColor}${analysis.signal}\x1b[0m (${analysis.confidence}% confidence)`);
  console.log(`Reasoning: ${analysis.reasoning}`);
  if (analysis.priceTarget) {
    console.log(`Price Target: $${analysis.priceTarget}`);
  }
  console.log(`Risks: ${analysis.risks.join("; ")}`);
  console.log();
} catch (err) {
  console.error("Error:", err instanceof Error ? err.message : err);
  process.exit(1);
}
