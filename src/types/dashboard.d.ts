export interface TimeSeriesPoint {
  year: string;
  value: number;
}

export type TimeSeriesData = TimeSeriesPoint[];

export interface MacroMetric {
  id: string;
  title_ka: string;
  title_en: string;
  value: string;
  delta: number;
  dateRange: string;
}

export interface ProductPriceData {
  id: string;
  name_ka: string;
  name_en: string;
  unit_ka: string;
  unit_en: string;
  price_2012: number;
  price_2026: number;
  percentageChange: number;
  iconName: string;
}

export interface ItemsYieldDetail {
  quantity: number;
  itemName: string;
  itemNameEn?: string;
}

export interface PurchasingPowerData {
  year: string;
  baseAmountGEL: number;
  itemsYield: ItemsYieldDetail[];
}
