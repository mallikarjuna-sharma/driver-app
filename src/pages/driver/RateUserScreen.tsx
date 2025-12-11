import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import StarRating from '@/components/driver/StarRating';
import { User, ThumbsUp } from 'lucide-react';

const RateUserScreen: React.FC = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const feedbackTags = [
    'Polite',
    'On Time',
    'Clean',
    'Good Pickup Spot',
    'Great Conversation',
    'Respectful',
    'Easy to Find',
    'Generous Tip',
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    // Submit rating logic
    navigate('/home');
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <div className="bg-card border-b border-border px-4 py-6 safe-top text-center">
          <h1 className="text-xl font-semibold text-foreground">Rate Your Passenger</h1>
          <p className="text-sm text-muted-foreground mt-1">Your feedback helps us improve</p>
        </div>

        {/* Content */}
        <div className="flex-1 px-4 py-6">
          {/* User Info */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <User className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Priya Sharma</h2>
            <p className="text-sm text-muted-foreground">Indiranagar to Koramangala</p>
          </div>

          {/* Star Rating */}
          <div className="text-center mb-8">
            <p className="text-muted-foreground mb-4">How was your experience?</p>
            <div className="flex justify-center">
              <StarRating
                rating={rating}
                size="lg"
                interactive
                onRatingChange={setRating}
              />
            </div>
            {rating > 0 && (
              <p className="text-lg font-medium text-foreground mt-3 animate-fade-in">
                {rating === 5 && '⭐ Excellent!'}
                {rating === 4 && '👍 Great!'}
                {rating === 3 && '😊 Good'}
                {rating === 2 && '😐 Okay'}
                {rating === 1 && '😔 Poor'}
              </p>
            )}
          </div>

          {/* Feedback Tags */}
          {rating > 0 && (
            <div className="animate-fade-in">
              <p className="text-sm font-medium text-foreground mb-3 text-center">
                What went well? (Optional)
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {feedbackTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedTags.includes(tag)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {selectedTags.includes(tag) && (
                      <ThumbsUp className="w-3 h-3 inline mr-1" />
                    )}
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="px-4 py-6 safe-bottom space-y-3">
          <button
            onClick={handleSubmit}
            disabled={rating === 0}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Rating
          </button>
          <button onClick={() => navigate('/home')} className="btn-secondary">
            Skip
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default RateUserScreen;
