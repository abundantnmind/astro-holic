export type Money = { amount: number; currency: string };

export type Item = {
  id: string;
  name: string;
  description?: string;
  price?: Money;
};

export type ItemNutrition = Item & {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  score: number;
  reason: string;
};

export type UserPrefs = {
  budget?: Money;
  dietTags: ("vegetarian" | "vegan" | "keto" | "paleo" | "gluten_free")[];
  avoidIngredients: string[];
  targetCalories?: number;
};
