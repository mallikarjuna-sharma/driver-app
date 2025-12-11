import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import BottomNavigation from '@/components/driver/BottomNavigation';
import { ArrowLeft, TrendingUp, TrendingDown, Car, Clock, Zap, Gift, ChevronRight } from 'lucide-react';

const EarningsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'today' | 'week' | 'month'>('today');

  const earningsData = {
    today: { total: 1245, rides: 8, hours: 4.5, incentive: 150 },
    week: { total: 8720, rides: 52, hours: 32, incentive: 850 },
    month: { total: 32450, rides: 198, hours: 128, incentive: 3200 },
  };

  const current = earningsData[activeTab];

  const recentRides = [
    { id: 1, from: 'Koramangala', to: 'Indiranagar', fare: 156, time: '10:30 AM', tip: 20 },
    { id: 2, from: 'HSR Layout', to: 'Whitefield', fare: 320, time: '09:15 AM', tip: 0 },
    { id: 3, from: 'JP Nagar', to: 'MG Road', fare: 245, time: '08:00 AM', tip: 30 },
  ];

  const incentives = [
    { title: 'Complete 10 rides', progress: 8, total: 10, reward: '₹200' },
    { title: 'Peak hour bonus', progress: 3, total: 5, reward: '₹100' },
    { title: 'Accept 95% rides', progress: 95, total: 100, reward: '₹150' },
  ];

  return (
    <MobileLayout className="bg-background pb-20">
      {/* Header */}
      <div className="bg-primary pt-10 pb-6 px-4 safe-top">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate(-1)} className="icon-button bg-primary-foreground/20">
            <ArrowLeft className="w-5 h-5 text-primary-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-primary-foreground">Earnings</h1>
        </div>

        {/* Tabs */}
        <div className="flex bg-primary-foreground/10 rounded-xl p-1">
          {(['today', 'week', 'month'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-primary-foreground text-primary'
                  : 'text-primary-foreground/80'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Earnings */}
      <div className="px-4 -mt-2">
        <div className="bg-card rounded-2xl border border-border shadow-md p-6">
          <div className="text-center mb-6">
            <p className="text-sm text-muted-foreground mb-1">Total Earnings</p>
            <h2 className="text-4xl font-bold text-foreground">₹{current.total.toLocaleString()}</h2>
            <div className="flex items-center justify-center gap-1 mt-2 text-success">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+12% from last {activeTab}</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="stat-card text-center">
              <Car className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-lg font-bold text-foreground">{current.rides}</p>
              <p className="text-xs text-muted-foreground">Rides</p>
            </div>
            <div className="stat-card text-center">
              <Clock className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-lg font-bold text-foreground">{current.hours}h</p>
              <p className="text-xs text-muted-foreground">Online</p>
            </div>
            <div className="stat-card text-center">
              <Zap className="w-5 h-5 text-warning mx-auto mb-1" />
              <p className="text-lg font-bold text-warning">₹{current.incentive}</p>
              <p className="text-xs text-muted-foreground">Bonus</p>
            </div>
          </div>
        </div>
      </div>

      {/* Incentives */}
      <div className="px-4 pt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground">Active Incentives</h3>
          <Gift className="w-5 h-5 text-warning" />
        </div>
        <div className="space-y-3">
          {incentives.map((incentive, index) => (
            <div key={index} className="ride-card">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-foreground">{incentive.title}</p>
                <span className="text-sm font-bold text-success">{incentive.reward}</span>
              </div>
              <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="absolute h-full bg-primary rounded-full transition-all"
                  style={{ width: `${(incentive.progress / incentive.total) * 100}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {incentive.progress}/{incentive.total} completed
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Rides */}
      <div className="px-4 pt-6 pb-8">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground">Recent Rides</h3>
          <button 
            onClick={() => navigate('/ride-history')}
            className="text-sm text-primary font-medium flex items-center gap-1"
          >
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          {recentRides.map((ride) => (
            <div key={ride.id} className="ride-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">{ride.from} → {ride.to}</p>
                  <p className="text-sm text-muted-foreground">{ride.time}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground">₹{ride.fare}</p>
                  {ride.tip > 0 && (
                    <p className="text-xs text-success">+₹{ride.tip} tip</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNavigation />
    </MobileLayout>
  );
};

export default EarningsScreen;
