/** Every number on the site comes from the project repositories linked here. */
export const person = {
  name: 'Zain Hassan',
  email: 'zainh0277@gmail.com',
  whatsapp: "https://wa.me/923047364433?text=Hi%20Zain%2C%20I%20saw%20your%20portfolio%20and%20I'd%20like%20to%20talk.",
  github: 'https://github.com/zainh0277-art',
  linkedin: 'https://www.linkedin.com/in/zain-hassan-13859b371/',
  cv: '/Zain_Hassan_CV.pdf',
};

export const links = {
  ffc: 'https://github.com/zainh0277-art/FFC-Intelligence-Analytics',
  ffcData: 'https://github.com/zainh0277-art/FFC-Intelligence-Analytics/tree/main/Data',
  chips: 'https://github.com/zainh0277-art/semiconductor-sector-intelligence',
  chipsSql: 'https://github.com/zainh0277-art/semiconductor-sector-intelligence/tree/main/SQL',
  retailiq: 'https://retailiq-website.vercel.app',
  sql: 'https://github.com/zainh0277-art/sql-portfolio-challenge',
};

export const nav = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

/** Data/Cleaned/ffc_annual_clean.csv, unconsolidated results. */
export const ffcYears = [
  { year: 2022, revenue: 109.36, profit: 20.05, margin: 18.33, eps: 15.76 },
  { year: 2023, revenue: 159.47, profit: 29.67, margin: 18.61, eps: 23.32 },
  { year: 2024, revenue: 373.54, profit: 64.73, margin: 17.33, eps: 45.49 },
  { year: 2025, revenue: 432.41, profit: 73.56, margin: 17.01, eps: 51.69 },
];

/** Data/Cleaned/market_prices_clean.csv, 4 Jan 2021 to 31 Dec 2025, 1,255 days each.
 *  Same formulas as the SQL view: CAGR, yearly volatility (252 days), maximum drawdown. */
export const chips = [
  { ticker: 'NVDA', name: 'NVIDIA', cagr: 70.4, vol: 52.2, fall: -66.3 },
  { ticker: 'AVGO', name: 'Broadcom', cagr: 55.5, vol: 42.3, fall: -41.1 },
  { ticker: 'AMD', name: 'AMD', cagr: 18.4, vol: 52.4, fall: -65.4 },
  { ticker: 'QCOM', name: 'Qualcomm', cagr: 5.1, vol: 38.1, fall: -44.3 },
  { ticker: 'INTC', name: 'Intel', cagr: -3.9, vol: 46.2, fall: -70.8 },
];
