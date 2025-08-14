import { Item, ItemNutrition, UserPrefs } from './types';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export async function parseMenu(image: string): Promise<Item[]> {
  const res = await fetch(`${API_URL}/vision/parse-menu`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image }),
  });
  const data = await res.json();
  return data.items;
}

export async function analyzeNutrition(items: Item[]): Promise<ItemNutrition[]> {
  const res = await fetch(`${API_URL}/nutrition/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items }),
  });
  const data = await res.json();
  return data.items;
}

export async function getRecommendations(items: ItemNutrition[], prefs: UserPrefs) {
  const res = await fetch(`${API_URL}/recommend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items, prefs }),
  });
  return res.json();
}

export async function speak(text: string) {
  const res = await fetch(`${API_URL}/tts/speak`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  return res.json();
}
