import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import BottomNavigation from '@/components/driver/BottomNavigation';
import StatusToggle from '@/components/driver/StatusToggle';
import StarRating from '@/components/driver/StarRating';
import { Bell, Settings, TrendingUp, Car, MapPin, ChevronRight, Zap } from 'lucide-react';

const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState(false);

  const stats = [
    { label: 'Today', value: '₹1,245', icon: TrendingUp },
    { label: 'Rides', value: '8', icon: Car },
    { label: 'Hours', value: '4.5h', icon: Zap },
  ];

  const hotspots = [
    { name: 'Airport Terminal 2', distance: '2.3 km', demand: 'High' },
    { name: 'Central Mall', distance: '1.8 km', demand: 'Medium' },
    { name: 'Tech Park', distance: '3.1 km', demand: 'High' },
  ];

  return (
    <MobileLayout className="bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4 safe-top">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-lg font-bold text-primary">RS</span>
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Rajesh Singh</h2>
              <div className="flex items-center gap-1">
                <StarRating rating={4} size="sm" />
                <span className="text-sm text-muted-foreground ml-1">4.8</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/notifications')} className="icon-button relative">
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </button>
            <button onClick={() => navigate('/settings')} className="icon-button">
              <Settings className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Status Toggle */}
        <div className="flex justify-center">
          <StatusToggle isOnline={isOnline} onToggle={() => setIsOnline(!isOnline)} />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Earnings Card */}
        <div className="earnings-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-primary-foreground/80 text-sm font-medium">Today's Earnings</p>
              <h3 className="text-3xl font-bold text-primary-foreground mt-1">₹1,245</h3>
            </div>
            <button 
              onClick={() => navigate('/earnings')}
              className="bg-primary-foreground/20 hover:bg-primary-foreground/30 rounded-full p-3 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-primary-foreground" />
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-primary-foreground/10 rounded-xl p-3 text-center">
                <stat.icon className="w-5 h-5 text-primary-foreground/80 mx-auto mb-1" />
                <p className="text-lg font-bold text-primary-foreground">{stat.value}</p>
                <p className="text-xs text-primary-foreground/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: Car, label: 'Vehicle', path: '/vehicle-info' },
              { icon: Zap, label: 'Incentives', path: '/earnings' },
              { icon: MapPin, label: 'Hotspots', path: '/home' },
              { icon: Bell, label: 'Alerts', path: '/notifications' },
            ].map((action) => (
              <button
                key={action.label}
                onClick={() => navigate(action.path)}
                className="stat-card flex flex-col items-center gap-2 hover:border-primary transition-colors"
              >
                <action.icon className="w-6 h-6 text-primary" />
                <span className="text-xs font-medium text-foreground">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Hotspots */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-foreground">Nearby Hotspots</h3>
            <span className="text-xs bg-success/10 text-success font-semibold px-2 py-1 rounded-full">Live</span>
          </div>
          <div className="space-y-3">
            {hotspots.map((spot, index) => (
              <div key={index} className="ride-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    spot.demand === 'High' ? 'bg-success/10' : 'bg-warning/10'
                  }`}>
                    <MapPin className={`w-5 h-5 ${
                      spot.demand === 'High' ? 'text-success' : 'text-warning'
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{spot.name}</p>
                    <p className="text-sm text-muted-foreground">{spot.distance}</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  spot.demand === 'High' 
                    ? 'bg-success/10 text-success' 
                    : 'bg-warning/10 text-warning'
                }`}>
                  {spot.demand}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Test Ride Button - For Demo */}
        {isOnline && (
          <button
            onClick={() => navigate('/booking-request')}
            className="btn-primary animate-pulse"
          >
            🚗 Simulate New Ride Request
          </button>
        )}
      </div>

      <BottomNavigation />
    </MobileLayout>
  );
};

export default HomeScreen;
