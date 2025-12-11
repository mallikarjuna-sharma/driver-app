import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import RouteDisplay from '@/components/driver/RouteDisplay';
import StarRating from '@/components/driver/StarRating';
import { ArrowLeft, Phone, MessageCircle, Navigation, User, Shield } from 'lucide-react';

const RideDetailsScreen: React.FC = () => {
  const navigate = useNavigate();

  const rideDetails = {
    userName: 'Priya Sharma',
    userRating: 4.7,
    userPhone: '+91 98765 XXXXX',
    pickup: '123, Koramangala 5th Block, Bangalore',
    dropoff: 'Indiranagar Metro Station, Bangalore',
    distance: '5.2 km',
    duration: '18 mins',
    fare: '₹156',
    paymentMode: 'Cash',
    rideType: 'Bike',
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <div className="page-header flex items-center gap-4">
          <button onClick={() => navigate('/home')} className="icon-button">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Ride Details</h1>
        </div>

        {/* User Card */}
        <div className="px-4 pt-4">
          <div className="ride-card">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">{rideDetails.userName}</h3>
                <div className="flex items-center gap-1 mb-1">
                  <StarRating rating={Math.floor(rideDetails.userRating)} size="sm" />
                  <span className="text-sm text-muted-foreground">{rideDetails.userRating}</span>
                </div>
                <p className="text-sm text-muted-foreground">{rideDetails.userPhone}</p>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="flex gap-3 mt-4">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-success/10 text-success font-medium">
                <Phone className="w-5 h-5" />
                <span>Call</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-primary/10 text-primary font-medium">
                <MessageCircle className="w-5 h-5" />
                <span>Message</span>
              </button>
            </div>
          </div>
        </div>

        {/* Route Card */}
        <div className="px-4 pt-4">
          <div className="ride-card">
            <h4 className="font-semibold text-foreground mb-4">Trip Route</h4>
            <RouteDisplay
              pickup={rideDetails.pickup}
              dropoff={rideDetails.dropoff}
              distance={rideDetails.distance}
              duration={rideDetails.duration}
            />
          </div>
        </div>

        {/* Fare Card */}
        <div className="px-4 pt-4">
          <div className="ride-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Estimated Fare</p>
                <p className="text-2xl font-bold text-foreground">{rideDetails.fare}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="bg-accent text-accent-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
                  {rideDetails.paymentMode}
                </span>
                <span className="text-sm text-muted-foreground">{rideDetails.rideType}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Features */}
        <div className="px-4 pt-4">
          <div className="ride-card bg-warning/5 border-warning/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="font-medium text-foreground">Safety Feature Active</p>
                <p className="text-sm text-muted-foreground">Share ride status is enabled</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto px-4 py-6 space-y-3 safe-bottom">
          <button 
            onClick={() => window.open('https://maps.google.com', '_blank')}
            className="btn-secondary flex items-center justify-center gap-2"
          >
            <Navigation className="w-5 h-5" />
            <span>Navigate to Pickup</span>
          </button>
          <button onClick={() => navigate('/ride-otp')} className="btn-primary">
            Arrived at Pickup
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default RideDetailsScreen;
