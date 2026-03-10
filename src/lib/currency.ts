export const currencyCodeMap: Record<string, string> = {
  "$": "USD",
  "€": "EUR",
  "£": "GBP",
  "¥": "JPY",
  "₹": "INR",
  "CHF": "CHF",
  "A$": "AUD",
  "C$": "CAD",
  "R$": "BRL",
  "₩": "KRW",
  "₽": "RUB",
  "R": "ZAR",
  "kr": "SEK",
  "zł": "PLN",
  "₺": "TRY",
  "฿": "THB",
  "₱": "PHP",
  "RM": "MYR",
  "S$": "SGD",
  "NZ$": "NZD",
  "Mex$": "MXN",
  "AED": "AED",
  "SAR": "SAR",
};

export function getCurrencyCode(symbol: string): string {
  return currencyCodeMap[symbol.trim()] ?? symbol.trim();
}
