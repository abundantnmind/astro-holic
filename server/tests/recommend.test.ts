import assert from 'node:assert';
import { recommend } from '../src/recommend';
import { estimateNutrition } from '../src/nutrition';
import { Item, UserPrefs } from '../src/types';

const items: Item[] = [
  { id: '1', name: 'Grilled Salmon' },
  { id: '2', name: 'Fried Chicken' },
  { id: '3', name: 'Garden Salad' },
];

const nutrition = estimateNutrition(items);
const prefs: UserPrefs = { dietTags: [], avoidIngredients: [] };
const result = recommend(nutrition, prefs);
assert.equal(result.singles.length, 3);
assert.ok(result.pairings.length >= 1);

console.log('recommend tests passed');
