import React, { useEffect, useState } from 'react';

interface CountdownTimerProps {
  seconds: number;
  onComplete: () => void;
  size?: number;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ 
  seconds: initialSeconds, 
  onComplete,
  size = 80 
}) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (seconds / initialSeconds) * circumference;

  useEffect(() => {
    if (seconds <= 0) {
      onComplete();
      return;
    }

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds, onComplete]);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          className="text-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          className="text-primary transition-all duration-1000 ease-linear"
        />
      </svg>
      <span className="absolute text-2xl font-bold text-foreground">{seconds}</span>
    </div>
  );
};

export default CountdownTimer;
