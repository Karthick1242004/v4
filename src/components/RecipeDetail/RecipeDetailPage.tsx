import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Recipe } from '../Home';
import { Loader2, ArrowLeft, Clock, Flame } from 'lucide-react';
import RatingStars from './RatingStars';

interface RecipeDetailPageProps {
  allRecipes: Recipe[];
}

const MOCK_RATINGS_DB: { [key: string]: number[] } = {
  '1': [4, 5, 4, 5],
  '2': [5, 5, 5],
  '3': [3, 4, 2],
};

const RecipeDetailPage: React.FC<RecipeDetailPageProps> = ({ allRecipes }) => {
  const { recipeId } = useParams<{ recipeId: string }>();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [ratings, setRatings] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    if (!recipeId) return;

    const recipeDetails = allRecipes.find(r => r.id === recipeId);
    if (recipeDetails) {
      setRecipe(recipeDetails);
      console.log(`A function to mark recipe ${recipeId} as viewed should be called here.`);
    }

    const fetchRatings = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setRatings(MOCK_RATINGS_DB[recipeId] || []);
    };

    fetchRatings();
    setIsLoading(false);
  }, [recipeId, allRecipes]);

  const handleNewRating = (newRating: number) => {
    const updatedRatings = [...ratings, newRating];
    setRatings(updatedRatings);
  };

  if (isLoading) {
    return <div className="flex justify-center py-16"><Loader2 className="h-12 w-12 text-green-600 animate-spin" /></div>;
  }

  if (!recipe) {
    return <div className="text-center py-16">Recipe not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <header className="mb-8">
        <button onClick={() => navigate('/')} className="flex items-center text-gray-600 hover:text-gray-900 mb-4">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Home
        </button>
      </header>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-64 object-cover" onError={(e) => e.currentTarget.src = 'https://placehold.co/600x400/CCCCCC/FFF?text=Image+Not+Found'}/>
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{recipe.title}</h1>
          <div className="flex items-center space-x-6 mb-4 text-gray-600">
            <div className="flex items-center"><Clock className="h-5 w-5 mr-2" /> 30 min</div>
            <div className="flex items-center"><Flame className="h-5 w-5 mr-2" /> {recipe.totalCalories} calories</div>
          </div>
          <p className="text-gray-700 mb-6">{recipe.description}</p>
          <div className="border-t pt-6">
            <h3 className="text-xl font-semibold mb-4">Rate this recipe</h3>
            <RatingStars ratings={ratings} onRate={handleNewRating} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailPage;
