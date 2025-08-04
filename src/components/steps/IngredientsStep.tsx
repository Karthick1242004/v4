import React, { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { RecipeFormData } from '../RecipeBuilder';

interface StepProps {
  data: RecipeFormData;
  onDataChange: (data: any) => void;
}

type Ingredient = { name: string; quantity: number | string; unit: string };

const IngredientsStep: React.FC<StepProps> = ({ data, onDataChange }) => {
  const [ingredients, setIngredients] = useState<Ingredient[]>(data.ingredients || []);
  const [errors, setErrors] = useState<Array<{ quantity?: string }>>([]);

  const [pantrySuggestions, setPantrySuggestions] = useState(['flour', 'sugar', 'salt', 'butter']);

  useEffect(() => {
    const newErrors = ingredients.map(ing => (Number(ing.quantity) > 0 ? { quantity: 'Quantity must be 0.' } : {}));
    setErrors(newErrors);
  }, [ingredients]);

  const addIngredient = () => {
    setIngredients(prev => [...prev, { name: '', quantity: '', unit: '' }]);
  };

  const removeIngredient = (indexToRemove: number) => {
    setIngredients(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const updateIngredient = (indexToUpdate: number, field: string, value: string | number) => {
    setIngredients(prev => 
      prev.map((ingredient, index) => 
        index === indexToUpdate 
          ? { ...ingredient, [field]: value } 
          : ingredient
      )
    );
  };

  return (
    <div className="space-y-6 w-full">
      <h2 className="text-xl font-semibold">Ingredients</h2>
      <p className="text-gray-600">Add ingredients for your recipe. You can select from your pantry suggestions.</p>
      
      <div className="space-y-4">
        {ingredients.map((ing, index) => (
          <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <div className="flex-1">
              {/* The ingredient name is now a dropdown */}
              <select
                value={ing.name}
                onChange={(e) => updateIngredient(index, 'name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
              >
                <option value="" disabled>Select an ingredient</option>
                {pantrySuggestions.map(item => (
                  <option key={item} value={item} className="capitalize">{item}</option>
                ))}
              </select>
            </div>
            <div className="w-48">
              <input
                type="number"
                value={ing.quantity}
                onChange={(e) => updateIngredient(index, 'quantity', e.target.value)}
                placeholder="Qty"
                className={`w-full px-3 py-2 border rounded-md ${errors[index]?.quantity ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors[index]?.quantity && <p className="text-red-600 text-sm mt-1">{errors[index].quantity}</p>}
            </div>
            <div className="w-32">
              <input
                type="text"
                value={ing.unit}
                onChange={(e) => updateIngredient(index, 'unit', e.target.value)}
                placeholder="Unit"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <button onClick={() => removeIngredient(index)} className="p-2 text-red-500 self-center"><X /></button>
          </div>
        ))}
      </div>
      <button onClick={addIngredient} className="inline-flex items-center px-4 py-2 text-green-700 bg-green-100 rounded-md hover:bg-green-200">
        <Plus className="mr-2 h-4 w-4" /> Add Another Ingredient
      </button>
    </div>
  );
};

export default IngredientsStep;
