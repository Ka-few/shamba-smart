// app/storage/db.ts

// ---------- INPUTS (EXPENSES) ----------
export type InputCategory = "Vegetables" | "Cereals" | "Poultry";

export interface Input {
  id: string;
  category: InputCategory;
  item: string;
  quantity: number;
  cost: number; // KES
  date: string; // ISO string
}

// ---------- LABOUR ----------
export type LabourTask =
  | "Planting"
  | "Harvesting"
  | "Feeding"
  | "Cleaning"
  | "Other";

export interface Labour {
  id: string;
  task: LabourTask;
  days: number;
  amount: number; // KES
  date: string;
}

// ---------- SALES (INCOME) ----------
export interface Sale {
  id: string;
  product: string;
  quantity: number;
  amount: number; // KES
  market?: string;
  date: string;
}

// ---------- LIVESTOCK ----------
export type LivestockType = "Chicken" | "Duck" | "Turkey";

export interface LivestockEntry {
  id: string;
  type: LivestockType;
  eggsCollected: number;
  birdsLost: number;
  feedUsed?: number;
  date: string;
}

// ---------- MARKET PRICES ----------
export interface MarketPrice {
  id: string;
  product: string;
  market: string;
  price: number; // KES
  date: string;
}

// ---------- ROOT DATABASE ----------
export interface LocalDB {
  inputs: Input[];
  labour: Labour[];
  sales: Sale[];
  livestock: LivestockEntry[];
  marketPrices: MarketPrice[];
}

// ---------- EMPTY DATABASE ----------
export const EMPTY_DB: LocalDB = {
  inputs: [],
  labour: [],
  sales: [],
  livestock: [],
  marketPrices: [],
};
