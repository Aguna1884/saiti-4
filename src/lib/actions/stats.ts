import { PricePoint, InflationPoint, GoodsKey, InflationKey } from '@/types/data';

/**
 * Calculates Compound Annual Growth Rate (CAGR)
 */
export function calculateCAGR(startVal: number, endVal: number, years: number): number {
  if (startVal <= 0 || years <= 0) return 0;
  return Math.pow(endVal / startVal, 1 / years) - 1;
}

/**
 * Calculates average value of a numeric key in an array
 */
export function calculateAverage<T>(data: T[], key: keyof T): number {
  if (!data.length) return 0;
  const sum = data.reduce((acc, curr) => acc + (Number(curr[key]) || 0), 0);
  return sum / data.length;
}

/**
 * Finds peak and minimum values along with their corresponding years
 */
export function findMinMax<T extends { year: number }>(
  data: T[],
  key: keyof T
): { min: number; minYear: number; max: number; maxYear: number } {
  if (!data.length) {
    return { min: 0, minYear: 0, max: 0, maxYear: 0 };
  }

  let minVal = Number(data[0][key]) || 0;
  let minYear = data[0].year;
  let maxVal = Number(data[0][key]) || 0;
  let maxYear = data[0].year;

  for (let i = 1; i < data.length; i++) {
    const val = Number(data[i][key]) || 0;
    if (val < minVal) {
      minVal = val;
      minYear = data[i].year;
    }
    if (val > maxVal) {
      maxVal = val;
      maxYear = data[i].year;
    }
  }

  return { min: minVal, minYear, max: maxVal, maxYear };
}

/**
 * Calculates Pearson Correlation Coefficient between a commodity and an inflation indicator.
 * We correlate the annual rate of change of the commodity with the inflation rate.
 */
export function calculateCorrelation(
  goods: PricePoint[],
  inflation: InflationPoint[],
  goodsKey: GoodsKey,
  inflationKey: InflationKey
): number {
  // We need at least 2 points to correlate
  if (goods.length < 2 || inflation.length < 2) return 0;

  // Align data by year
  const aligned: { x: number; y: number }[] = [];
  
  // To match inflation rate (which is already a % change), we should calculate the
  // year-over-year percentage change of the commodity price.
  // For year T, YoY change = (Price_T - Price_T-1) / Price_T-1 * 100
  for (let i = 1; i < goods.length; i++) {
    const prevGood = goods[i - 1];
    const currGood = goods[i];
    const year = currGood.year;

    const infPoint = inflation.find((p) => p.year === year);
    if (infPoint) {
      const priceYoY = ((currGood[goodsKey] - prevGood[goodsKey]) / prevGood[goodsKey]) * 100;
      const inflationVal = infPoint[inflationKey];
      aligned.push({ x: priceYoY, y: inflationVal });
    }
  }

  if (aligned.length < 2) return 0;

  // Calculate means
  const xMean = aligned.reduce((sum, p) => sum + p.x, 0) / aligned.length;
  const yMean = aligned.reduce((sum, p) => sum + p.y, 0) / aligned.length;

  // Calculate terms for Pearson formula
  let num = 0;
  let denX = 0;
  let denY = 0;

  for (const p of aligned) {
    const dx = p.x - xMean;
    const dy = p.y - yMean;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }

  if (denX === 0 || denY === 0) return 0;

  return num / Math.sqrt(denX * denY);
}

/**
 * Combine goods and inflation data for easy charting and filtering
 */
export function getCombinedData(
  goods: PricePoint[],
  inflation: InflationPoint[]
) {
  return goods.map((g) => {
    const inf = inflation.find((i) => i.year === g.year) || {
      headlineInflation: 0,
      foodInflation: 0,
      energyInflation: 0,
      gdpGrowthRate: 0,
    };
    return {
      year: g.year,
      // Goods
      eggs: g.eggs,
      bread: g.bread,
      fuel: g.fuel,
      milk: g.milk,
      meat: g.meat,
      // Macro
      headlineInflation: inf.headlineInflation,
      foodInflation: inf.foodInflation,
      energyInflation: inf.energyInflation,
      gdpGrowthRate: inf.gdpGrowthRate,
    };
  });
}
