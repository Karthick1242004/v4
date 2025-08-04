import React, { useState } from 'react';
import { RecipeFormData } from '../RecipeBuilder';
import { X, Plus } from 'lucide-react';

interface StepProps {
  data: RecipeFormData;
  onDataChange: (data: any) => void;
}

const ALL_CATEGORIES = ['Dinner', 'Dessert', 'Appetizer', 'Breakfast', 'Lunch'];

const MetadataStep: React.FC<StepProps> = ({ data, onDataChange }) => {
  const [localCategory, setLocalCategory] = useState(data.category || '');
  const [localTags, setLocalTags] = useState<string[]>(data.tags || []);
  const [tagInput, setTagInput] = useState('');

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLocalCategory(e.target.value);
  };

  const handleAddTag = () => {
    if (tagInput && !localTags.includes(tagInput) && tagInput.length === 5) {
      const newTags = [...localTags, tagInput];
      setLocalTags(newTags);
    } else {
      console.warn("Tag not added. Reason: Tag already exists or is not 5 characters long.");
    }
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setLocalTags(localTags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="space-y-6 w-full">
      <h2 className="text-xl font-semibold">Metadata & Tags</h2>
      <p className="text-gray-600">Help others find your recipe by adding a category and relevant tags.</p>

      {/* Category Selector */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
          Category
        </label>
        <select
          id="category"
          value={localCategory}
          onChange={handleCategoryChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
        >
          <option value="" disabled>Select a category</option>
          {ALL_CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Tagging Input */}
      <div>
        <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
          Tags (must be 5 characters)
        </label>
        <div className="flex space-x-2">
          <input
            type="text"
            id="tags"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
            className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            placeholder="e.g., Spicy"
          />
          <button
            onClick={handleAddTag}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add
          </button>
        </div>
      </div>

      {/* Display Tags */}
      <div className="flex flex-wrap gap-2">
        {localTags.map(tag => (
          <div key={tag} className="flex items-center bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">
            <span>{tag}</span>
            <button onClick={() => handleRemoveTag(tag)} className="ml-2 text-purple-500 hover:text-purple-700">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MetadataStep;
