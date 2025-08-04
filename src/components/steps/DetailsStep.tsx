import React, { useState } from 'react';
import { RecipeFormData } from '../RecipeBuilder';
import { Upload, X } from 'lucide-react';

interface StepProps {
  data: RecipeFormData;
  onDataChange: (data: RecipeFormData) => void;
}
 
const DetailsStep: React.FC<StepProps> = ({ data, onDataChange }) => {

  const [localData, setLocalData] = useState(data);
  const [imagePreview, setImagePreview] = useState<string | null>(data.imageUrl || null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setLocalData(prev => ({ ...prev, [id]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLocalData(prev => ({ ...prev, imageFile: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6 w-full">
      <h2 className="text-xl font-semibold">Recipe Details</h2>
      <div>
        <label htmlFor="title">Recipe Title</label>
        <input type="text" id="title" value={localData.title} onChange={handleChange} className="w-full border rounded-md p-2" />
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <textarea id="description" value={localData.description} onChange={handleChange} className="w-full border rounded-md p-2" />
      </div>
      <div>
        <label>Recipe Image</label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md">
          <div className="space-y-1 text-center">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="mx-auto h-48 w-auto rounded-lg"/>
            ) : (
              <>
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <label htmlFor="image-upload" className="cursor-pointer text-green-600">
                  <span>Upload a file</span>
                  <input id="image-upload" type="file" className="sr-only" onChange={handleImageUpload} accept="image/*"/>
                </label>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsStep;
