import { TimeSeriesData, MacroMetric, ProductPriceData, PurchasingPowerData } from '@/types/dashboard';

// 1. TimeSeriesData representing cumulative inflation trending up to +177% in 2026
// Note: This matches the cumulative inflation index plot points
export const mainChartData: TimeSeriesData = [
  { year: '2012', value: 0 },
  { year: '2013', value: -0.5 },
  { year: '2014', value: 2.6 },
  { year: '2015', value: 6.7 },
  { year: '2016', value: 8.9 },
  { year: '2017', value: 15.4 },
  { year: '2018', value: 18.4 },
  { year: '2019', value: 24.2 },
  { year: '2020', value: 30.7 },
  { year: '2021', value: 43.3 },
  { year: '2022', value: 60.3 },
  { year: '2023', value: 76.5 },
  { year: '2024', value: 110.2 },
  { year: '2025', value: 142.8 },
  { year: '2026', value: 177.0 }
];

// 2. MacroMetric list aligned with NBG rates, pension, and budget stats from saiti_2
export const macroMetrics: MacroMetric[] = [
  {
    id: 'cpi_inflation',
    title_ka: 'ინფლაცია (ჯამური)',
    title_en: 'Inflation (Total)',
    value: '+177%',
    delta: 177.0, // price increase -> bad
    dateRange: '2012-2026'
  },
  {
    id: 'bread_price',
    title_ka: 'პურის ფასი',
    title_en: 'Bread Price',
    value: '+161%',
    delta: 161.0, // price increase -> bad
    dateRange: '2012-2026'
  },
  {
    id: 'fuel_price',
    title_ka: 'საწვავის ფასი',
    title_en: 'Fuel Price',
    value: '+234%',
    delta: 234.0, // price increase -> bad
    dateRange: '2012-2026'
  },
  {
    id: 'avg_wage',
    title_ka: 'საშუალო ხელფასი',
    title_en: 'Average Salary',
    value: '+312%',
    delta: 312.0, // wage growth -> good
    dateRange: '2012-2026'
  },
  {
    id: 'population',
    title_ka: 'მოსახლეობა',
    title_en: 'Population',
    value: '-0.2%',
    delta: -0.2, // population decline -> bad
    dateRange: '2012-2026'
  },
  {
    id: 'purchasing_power',
    title_ka: 'მსყიდველუნარიანობა',
    title_en: 'Purchasing Power',
    value: '-35%',
    delta: -35.0, // purchasing power decrease -> bad
    dateRange: '2012 vs 2026'
  }
];

// 3. ProductPriceData showing comparative values mapped from the mockup
export const productPrices: ProductPriceData[] = [
  {
    id: 'bread',
    name_ka: 'პური',
    name_en: 'Bread',
    unit_ka: '1 ცალი',
    unit_en: '1 piece',
    price_2012: 0.40,
    price_2026: 1.05,
    percentageChange: 161.0,
    iconName: 'bread'
  },
  {
    id: 'eggs',
    name_ka: 'კვერცხი',
    name_en: 'Eggs',
    unit_ka: '1 ცალი',
    unit_en: '1 piece',
    price_2012: 0.10,
    price_2026: 0.26,
    percentageChange: 160.0,
    iconName: 'eggs'
  },
  {
    id: 'fuel',
    name_ka: 'საწვავი',
    name_en: 'Fuel',
    unit_ka: '1 ლიტრი',
    unit_en: '1 liter',
    price_2012: 2.22,
    price_2026: 7.40,
    percentageChange: 234.0,
    iconName: 'fuel'
  }
];

// 4. PurchasingPowerData showing 100 GEL affordances comparing 2012 vs 2026
export const purchasingPowerRecords: PurchasingPowerData[] = [
  {
    year: '2012',
    baseAmountGEL: 100,
    itemsYield: [
      {
        quantity: 60,
        itemName: 'პური',
        itemNameEn: 'Breads'
      },
      {
        quantity: 25,
        itemName: 'ლიტრი საწვავი',
        itemNameEn: 'Liters Fuel'
      },
      {
        quantity: 40,
        itemName: 'ლიტრი რძე',
        itemNameEn: 'Liters Milk'
      },
      {
        quantity: 10,
        itemName: 'კგ ხორცი',
        itemNameEn: 'kg Meat'
      }
    ]
  },
  {
    year: '2026',
    baseAmountGEL: 100,
    itemsYield: [
      {
        quantity: 32,
        itemName: 'პური',
        itemNameEn: 'Breads'
      },
      {
        quantity: 15,
        itemName: 'ლიტრი საწვავი',
        itemNameEn: 'Liters Fuel'
      },
      {
        quantity: 20,
        itemName: 'ლიტრი რძე',
        itemNameEn: 'Liters Milk'
      },
      {
        quantity: 5,
        itemName: 'კგ ხორცი',
        itemNameEn: 'kg Meat'
      }
    ]
  }
];
