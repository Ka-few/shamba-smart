// app/storage/crud.ts

import { loadDB, saveDB } from "./storage";
import {
  Input,
  Labour,
  Sale,
  LivestockEntry,
  MarketPrice,
  LocalDB,
} from "./db";

// ---------- UTIL ----------
function generateId(): string {
  return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

// ---------- INPUTS ----------
export async function addInput(data: Omit<Input, "id">): Promise<void> {
  const db = await loadDB();
  const newItem: Input = { id: generateId(), ...data };

  db.inputs.push(newItem);
  await saveDB(db);
}

export async function getInputs(): Promise<Input[]> {
  const db = await loadDB();
  return db.inputs;
}

export async function deleteInput(id: string): Promise<void> {
  const db = await loadDB();
  db.inputs = db.inputs.filter((item) => item.id !== id);
  await saveDB(db);
}

// ---------- LABOUR ----------
export async function addLabour(data: Omit<Labour, "id">): Promise<void> {
  const db = await loadDB();
  const newItem: Labour = { id: generateId(), ...data };

  db.labour.push(newItem);
  await saveDB(db);
}

export async function getLabour(): Promise<Labour[]> {
  const db = await loadDB();
  return db.labour;
}

export async function deleteLabour(id: string): Promise<void> {
  const db = await loadDB();
  db.labour = db.labour.filter((item) => item.id !== id);
  await saveDB(db);
}

// ---------- SALES ----------
export async function addSale(data: Omit<Sale, "id">): Promise<void> {
  const db = await loadDB();
  const newItem: Sale = { id: generateId(), ...data };

  db.sales.push(newItem);
  await saveDB(db);
}

export async function getSales(): Promise<Sale[]> {
  const db = await loadDB();
  return db.sales;
}

export async function deleteSale(id: string): Promise<void> {
  const db = await loadDB();
  db.sales = db.sales.filter((item) => item.id !== id);
  await saveDB(db);
}

// ---------- LIVESTOCK ----------
export async function addLivestockEntry(
  data: Omit<LivestockEntry, "id">
): Promise<void> {
  const db = await loadDB();
  const newItem: LivestockEntry = { id: generateId(), ...data };

  db.livestock.push(newItem);
  await saveDB(db);
}

export async function getLivestock(): Promise<LivestockEntry[]> {
  const db = await loadDB();
  return db.livestock;
}

export async function deleteLivestockEntry(id: string): Promise<void> {
  const db = await loadDB();
  db.livestock = db.livestock.filter((item) => item.id !== id);
  await saveDB(db);
}

// ---------- MARKET PRICES ----------
export async function addMarketPrice(
  data: Omit<MarketPrice, "id">
): Promise<void> {
  const db = await loadDB();
  const newItem: MarketPrice = { id: generateId(), ...data };

  db.marketPrices.push(newItem);
  await saveDB(db);
}

export async function getMarketPrices(): Promise<MarketPrice[]> {
  const db = await loadDB();
  return db.marketPrices;
}

export async function deleteMarketPrice(id: string): Promise<void> {
  const db = await loadDB();
  db.marketPrices = db.marketPrices.filter((item) => item.id !== id);
  await saveDB(db);
}

export { loadDB };

