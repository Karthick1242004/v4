const recipeCache = {
    data: null,
    lastFetched: null,
  };
  
  export const shouldFetchRecipes = () => {
    return recipeCache.data === null;
  };
  
  export const getCachedRecipes = () => {
    console.log("Loading recipes from cache...");
    return recipeCache.data;
  };
  
  export const cacheRecipes = (recipes) => {
    console.log("Saving recipes to cache...");
    recipeCache.data = recipes;
    recipeCache.lastFetched = new Date();
  };
  