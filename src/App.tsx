import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home, { Recipe } from './components/Home';
import RecipeBuilder from './components/RecipeBuilder';
import PantryManager from './components/PantryManager';
import RecipeDetailPage from './components/RecipeDetail/RecipeDetailPage';
import { RecipeProvider } from './context/RecipeContext';

const INITIAL_RECIPES: Recipe[] = [
  { id: '1', title: 'Classic Pasta Carbonara', description: '...', totalCalories: 650, tags: [], category: 'Dinner', cuisine: 'Italian', ingredients: [{ name: 'Pasta', quantity: '200', unit: 'g' }], imageUrl: 'https://placehold.co/600x400/F4B400/FFF?text=Pasta' },
  { id: '2', title: 'Spicy Vegan Curry', description: '...', totalCalories: 320, tags: ['Vegan', 'Spicy'], category: 'Dinner', cuisine: 'Asian', ingredients: [{ name: 'Tofu', quantity: '1', unit: 'block' }], imageUrl: 'https://placehold.co/600x400/DB4437/FFF?text=Curry' },
  { id: '3', title: 'Chocolate Lava Cake', description: '...', totalCalories: 480, tags: ['Dessert'], category: 'Dessert', cuisine: 'American', ingredients: [{ name: 'Chocolate', quantity: '100', unit: 'g' }], imageUrl: 'https://placehold.co/600x400/0F9D58/FFF?text=Cake' },
];

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);

  const addRecipe = (newRecipe: Omit<Recipe, 'id'>) => {
    const recipeWithId = { ...newRecipe, id: `new-${Date.now()}` };
    setRecipes(prev => [recipeWithId, ...prev]);
  };

  const updateRecipe = (updatedRecipe: Recipe) => {
    setRecipes(prev => prev.map(r => r.id === updatedRecipe.id ? updatedRecipe : r));
  };

  return (
    <RecipeProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 font-sans">
          <Routes>
            <Route path="/" element={<Home recipes={recipes} />} />
            <Route path="/recipe/:recipeId" element={<RecipeDetailPage allRecipes={recipes} />} />
            <Route path="/create" element={<RecipeBuilder allRecipes={recipes} onAddRecipe={addRecipe} onUpdateRecipe={updateRecipe} />} />
            <Route path="/edit/:recipeId" element={<RecipeBuilder allRecipes={recipes} onAddRecipe={addRecipe} onUpdateRecipe={updateRecipe} />} />
            <Route path="/fork/:recipeId" element={<RecipeBuilder allRecipes={recipes} onAddRecipe={addRecipe} onUpdateRecipe={updateRecipe} />} />
            <Route path="/pantry" element={<PantryManager />} />
          </Routes>
        </div>
      </Router>
    </RecipeProvider>
  );
}

export default App;
