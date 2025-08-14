import assert from 'node:assert';
import { estimateNutrition, summarize } from '../src/nutrition';
import { Item } from '../src/types';

const items: Item[] = [
  { id: '1', name: 'Grilled Salmon' },
  { id: '2', name: 'Fried Chicken' },
];

const nutrition = estimateNutrition(items);
assert.equal(nutrition.length, 2);
assert.ok(nutrition[0].calories > 0);

const total = summarize(nutrition);
assert.ok(total.calories > 0);

console.log('nutrition tests passed');
