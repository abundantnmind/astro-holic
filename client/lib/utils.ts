import { ItemNutrition } from './types';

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
