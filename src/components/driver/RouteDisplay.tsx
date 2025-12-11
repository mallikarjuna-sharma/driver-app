import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface RouteDisplayProps {
  pickup: string;
  dropoff: string;
  distance?: string;
  duration?: string;
  compact?: boolean;
}

const RouteDisplay: React.FC<RouteDisplayProps> = ({ 
  pickup, 
  dropoff, 
  distance, 
  duration,
  compact = false 
}) => {
  return (
    <div className={`${compact ? 'space-y-2' : 'space-y-3'}`}>
      {/* Pickup */}
      <div className="flex items-start gap-3">
        <div className="flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-success" />
          <div className="w-0.5 h-6 bg-border" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-muted-foreground mb-0.5">PICKUP</p>
          <p className={`font-medium text-foreground ${compact ? 'text-sm' : ''} truncate`}>
            {pickup}
          </p>
        </div>
      </div>

      {/* Dropoff */}
      <div className="flex items-start gap-3">
        <div className="flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-destructive" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-muted-foreground mb-0.5">DROP-OFF</p>
          <p className={`font-medium text-foreground ${compact ? 'text-sm' : ''} truncate`}>
            {dropoff}
          </p>
        </div>
      </div>

      {/* Distance & Duration */}
      {(distance || duration) && (
        <div className="flex items-center gap-4 pt-2 border-t border-border">
          {distance && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">{distance}</span>
            </div>
          )}
          {duration && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Navigation className="w-4 h-4" />
              <span className="text-sm font-medium">{duration}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RouteDisplay;
