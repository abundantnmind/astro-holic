import { Item, ItemNutrition } from './types';

export function estimateNutrition(items: Item[]): ItemNutrition[] {
  return items.map((item) => {
    const name = item.name.toLowerCase();
    let calories = 500;
    if (name.includes('salad') || name.includes('grilled')) calories = 300;
    if (name.includes('fried') || name.includes('cream')) calories = 800;

    const protein = (calories * 0.2) / 4;
    const carbs = (calories * 0.5) / 4;
    const fat = (calories * 0.3) / 9;
    const score = Math.max(0, 100 - (calories - 300) / 5);

    return {
      ...item,
      calories,
      protein_g: protein,
      carbs_g: carbs,
      fat_g: fat,
      score,
      reason: 'Heuristic score',
    };
  });
}

export function summarize(items: ItemNutrition[]) {
  const totals = items.reduce(
    (acc, i) => {
      acc.calories += i.calories;
      acc.protein_g += i.protein_g;
      acc.carbs_g += i.carbs_g;
      acc.fat_g += i.fat_g;
      return acc;
    },
    { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 }
  );

  const totalMacros = totals.protein_g + totals.carbs_g + totals.fat_g;
  const pct = totalMacros
    ? {
        protein: (totals.protein_g / totalMacros) * 100,
        carbs: (totals.carbs_g / totalMacros) * 100,
        fat: (totals.fat_g / totalMacros) * 100,
      }
    : { protein: 0, carbs: 0, fat: 0 };

  return { ...totals, pct };
}
