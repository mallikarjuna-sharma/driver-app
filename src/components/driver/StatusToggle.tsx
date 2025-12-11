import React from 'react';
import { Power } from 'lucide-react';

interface StatusToggleProps {
  isOnline: boolean;
  onToggle: () => void;
}

const StatusToggle: React.FC<StatusToggleProps> = ({ isOnline, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`relative flex items-center gap-3 px-5 py-3 rounded-full font-semibold transition-all duration-300 ${
        isOnline 
          ? 'bg-success text-success-foreground' 
          : 'bg-muted text-muted-foreground'
      }`}
    >
      <div className="relative">
        <Power className="w-5 h-5" />
        {isOnline && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-success-foreground rounded-full animate-pulse" />
        )}
      </div>
      <span>{isOnline ? 'Online' : 'Offline'}</span>
    </button>
  );
};

export default StatusToggle;
