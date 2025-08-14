import { ItemNutrition, UserPrefs } from './types';

export function recommend(items: ItemNutrition[], prefs: UserPrefs) {
  const singles = [...items].sort((a, b) => b.score - a.score).slice(0, 3);
  const pairings: { itemIds: string[]; score: number; reason: string }[] = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const score = (items[i].score + items[j].score) / 2;
      pairings.push({
        itemIds: [items[i].id, items[j].id],
        score,
        reason: 'Balanced pairing',
      });
    }
  }
  pairings.sort((a, b) => b.score - a.score);
  return { singles, pairings: pairings.slice(0, 3) };
}
