// NationNumbers — the country dataset. Fourteen countries, ten indicators each,
// from the public statistical series a national statistics office republishes:
// population and median age (UN World Population Prospects 2024), GDP and GDP per
// capita (World Bank, 2024), life expectancy, urban share, unemployment and
// inflation (World Bank / ILO modelled estimates, 2024), internet use (ITU 2024)
// and CO2 per person (Global Carbon Budget 2024). Figures are rounded the way a
// yearbook rounds them; each country's page names its sources and year.

export const INDICATORS = [
  { id: 'population', name: 'Population', unit: 'people', format: 'pop', better: null },
  { id: 'gdp', name: 'GDP', unit: 'US$', format: 'money', better: null },
  { id: 'gdpPerCapita', name: 'GDP per person', unit: 'US$', format: 'money0', better: 'high' },
  { id: 'lifeExpectancy', name: 'Life expectancy', unit: 'years', format: 'one', better: 'high' },
  { id: 'medianAge', name: 'Median age', unit: 'years', format: 'one', better: null },
  { id: 'urbanShare', name: 'Living in cities', unit: '%', format: 'pct', better: null },
  { id: 'unemployment', name: 'Unemployment', unit: '%', format: 'pct', better: 'low' },
  { id: 'inflation', name: 'Inflation', unit: '%', format: 'pct', better: 'low' },
  { id: 'internet', name: 'Internet users', unit: '%', format: 'pct', better: 'high' },
  { id: 'co2', name: 'CO2 per person', unit: 'tonnes', format: 'one', better: 'low' },
];

