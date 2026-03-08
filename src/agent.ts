import Anthropic from "@anthropic-ai/sdk";
import type { StockQuote, Analysis } from "./types.js";

const client = new Anthropic();

export async function analyzeStock(quote: StockQuote): Promise<Analysis> {
  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250514",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `You are a stock analyst. Analyze this stock and respond with ONLY valid JSON.

Stock: ${quote.name} (${quote.symbol})
Current Price: $${quote.price.toFixed(2)}
Change: ${quote.change >= 0 ? "+" : ""}${quote.change.toFixed(2)} (${quote.changePercent.toFixed(2)}%)
Volume: ${quote.volume.toLocaleString()}
Day Range: $${quote.low.toFixed(2)} - $${quote.high.toFixed(2)}
Open: $${quote.open.toFixed(2)}
Previous Close: $${quote.previousClose.toFixed(2)}
P/E Ratio: ${quote.peRatio?.toFixed(2) ?? "N/A"}
Market Cap: ${quote.marketCap ? `$${(quote.marketCap / 1e9).toFixed(2)}B` : "N/A"}

Based on the current trading session data, provide a short-term trading signal.

Respond with this exact JSON format:
{
  "signal": "BUY" or "SELL" or "HOLD",
  "confidence": <0-100>,
  "reasoning": "<2-3 sentence analysis>",
  "risks": ["<risk1>", "<risk2>"],
  "priceTarget": <number or null>
}`,
      },
    ],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Agent did not return valid JSON");
  }

  return JSON.parse(jsonMatch[0]) as Analysis;
}
