import { create } from 'zustand';
import { Item, ItemNutrition } from './types';

type State = {
  items: Item[];
  nutrition: ItemNutrition[];
  setItems: (items: Item[]) => void;
  setNutrition: (nutrition: ItemNutrition[]) => void;
};

export const useAppState = create<State>((set) => ({
  items: [],
  nutrition: [],
  setItems: (items) => set({ items }),
  setNutrition: (nutrition) => set({ nutrition }),
}));
