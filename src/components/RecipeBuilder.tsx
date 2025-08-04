import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Send, Loader2 } from 'lucide-react';
import DetailsStep from './steps/DetailsStep';
import IngredientsStep from './steps/IngredientsStep';
import InstructionsStep from './steps/InstructionsStep';
import MetadataStep from './steps/MetadataStep';
import { useRecipeForm } from '../hooks/useRecipeForm';
import { Recipe } from './Home';

export interface RecipeFormData {
  title: string; description: string; calories: string;
  ingredients: Array<{ name: string; quantity: number | string; unit: string }>;
  instructions: Array<{ step: string }>;
  category: string; tags: string[];
  imageFile?: File | null;
  imageUrl?: string;
}

interface RecipeBuilderProps {
  allRecipes: Recipe[];
  onAddRecipe: (recipe: Omit<Recipe, 'id'>) => void;
  onUpdateRecipe: (recipe: Recipe) => void;
}

const RecipeBuilder: React.FC<RecipeBuilderProps> = ({ allRecipes, onAddRecipe, onUpdateRecipe }) => {
  const { recipeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const isEditMode = location.pathname.startsWith('/edit');
  const isForkMode = location.pathname.startsWith('/fork');

  const [initialData, setInitialData] = useState<RecipeFormData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (recipeId && (isEditMode || isForkMode)) {
      const recipeToLoad = allRecipes.find(r => r.id === recipeId);
      if (recipeToLoad) {
        const dataForForm = { ...recipeToLoad, calories: String(recipeToLoad.totalCalories), imageFile: null };
        if (isForkMode) {
          dataForForm.title = `${dataForForm.title} (Forked)`;
        }
        setInitialData(dataForForm);
      }
    } else {
      // Create mode
      setInitialData({ title: '', description: '', calories: '0', ingredients: [], instructions: [{ step: '' }], category: '', tags: [], imageFile: null });
    }
    setIsLoading(false);
  }, [recipeId, isEditMode, isForkMode, allRecipes]);
  
  const { formData, setFormData, currentStep, handleNext, handleBack } = useRecipeForm(initialData);

  const handleSubmit = async () => {
    if (!formData) return;
    setIsLoading(true);

    const saveTextData = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Text data saved...');
      return { ...formData, id: recipeId || `new-${Date.now()}` };
    };

    const uploadImage = async () => {
      if (!formData.imageFile) return null;
      await new Promise(resolve => setTimeout(resolve, 2500)); 
      console.log('Image upload complete...');
      return `https://placehold.co/600x400/4285F4/FFF?text=New+Image`;
    };

    const textPromise = saveTextData();
    const imagePromise = uploadImage();

    console.log("Navigating home immediately...");
    navigate('/');

    const savedRecipe = await textPromise;
    const newImageUrl = await imagePromise;
    
    const finalRecipe = {
      ...savedRecipe,
      totalCalories: savedRecipe.calories,
      imageUrl: newImageUrl || savedRecipe.imageUrl,
    };

    if (isEditMode) {
      onUpdateRecipe(finalRecipe);
    } else {
      onAddRecipe(finalRecipe);
    }
  };

  if (isLoading || !formData) {
    return <div className="flex justify-center py-16"><Loader2 className="h-12 w-12 text-green-600 animate-spin" /></div>;
  }

  const renderCurrentStep = () => {
    const props = { data: formData, onDataChange: setFormData };
    switch (currentStep) {
      case 1: return <DetailsStep {...props} />;
      case 2: return <IngredientsStep {...props} />;
      case 3: return <InstructionsStep {...props} />;
      case 4: return <MetadataStep {...props} />;
      default: return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 relative">
      <div className="bg-white rounded-lg shadow-lg">
        <div className="p-6 border-b"><h1 className="text-2xl font-bold">Recipe Builder (Step {currentStep} of 4)</h1></div>
        <div className="p-6 min-h-[20rem]">{renderCurrentStep()}</div>
        <div className="px-6 py-4 bg-gray-50 border-t flex justify-between items-center">
          <button onClick={handleBack} disabled={currentStep === 1} className="px-4 py-2 rounded-md">Back</button>
          {currentStep === 4 ? (
            <button onClick={handleSubmit} className="px-4 py-2 bg-green-600 text-white rounded-md">Submit</button>
          ) : (
            <button onClick={handleNext} className="px-4 py-2 bg-green-600 text-white rounded-md">Next</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeBuilder;
