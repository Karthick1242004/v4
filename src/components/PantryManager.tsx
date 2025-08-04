import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X, ArrowLeft, Refrigerator } from 'lucide-react';

const PantryManager: React.FC = () => {
  const [pantry, setPantry] = useState<string[]>(['flour', 'sugar', 'eggs']);
  const [newItem, setNewItem] = useState('');
  const navigate = useNavigate();

  const handleAddItem = () => {
    const itemToAdd = newItem.trim().toLowerCase();
    if (itemToAdd && !pantry.includes(itemToAdd)) {
      const updatedPantry = [...pantry, itemToAdd];
      setPantry(updatedPantry);
      setNewItem('');
    }
  };

  const handleRemoveItem = (itemToRemove: string) => {
    const updatedPantry = pantry.filter(item => item !== itemToRemove);
    setPantry(updatedPantry);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <header className="mb-8">
        <button onClick={() => navigate('/')} className="flex items-center text-gray-600 hover:text-gray-900 mb-4">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Home
        </button>
        <div className="flex items-center">
          <Refrigerator className="h-8 w-8 mr-3 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">My Pantry</h1>
        </div>
        <p className="text-gray-600 mt-2">Manage your ingredients here. This list will be lost when you leave the page.</p>
      </header>
      
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <div className="flex space-x-2 mb-6">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddItem()}
            placeholder="Add a new ingredient"
            className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
          />
          <button
            onClick={handleAddItem}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add
          </button>
        </div>

        <div className="space-y-2">
          {pantry.length > 0 ? (
            pantry.map(item => (
              <div key={item} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <span className="capitalize">{item}</span>
                <button onClick={() => handleRemoveItem(item)} className="text-red-500 hover:text-red-700">
                  <X className="h-5 w-5" />
                </button>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-4">Your pantry is empty.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PantryManager;
