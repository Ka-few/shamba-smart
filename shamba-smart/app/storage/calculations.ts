// app/storage/calculations.ts

import { LocalDB, Input, Labour, Sale, LivestockEntry } from "./db";

/**
 * Sum expenses by month
 */
export function getMonthlyExpenses(db: LocalDB, month: number, year: number): number {
  return db.inputs
    .filter((i) => {
      const d = new Date(i.date);
      return d.getMonth() === month && d.getFullYear() === year;
    })
    .reduce((sum, i) => sum + i.cost, 0);
}

/**
 * Sum labour cost by month
 */
export function getMonthlyLabourCost(db: LocalDB, month: number, year: number): number {
  return db.labour
    .filter((l) => {
      const d = new Date(l.date);
      return d.getMonth() === month && d.getFullYear() === year;
    })
    .reduce((sum, l) => sum + l.amount, 0);
}

/**
 * Sum sales/income by month
 */
export function getMonthlyIncome(db: LocalDB, month: number, year: number): number {
  return db.sales
    .filter((s) => {
      const d = new Date(s.date);
      return d.getMonth() === month && d.getFullYear() === year;
    })
    .reduce((sum, s) => sum + s.amount, 0);
}

/**
 * Calculate net profit/loss
 */
export function getMonthlyProfit(db: LocalDB, month: number, year: number): number {
  const expenses = getMonthlyExpenses(db, month, year);
  const labour = getMonthlyLabourCost(db, month, year);
  const income = getMonthlyIncome(db, month, year);
  return income - (expenses + labour);
}

/**
 * Livestock summary by type
 */
export function getMonthlyLivestockSummary(
  db: LocalDB,
  month: number,
  year: number
): Record<string, { eggsCollected: number; birdsLost: number; feedUsed: number }> {
  const summary: Record<string, { eggsCollected: number; birdsLost: number; feedUsed: number }> = {};

  db.livestock
    .filter((l) => {
      const d = new Date(l.date);
      return d.getMonth() === month && d.getFullYear() === year;
    })
    .forEach((l) => {
      if (!summary[l.type]) {
        summary[l.type] = { eggsCollected: 0, birdsLost: 0, feedUsed: 0 };
      }
      summary[l.type].eggsCollected += l.eggsCollected;
      summary[l.type].birdsLost += l.birdsLost;
      summary[l.type].feedUsed += l.feedUsed || 0;
    });

  return summary;
}

/**
 * Generate simple insights (rule-based)
 */
export function generateInsights(db: LocalDB, month: number, year: number): string[] {
  const insights: string[] = [];

  const expenses = getMonthlyExpenses(db, month, year);
  const labour = getMonthlyLabourCost(db, month, year);
  const income = getMonthlyIncome(db, month, year);
  const profit = getMonthlyProfit(db, month, year);

  if (profit < 0) insights.push("You spent more than you earned this month.");
  if (labour > income * 0.5) insights.push("Labour costs are very high compared to income.");
  if (expenses > income * 0.5) insights.push("Farm input costs are very high compared to income.");

  // Compare poultry vs crops (simplified)
  const poultryIncome = db.sales
    .filter((s) => s.product.toLowerCase().includes("egg") || s.product.toLowerCase().includes("chicken"))
    .filter((s) => new Date(s.date).getMonth() === month && new Date(s.date).getFullYear() === year)
    .reduce((sum, s) => sum + s.amount, 0);

  const cropIncome = db.sales
    .filter((s) => !s.product.toLowerCase().includes("egg") && !s.product.toLowerCase().includes("chicken"))
    .filter((s) => new Date(s.date).getMonth() === month && new Date(s.date).getFullYear() === year)
    .reduce((sum, s) => sum + s.amount, 0);

  if (poultryIncome > cropIncome) insights.push("Poultry performed better than crops this month.");
  else if (cropIncome > poultryIncome) insights.push("Crops performed better than poultry this month.");

  return insights;
}