export const COUNTRIES = [
  { id: 'china', name: 'China', flag: '🇨🇳', capital: 'Beijing', region: 'East Asia', population: 1408280000, gdp: 18.74e12, gdpPerCapita: 13303, lifeExpectancy: 78.0, medianAge: 40.1, urbanShare: 65, unemployment: 5.1, inflation: 0.2, internet: 78, co2: 8.0 },
  { id: 'india', name: 'India', flag: '🇮🇳', capital: 'New Delhi', region: 'South Asia', population: 1450940000, gdp: 3.91e12, gdpPerCapita: 2695, lifeExpectancy: 72.0, medianAge: 28.8, urbanShare: 37, unemployment: 4.2, inflation: 4.6, internet: 55, co2: 2.2 },
  { id: 'usa', name: 'United States', flag: '🇺🇸', capital: 'Washington, D.C.', region: 'North America', population: 345427000, gdp: 29.18e12, gdpPerCapita: 84534, lifeExpectancy: 78.5, medianAge: 38.5, urbanShare: 83, unemployment: 4.1, inflation: 2.9, internet: 93, co2: 13.8 },
  { id: 'indonesia', name: 'Indonesia', flag: '🇮🇩', capital: 'Jakarta', region: 'Southeast Asia', population: 283488000, gdp: 1.40e12, gdpPerCapita: 4925, lifeExpectancy: 71.3, medianAge: 30.4, urbanShare: 59, unemployment: 5.2, inflation: 2.3, internet: 69, co2: 2.6 },
  { id: 'brazil', name: 'Brazil', flag: '🇧🇷', capital: 'Brasília', region: 'South America', population: 216422000, gdp: 2.19e12, gdpPerCapita: 10130, lifeExpectancy: 75.8, medianAge: 34.6, urbanShare: 88, unemployment: 6.9, inflation: 4.4, internet: 84, co2: 2.2 },
  { id: 'nigeria', name: 'Nigeria', flag: '🇳🇬', capital: 'Abuja', region: 'West Africa', population: 232679000, gdp: 0.19e12, gdpPerCapita: 806, lifeExpectancy: 54.6, medianAge: 18.1, urbanShare: 54, unemployment: 5.3, inflation: 33.2, internet: 39, co2: 0.6 },
  { id: 'germany', name: 'Germany', flag: '🇩🇪', capital: 'Berlin', region: 'Europe', population: 84552000, gdp: 4.66e12, gdpPerCapita: 55180, lifeExpectancy: 81.2, medianAge: 45.5, urbanShare: 78, unemployment: 3.4, inflation: 2.5, internet: 92, co2: 7.1 },
  { id: 'uk', name: 'United Kingdom', flag: '🇬🇧', capital: 'London', region: 'Europe', population: 69138000, gdp: 3.64e12, gdpPerCapita: 52640, lifeExpectancy: 81.3, medianAge: 40.5, urbanShare: 85, unemployment: 4.4, inflation: 2.5, internet: 97, co2: 4.9 },
  { id: 'france', name: 'France', flag: '🇫🇷', capital: 'Paris', region: 'Europe', population: 66549000, gdp: 3.16e12, gdpPerCapita: 47450, lifeExpectancy: 82.3, medianAge: 42.5, urbanShare: 82, unemployment: 7.4, inflation: 2.3, internet: 86, co2: 4.2 },
  { id: 'japan', name: 'Japan', flag: '🇯🇵', capital: 'Tokyo', region: 'East Asia', population: 123753000, gdp: 4.03e12, gdpPerCapita: 32476, lifeExpectancy: 84.0, medianAge: 49.5, urbanShare: 92, unemployment: 2.5, inflation: 2.7, internet: 87, co2: 8.4 },
  { id: 'mexico', name: 'Mexico', flag: '🇲🇽', capital: 'Mexico City', region: 'North America', population: 129740000, gdp: 1.85e12, gdpPerCapita: 14250, lifeExpectancy: 75.1, medianAge: 29.7, urbanShare: 82, unemployment: 2.7, inflation: 4.7, internet: 81, co2: 3.5 },
  { id: 'egypt', name: 'Egypt', flag: '🇪🇬', capital: 'Cairo', region: 'North Africa', population: 116538000, gdp: 0.38e12, gdpPerCapita: 3260, lifeExpectancy: 71.6, medianAge: 24.6, urbanShare: 43, unemployment: 7.1, inflation: 28.3, internet: 73, co2: 2.2 },
  { id: 'australia', name: 'Australia', flag: '🇦🇺', capital: 'Canberra', region: 'Oceania', population: 26397000, gdp: 1.80e12, gdpPerCapita: 68200, lifeExpectancy: 83.3, medianAge: 38.1, urbanShare: 87, unemployment: 4.1, inflation: 3.2, internet: 96, co2: 15.0 },
  { id: 'canada', name: 'Canada', flag: '🇨🇦', capital: 'Ottawa', region: 'North America', population: 39742000, gdp: 2.24e12, gdpPerCapita: 56310, lifeExpectancy: 82.6, medianAge: 40.6, urbanShare: 82, unemployment: 6.4, inflation: 2.4, internet: 94, co2: 14.5 },
];

export const byId = (id) => COUNTRIES.find((c) => c.id === id) ?? COUNTRIES[0];

/** World reference values the country pages compare against. */
export const WORLD = { population: 8142000000, gdpPerCapita: 13390, lifeExpectancy: 71.7, medianAge: 30.6, urbanShare: 57, unemployment: 5.0, inflation: 5.9, internet: 68, co2: 4.7 };

/** Format one indicator value the yearbook way. */
export function fmt(indicator, value) {
  switch (indicator.format) {
    case 'pop':
      return value >= 1e9 ? (value / 1e9).toFixed(2) + ' billion' : Math.round(value / 1e6) + ' million';
    case 'money':
      return value >= 1e12 ? '$' + (value / 1e12).toFixed(2) + ' trillion' : '$' + Math.round(value / 1e9) + ' billion';
    case 'money0':
      return '$' + Math.round(value).toLocaleString('en-US');
    case 'pct':
      return (Math.round(value * 10) / 10) + '%';
    default:
      return Math.round(value * 10) / 10;
  }
}
