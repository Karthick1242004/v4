import { create } from 'zustand';

interface Recipe {
  id: string;
  title: string;
  description: string;
  totalCalories: number | string;
  tags: string[];
  category: 'Dinner' | 'Dessert' | 'Appetizer';
  cuisine: 'Italian' | 'Mexican' | 'American' | 'Asian';
  ingredients: Array<{ name: string; quantity: string; unit: string }>;
}

interface PinnedRecipeState {
  pinnedRecipes: Recipe[];
  togglePin: (recipe: Recipe) => void;
}

export const usePinnedRecipeStore = create<PinnedRecipeState>((set, get) => ({
  pinnedRecipes: [],

  togglePin: (recipe: Recipe) => {
    const { pinnedRecipes } = get();
    const isAlreadyPinned = pinnedRecipes.some(p => p.id === recipe.id);

    const newPinnedRecipes = isAlreadyPinned
      ? pinnedRecipes.filter(p => p.id !== recipe.id)
      : [...pinnedRecipes, recipe];
    
    set({ pinnedRecipes: newPinnedRecipes });
  },
}));
