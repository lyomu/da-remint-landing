export type CurrencyMarket = {
  code: string;
  flagCode: string;
  country: string;
};

export type CoverageCountry = {
  name: string;
  flagCode: string;
};

export const sendCurrencies: CurrencyMarket[] = [
  { code: "USD", flagCode: "us", country: "United States" },
  { code: "CAD", flagCode: "ca", country: "Canada" },
  { code: "EUR", flagCode: "eu", country: "European Union" },
  { code: "GBP", flagCode: "gb", country: "United Kingdom" }
];

export const receiveCurrencies: CurrencyMarket[] = [
  { code: "CDF", flagCode: "cd", country: "Democratic Republic of the Congo" },
  { code: "NGN", flagCode: "ng", country: "Nigeria" },
  { code: "KES", flagCode: "ke", country: "Kenya" },
  { code: "GHS", flagCode: "gh", country: "Ghana" }
];

export const sendFromCountries: CoverageCountry[] = [
  { name: "Canada", flagCode: "ca" },
  { name: "United Kingdom", flagCode: "gb" },
  { name: "Europe", flagCode: "eu" }
];

export const sendToCountries: CoverageCountry[] = [
  { name: "Nigeria", flagCode: "ng" },
  { name: "Ghana", flagCode: "gh" },
  { name: "Senegal", flagCode: "sn" },
  { name: "Kenya", flagCode: "ke" },
  { name: "Uganda", flagCode: "ug" },
  { name: "Tanzania", flagCode: "tz" },
  { name: "Rwanda", flagCode: "rw" },
  { name: "Benin", flagCode: "bj" },
  { name: "Burkina Faso", flagCode: "bf" },
  { name: "Cameroon", flagCode: "cm" },
  { name: "Chad", flagCode: "td" },
  { name: "Ivory Coast", flagCode: "ci" },
  { name: "Equatorial Guinea", flagCode: "gq" },
  { name: "Gabon", flagCode: "ga" },
  { name: "Guinea", flagCode: "gn" },
  { name: "Guinea-Bissau", flagCode: "gw" },
  { name: "Republic of Congo", flagCode: "cg" },
  { name: "Togo", flagCode: "tg" }
];
