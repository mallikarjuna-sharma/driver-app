import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import RouteDisplay from '@/components/driver/RouteDisplay';
import { Phone, MessageCircle, Navigation, AlertTriangle, User, MapPin } from 'lucide-react';

const ActiveRideScreen: React.FC = () => {
  const navigate = useNavigate();
  const [elapsedTime, setElapsedTime] = useState(0);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
      setDistance((prev) => Math.min(prev + 0.05, 5.2)); // Simulate distance
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const rideDetails = {
    userName: 'Priya Sharma',
    pickup: '123, Koramangala 5th Block',
    dropoff: 'Indiranagar Metro Station',
    totalDistance: 5.2,
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen flex flex-col">
        {/* Map Placeholder */}
        <div className="relative h-[45vh] bg-muted">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
              <p className="text-lg font-semibold text-foreground">Live Map View</p>
              <p className="text-sm text-muted-foreground">Navigation in progress</p>
            </div>
          </div>
          
          {/* Navigation Button */}
          <button 
            onClick={() => window.open('https://maps.google.com', '_blank')}
            className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium flex items-center gap-2 shadow-lg"
          >
            <Navigation className="w-5 h-5" />
            Open Maps
          </button>

          {/* SOS Button */}
          <button className="absolute bottom-4 left-4 bg-destructive text-destructive-foreground w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
            <AlertTriangle className="w-6 h-6" />
          </button>
        </div>

        {/* Ride Info Panel */}
        <div className="flex-1 -mt-6 relative">
          <div className="bg-card rounded-t-3xl border-t border-border h-full px-4 pt-6">
            {/* Ride Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="stat-card text-center">
                <p className="text-2xl font-bold text-foreground">{formatTime(elapsedTime)}</p>
                <p className="text-xs text-muted-foreground">Duration</p>
              </div>
              <div className="stat-card text-center">
                <p className="text-2xl font-bold text-foreground">{distance.toFixed(1)} km</p>
                <p className="text-xs text-muted-foreground">Distance</p>
              </div>
              <div className="stat-card text-center">
                <p className="text-2xl font-bold text-primary">₹{Math.round(30 * distance + 20)}</p>
                <p className="text-xs text-muted-foreground">Est. Fare</p>
              </div>
            </div>

            {/* User & Contact */}
            <div className="flex items-center justify-between p-4 bg-muted rounded-xl mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{rideDetails.userName}</p>
                  <p className="text-sm text-muted-foreground">Passenger</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="icon-button bg-card">
                  <Phone className="w-5 h-5 text-success" />
                </button>
                <button className="icon-button bg-card">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </button>
              </div>
            </div>

            {/* Route */}
            <div className="mb-6">
              <RouteDisplay
                pickup={rideDetails.pickup}
                dropoff={rideDetails.dropoff}
                compact
              />
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Trip Progress</span>
                <span className="font-medium text-foreground">
                  {Math.round((distance / rideDetails.totalDistance) * 100)}%
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${(distance / rideDetails.totalDistance) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* End Ride Button */}
        <div className="bg-card px-4 py-4 border-t border-border safe-bottom">
          <button onClick={() => navigate('/ride-complete')} className="btn-danger">
            End Ride
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default ActiveRideScreen;
