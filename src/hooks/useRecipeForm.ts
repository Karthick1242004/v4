import { useState } from 'react';
import { RecipeFormData } from '../components/RecipeBuilder';

export const useRecipeForm = (initialData: RecipeFormData | null) => {
  const [formData, setFormData] = useState(initialData);

  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return {
    formData,
    setFormData,
    currentStep,
    handleNext,
    handleBack,
  };
};
