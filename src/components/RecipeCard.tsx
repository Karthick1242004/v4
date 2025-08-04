import React from 'react';
import { Flame, Edit, GitFork, Pin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Recipe } from '../Home';

interface RecipeCardProps {
  recipe: Recipe;
  isPinned: boolean;
  onTogglePin: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = React.memo(({ recipe, isPinned, onTogglePin }) => {
  const { id, title, description, totalCalories, imageUrl } = recipe;
  const navigate = useNavigate();
  const displayCalories = Number(totalCalories);

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    navigate(`/recipe/${id}`);
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden relative cursor-pointer"
      onClick={handleCardClick}
    >
      <button 
        onClick={onTogglePin}
        className={`absolute top-2 right-2 p-2 rounded-full z-10 transition-colors ${
          isPinned ? 'bg-yellow-400 text-white hover:bg-yellow-500' : 'bg-gray-300 bg-opacity-50 text-gray-700 hover:bg-yellow-200'
        }`}
        title={isPinned ? 'Unpin recipe' : 'Pin recipe'}
      >
        <Pin className={`h-5 w-5 ${isPinned ? 'fill-current' : ''}`} />
      </button>

      <img src={imageUrl} alt={title} className="w-full h-48 object-cover" onError={(e) => e.currentTarget.src = 'https://placehold.co/600x400/CCCCCC/FFF?text=Image+Not+Found'}/>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
            <Flame className="h-4 w-4 mr-1" />
            <span>{isNaN(displayCalories) ? 'N/A' : displayCalories} cal</span>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={(e) => { e.stopPropagation(); navigate(`/fork/${id}`); }} className="inline-flex items-center px-3 py-1 text-sm font-medium text-purple-700 bg-purple-100 rounded-md hover:bg-purple-200" title="Create a new version">
              <GitFork className="h-4 w-4 mr-1" />
              Fork
            </button>
            <button onClick={(e) => { e.stopPropagation(); navigate(`/edit/${id}`); }} className="inline-flex items-center px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200" title="Edit this recipe">
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default RecipeCard;
