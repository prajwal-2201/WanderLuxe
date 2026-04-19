export const CURRENCIES = {
  "India": { code: "INR", rate: 83.50, symbol: "₹" },
  "Japan": { code: "JPY", rate: 153.20, symbol: "¥" },
  "Switzerland": { code: "CHF", rate: 0.91, symbol: "CHF" },
  "Greece": { code: "EUR", rate: 0.94, symbol: "€" },
  "Maldives": { code: "MVR", rate: 15.35, symbol: "Rf" },
  "Italy": { code: "EUR", rate: 0.94, symbol: "€" },
  "France": { code: "EUR", rate: 0.94, symbol: "€" },
  "Thailand": { code: "THB", rate: 36.80, symbol: "฿" },
  "New Zealand": { code: "NZD", rate: 1.68, symbol: "$" },
  "USA": { code: "USD", rate: 1.00, symbol: "$" },
  "Australia": { code: "AUD", rate: 1.55, symbol: "$" },
  "Egypt": { code: "EGP", rate: 47.50, symbol: "£" },
  "Brazil": { code: "BRL", rate: 5.15, symbol: "R$" },
  "South Africa": { code: "ZAR", rate: 18.90, symbol: "R" },
  "Peru": { code: "PEN", rate: 3.73, symbol: "S/" }
};

export const formatDualCurrency = (usdPrice, country) => {
  const currencyInfo = CURRENCIES[country];
  if (!currencyInfo || country === 'USA') {
    return `$${usdPrice.toLocaleString()}`;
  }
  
  const localPrice = Math.round(usdPrice * currencyInfo.rate);
  return `$${usdPrice.toLocaleString()} (${currencyInfo.symbol}${localPrice.toLocaleString()})`;
};
