import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Loader2, Pin, Refrigerator, Search, Tag } from 'lucide-react';
import RecipeCard from './RecipeCard';
import { usePinnedRecipeStore } from '../store/pinnedRecipeStore';
import { useRecipeSorting } from '../hooks/useRecipeSorting';
import { shouldFetchRecipes, getCachedRecipes, cacheRecipes } from '../utils/cache';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  totalCalories: number | string;
  tags: string[];
  category: 'Dinner' | 'Dessert' | 'Appetizer';
  cuisine: 'Italian' | 'Mexican' | 'American' | 'Asian';
  ingredients: Array<{ name: string; quantity: string; unit: string }>;
  imageUrl?: string;
}

interface HomeProps {
  recipes: Recipe[];
}

const ALL_TAGS = ['Vegan', 'Dessert', 'Quick Meal', 'Spicy'];

const Home: React.FC<HomeProps> = ({ recipes: initialRecipes }) => {
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  
  // Filters and other UI state remain the same
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  
  const togglePin = usePinnedRecipeStore(state => state.togglePin);
  const pinnedRecipes = usePinnedRecipeStore(state => state.pinnedRecipes);
  const { sortedRecipes } = useRecipeSorting(allRecipes);

  const loadRecipes = useCallback(async () => {
    setLoading(true);
    setError(null);

    if (shouldFetchRecipes()) {
      console.log("Cache is empty. Fetching from API...");
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        if (Math.random() > 0.5) {
          const mockRecipes: Recipe[] = [
            { id: '1', title: 'Classic Pasta Carbonara', description: '...', totalCalories: 650, tags: [], category: 'Dinner', cuisine: 'Italian', ingredients: [], imageUrl: 'https://placehold.co/600x400/F4B400/FFF?text=Pasta' },
            { id: '2', title: 'Spicy Vegan Curry', description: '...', totalCalories: 320, tags: ['Vegan', 'Spicy'], category: 'Dinner', cuisine: 'Asian', ingredients: [], imageUrl: 'https://placehold.co/600x400/DB4437/FFF?text=Curry' },
            { id: '3', title: 'Chocolate Lava Cake', description: '...', totalCalories: 480, tags: ['Dessert'], category: 'Dessert', cuisine: 'American', ingredients: [], imageUrl: 'https://placehold.co/600x400/0F9D58/FFF?text=Cake' },
          ];
          cacheRecipes(mockRecipes);
          setAllRecipes(mockRecipes);
        } else {
          throw new Error("API request failed. Please try again later.");
        }
      } catch (err) {
        setError(err.message);
        setAllRecipes([]);
      }
    } else {
      setAllRecipes(getCachedRecipes());
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  const handleTagClick = (tag: string) => {
    const newTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];
    setSelectedTags(newTags);
  };

  const { pinnedAndFiltered, unpinnedAndFiltered } = useMemo(() => {
    const pinnedIds = new Set(pinnedRecipes.map(p => p.id));
    
    const filtered = sortedRecipes.filter(recipe => {
      const matchesSearch = searchQuery ? recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) : true;
      const matchesCategory = selectedCategory ? recipe.category === selectedCategory : true;
      const matchesTags = selectedTags.length > 0 ? selectedTags.every(tag => recipe.tags.includes(tag)) : true;
      return matchesSearch && matchesCategory && matchesTags;
    });

    const pinned = [];
    const unpinned = [];
    for (const recipe of filtered) {
      if (pinnedIds.has(recipe.id)) pinned.push(recipe);
      else unpinned.push(recipe);
    }
    return { pinnedAndFiltered: pinned, unpinnedAndFiltered: unpinned };
  }, [sortedRecipes, pinnedRecipes, searchQuery, selectedTags, selectedCategory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Recipe Book</h1>
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/pantry')} className="inline-flex items-center px-4 py-2 text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200">
              <Refrigerator className="mr-2 h-5 w-5" /> My Pantry
            </button>
            <button onClick={() => navigate('/create')} className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-md">
              <Plus className="mr-2 h-5 w-5" /> Create New Recipe
            </button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center py-16"><Loader2 className="h-12 w-12 text-green-600 animate-spin" /></div>
        ) : error ? (
          <div className="text-center py-16 text-red-600 bg-red-50 rounded-lg">
            <h2 className="text-2xl font-semibold">An Error Occurred</h2>
            <p>{error}</p>
            <button onClick={loadRecipes} className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md">Retry</button>
          </div>
        ) : (
          <>
            <div className="mb-6 p-4 bg-white rounded-lg shadow space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search recipes..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"/>
                </div>
                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                  <option value="">All Categories</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Appetizer">Appetizer</option>
                </select>
              </div>
              <div className="flex items-center space-x-2 flex-wrap pt-4 border-t">
                <Tag className="h-5 w-5 text-gray-500 mr-2" />
                {ALL_TAGS.map(tag => (
                  <button key={tag} onClick={() => handleTagClick(tag)} className={`px-3 py-1 my-1 rounded-full text-sm font-medium transition-colors ${
                    selectedTags.includes(tag) ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}>{tag}</button>
                ))}
              </div>
            </div>

            {pinnedAndFiltered.length === 0 && unpinnedAndFiltered.length === 0 && (
              <div className="text-center py-16">
                <h2 className="text-2xl font-semibold">No Recipes Found</h2>
                <p>Try adjusting your filters or reloading the page.</p>
              </div>
            )}

            {pinnedAndFiltered.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Pin className="mr-3 h-6 w-6 text-yellow-500" /> Pinned Recipes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg-grid-cols-3 gap-8">
                  {pinnedAndFiltered.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} isPinned={true} onTogglePin={() => togglePin(recipe)} />
                  ))}
                </div>
              </div>
            )}

            {unpinnedAndFiltered.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">All Recipes</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg-grid-cols-3 gap-8">
                  {unpinnedAndFiltered.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} isPinned={false} onTogglePin={() => togglePin(recipe)} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Home;
