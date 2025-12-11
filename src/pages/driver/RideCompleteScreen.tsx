import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import RouteDisplay from '@/components/driver/RouteDisplay';
import { CheckCircle, Clock, MapPin, Banknote, CreditCard } from 'lucide-react';

const RideCompleteScreen: React.FC = () => {
  const navigate = useNavigate();

  const rideDetails = {
    pickup: '123, Koramangala 5th Block',
    dropoff: 'Indiranagar Metro Station',
    distance: '5.2 km',
    duration: '18 mins',
    baseFare: 30,
    distanceCharge: 126,
    totalFare: 156,
    paymentMode: 'Cash',
    tip: 20,
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen flex flex-col">
        {/* Success Header */}
        <div className="bg-success pt-12 pb-16 px-6 text-center">
          <div className="w-20 h-20 bg-success-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-success-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-success-foreground mb-1">Ride Completed!</h1>
          <p className="text-success-foreground/80">Great job, you've completed the ride</p>
        </div>

        {/* Fare Card */}
        <div className="px-4 -mt-8 relative z-10">
          <div className="bg-card rounded-2xl border border-border shadow-lg overflow-hidden">
            {/* Total Amount */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Earnings</p>
                  <p className="text-4xl font-bold text-foreground">
                    ₹{rideDetails.totalFare + rideDetails.tip}
                  </p>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                  rideDetails.paymentMode === 'Cash' 
                    ? 'bg-success/10 text-success' 
                    : 'bg-primary/10 text-primary'
                }`}>
                  {rideDetails.paymentMode === 'Cash' ? (
                    <Banknote className="w-5 h-5" />
                  ) : (
                    <CreditCard className="w-5 h-5" />
                  )}
                  <span className="font-semibold">{rideDetails.paymentMode}</span>
                </div>
              </div>
            </div>

            {/* Fare Breakdown */}
            <div className="p-6 space-y-4">
              <h3 className="font-semibold text-foreground">Fare Breakdown</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Base Fare</span>
                  <span className="font-medium text-foreground">₹{rideDetails.baseFare}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Distance Charge ({rideDetails.distance})</span>
                  <span className="font-medium text-foreground">₹{rideDetails.distanceCharge}</span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between">
                  <span className="font-medium text-foreground">Ride Fare</span>
                  <span className="font-bold text-foreground">₹{rideDetails.totalFare}</span>
                </div>
                {rideDetails.tip > 0 && (
                  <div className="flex justify-between text-success">
                    <span className="font-medium">Tip Received 🎉</span>
                    <span className="font-bold">+₹{rideDetails.tip}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Trip Stats */}
            <div className="px-6 pb-6">
              <div className="bg-muted rounded-xl p-4 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Distance</p>
                    <p className="font-semibold text-foreground">{rideDetails.distance}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="font-semibold text-foreground">{rideDetails.duration}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Route Summary */}
        <div className="px-4 pt-4">
          <div className="ride-card">
            <h4 className="font-semibold text-foreground mb-3">Trip Summary</h4>
            <RouteDisplay
              pickup={rideDetails.pickup}
              dropoff={rideDetails.dropoff}
              compact
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto px-4 py-6 safe-bottom">
          <button onClick={() => navigate('/rate-user')} className="btn-primary">
            Rate Passenger
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default RideCompleteScreen;
