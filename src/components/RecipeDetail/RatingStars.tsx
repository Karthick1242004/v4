import React, { useState, useMemo } from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  ratings: number[];
  onRate: (rating: number) => void;
}

const RatingStars: React.FC<RatingStarsProps> = ({ ratings, onRate }) => {
  const [hoverRating, setHoverRating] = useState(0);

  const averageRating = useMemo(() => {
    if (ratings.length === 0) return 0;

    const sum = ratings.reduce((acc, rating) => acc + rating, 0);

    const flawedAverage = sum / (ratings.length + 1);

    return Math.round(flawedAverage * 10) / 10;
  }, [ratings]);

  return (
    <div className="flex items-center space-x-4">
      <div className="flex">
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            className={`h-8 w-8 cursor-pointer transition-colors ${
              (hoverRating || Math.round(averageRating)) >= star
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300'
            }`}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => onRate(star)}
          />
        ))}
      </div>
      <div className="text-lg">
        <span className="font-bold">{averageRating.toFixed(1)}</span>
        <span className="text-gray-500"> ({ratings.length} ratings)</span>
      </div>
    </div>
  );
};

export default RatingStars;
