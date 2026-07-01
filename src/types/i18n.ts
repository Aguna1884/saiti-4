export type Locale = 'ka' | 'en';

export interface Dictionary {
  metadata: {
    title: string;
    description: string;
  };
  nav: {
    dashboard: string;
    inflation: string;
    goods: string;
    settings: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    lastUpdated: string;
    yearRange: string;
    allGoods: string;
    goodsPrices: string;
    macroInflation: string;
    correlationAnalysis: string;
    correlationText: string;
    themeLight: string;
    themeDark: string;
    currency: string;
  };
  metrics: {
    avgInflation: string;
    maxInflation: string;
    avgGoodsChange: string;
    gdpGrowth: string;
    currentValue: string;
    percentageChange: string;
    highestPriceYear: string;
    lowestPriceYear: string;
    cagrLabel: string;
  };
  goods: {
    eggs: string;
    bread: string;
    fuel: string;
    milk: string;
    meat: string;
    eggsDesc: string;
    breadDesc: string;
    fuelDesc: string;
    milkDesc: string;
    meatDesc: string;
  };
  charts: {
    priceOverTime: string;
    inflationOverTime: string;
    correlationChart: string;
    year: string;
    priceGel: string;
    ratePercent: string;
    value: string;
  };
  inflation: {
    headlineInflation: string;
    foodInflation: string;
    energyInflation: string;
    gdpGrowthRate: string;
    headlineDesc: string;
    foodDesc: string;
    energyDesc: string;
    gdpDesc: string;
  };
}
