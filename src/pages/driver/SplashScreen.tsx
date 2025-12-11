import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { Car } from 'lucide-react';

const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <MobileLayout className="bg-primary flex items-center justify-center">
      <div className="flex flex-col items-center gap-6 animate-fade-in">
        {/* Logo */}
        <div className="relative">
          <div className="w-28 h-28 bg-primary-foreground/20 rounded-3xl flex items-center justify-center">
            <Car className="w-16 h-16 text-primary-foreground" />
          </div>
          <div className="absolute -inset-4 bg-primary-foreground/10 rounded-[2rem] -z-10 animate-pulse-ring" />
        </div>

        {/* Brand */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary-foreground tracking-tight">
            RideDriver
          </h1>
          <p className="text-primary-foreground/80 mt-2 font-medium">
            Partner App
          </p>
        </div>

        {/* Loading indicator */}
        <div className="flex gap-1.5 mt-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2.5 h-2.5 bg-primary-foreground/60 rounded-full animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </MobileLayout>
  );
};

export default SplashScreen;
