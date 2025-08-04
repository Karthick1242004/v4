import { useState, useMemo, useCallback } from 'react';
import { Recipe } from '../components/Home';

export const useRecipeSorting = (recipes: Recipe[]) => {
  const [viewedTimestamps, setViewedTimestamps] = useState<{ [recipeId: string]: number }>({});

  const markAsViewed = useCallback((recipeId: string) => {
    setViewedTimestamps({
      ...viewedTimestamps,
      [recipeId]: Date.now(),
    });
  }, []);

  const sortedRecipes = useMemo(() => {
    return [...recipes].sort((a, b) => {
      const timeA = viewedTimestamps[a.id] || 0;
      const timeB = viewedTimestamps[b.id] || 0;
      return timeB - timeA;
    });
  }, [recipes, viewedTimestamps]);

  return { sortedRecipes, markAsViewed };
};
