export interface PricePoint {
  year: number;     // Range: 2012 - 2026
  eggs: number;     // Price for 10-pack in GEL
  bread: number;    // Price for 1 loaf in GEL
  fuel: number;     // Price for 1 liter of Regular Petrol in GEL
  milk: number;     // Price for 1 liter of Milk in GEL
  meat: number;     // Price for 1 kg of Beef in GEL
}

export interface InflationPoint {
  year: number;              // Range: 2012 - 2026
  headlineInflation: number; // General consumer price index change (%)
  foodInflation: number;     // CPI Food subgroup change (%)
  energyInflation: number;   // CPI Utility/Energy subgroup change (%)
  gdpGrowthRate: number;     // Real GDP growth rate (%)
}

export type GoodsKey = 'eggs' | 'bread' | 'fuel' | 'milk' | 'meat';
export type InflationKey = 'headlineInflation' | 'foodInflation' | 'energyInflation' | 'gdpGrowthRate';
