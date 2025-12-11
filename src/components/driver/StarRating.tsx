import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  size = 'md',
  interactive = false,
  onRatingChange,
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-10 h-10',
  };

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxRating }, (_, i) => {
        const filled = i < rating;
        return (
          <button
            key={i}
            onClick={() => interactive && onRatingChange?.(i + 1)}
            disabled={!interactive}
            className={`transition-transform ${interactive ? 'hover:scale-110 active:scale-95' : ''}`}
          >
            <Star
              className={`${sizeClasses[size]} ${
                filled 
                  ? 'fill-rating text-rating' 
                  : 'fill-muted text-muted-foreground/30'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
