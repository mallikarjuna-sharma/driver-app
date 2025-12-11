import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import CountdownTimer from '@/components/driver/CountdownTimer';
import RouteDisplay from '@/components/driver/RouteDisplay';
import StarRating from '@/components/driver/StarRating';
import { X, Phone, User } from 'lucide-react';

const BookingRequestScreen: React.FC = () => {
  const navigate = useNavigate();

  const handleTimeout = useCallback(() => {
    navigate('/home');
  }, [navigate]);

  const handleAccept = () => {
    navigate('/ride-details');
  };

  const handleReject = () => {
    navigate('/home');
  };

  const rideDetails = {
    userName: 'Priya Sharma',
    userRating: 4.7,
    pickup: '123, Koramangala 5th Block, Bangalore',
    dropoff: 'Indiranagar Metro Station, Bangalore',
    distance: '5.2 km',
    duration: '18 mins',
    fare: '₹156',
    paymentMode: 'Cash',
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen flex flex-col">
        {/* Header with Close */}
        <div className="flex items-center justify-between px-4 py-4 safe-top">
          <h1 className="text-lg font-semibold text-foreground">New Ride Request</h1>
          <button onClick={handleReject} className="icon-button">
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Timer */}
        <div className="flex flex-col items-center py-6">
          <CountdownTimer seconds={15} onComplete={handleTimeout} size={90} />
          <p className="text-sm text-muted-foreground mt-3">Accepting in...</p>
        </div>

        {/* Ride Card */}
        <div className="flex-1 px-4">
          <div className="ride-card space-y-5">
            {/* Fare */}
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <div>
                <p className="text-sm text-muted-foreground">Estimated Fare</p>
                <p className="text-3xl font-bold text-foreground">{rideDetails.fare}</p>
              </div>
              <div className="text-right">
                <span className="bg-accent text-accent-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
                  {rideDetails.paymentMode}
                </span>
              </div>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-3 pb-4 border-b border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">{rideDetails.userName}</p>
                <div className="flex items-center gap-1">
                  <StarRating rating={Math.floor(rideDetails.userRating)} size="sm" />
                  <span className="text-sm text-muted-foreground">{rideDetails.userRating}</span>
                </div>
              </div>
              <button className="icon-button bg-success/10">
                <Phone className="w-5 h-5 text-success" />
              </button>
            </div>

            {/* Route */}
            <RouteDisplay
              pickup={rideDetails.pickup}
              dropoff={rideDetails.dropoff}
              distance={rideDetails.distance}
              duration={rideDetails.duration}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-4 py-6 space-y-3 safe-bottom">
          <button onClick={handleAccept} className="btn-success">
            Accept Ride
          </button>
          <button onClick={handleReject} className="btn-secondary">
            Decline
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default BookingRequestScreen;
