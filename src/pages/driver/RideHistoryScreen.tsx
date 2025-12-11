import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import BottomNavigation from '@/components/driver/BottomNavigation';
import StarRating from '@/components/driver/StarRating';
import { ArrowLeft, Calendar, Filter, MapPin, Clock, Banknote, ChevronDown } from 'lucide-react';

const RideHistoryScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('Today');

  const rides = [
    {
      id: 1,
      date: 'Today',
      time: '10:30 AM',
      from: 'Koramangala 5th Block',
      to: 'Indiranagar Metro',
      fare: 156,
      distance: '5.2 km',
      duration: '18 min',
      rating: 5,
      status: 'completed',
    },
    {
      id: 2,
      date: 'Today',
      time: '09:15 AM',
      from: 'HSR Layout',
      to: 'Whitefield Tech Park',
      fare: 320,
      distance: '12.5 km',
      duration: '35 min',
      rating: 4,
      status: 'completed',
    },
    {
      id: 3,
      date: 'Yesterday',
      time: '06:30 PM',
      from: 'Jayanagar 4th Block',
      to: 'Electronic City',
      fare: 410,
      distance: '16.8 km',
      duration: '42 min',
      rating: 5,
      status: 'completed',
    },
    {
      id: 4,
      date: 'Yesterday',
      time: '02:15 PM',
      from: 'MG Road',
      to: 'Marathahalli',
      fare: 285,
      distance: '11.2 km',
      duration: '28 min',
      rating: 4,
      status: 'completed',
    },
    {
      id: 5,
      date: 'Yesterday',
      time: '11:00 AM',
      from: 'Brigade Road',
      to: 'Airport',
      fare: 650,
      distance: '32 km',
      duration: '55 min',
      rating: 5,
      status: 'completed',
    },
  ];

  const groupedRides = rides.reduce((acc, ride) => {
    if (!acc[ride.date]) acc[ride.date] = [];
    acc[ride.date].push(ride);
    return acc;
  }, {} as Record<string, typeof rides>);

  return (
    <MobileLayout className="bg-background pb-20">
      {/* Header */}
      <div className="page-header safe-top">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="icon-button">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="text-lg font-semibold text-foreground">Ride History</h1>
          </div>
          <button className="icon-button">
            <Filter className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Date Filter */}
      <div className="px-4 py-3 border-b border-border">
        <button className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">{selectedDate}</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Rides List */}
      <div className="px-4 py-4 space-y-6">
        {Object.entries(groupedRides).map(([date, dateRides]) => (
          <div key={date}>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">{date}</h3>
            <div className="space-y-3">
              {dateRides.map((ride) => (
                <div key={ride.id} className="ride-card">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{ride.time}</span>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      ride.status === 'completed' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-destructive/10 text-destructive'
                    }`}>
                      {ride.status.charAt(0).toUpperCase() + ride.status.slice(1)}
                    </span>
                  </div>

                  {/* Route */}
                  <div className="space-y-2 mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-success mt-1.5" />
                      <p className="text-sm font-medium text-foreground truncate">{ride.from}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-destructive mt-1.5" />
                      <p className="text-sm font-medium text-foreground truncate">{ride.to}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span className="text-xs">{ride.distance}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="text-xs">{ride.duration}</span>
                      </div>
                      <StarRating rating={ride.rating} size="sm" />
                    </div>
                    <div className="flex items-center gap-1 text-foreground">
                      <Banknote className="w-4 h-4 text-success" />
                      <span className="font-bold">₹{ride.fare}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <BottomNavigation />
    </MobileLayout>
  );
};

export default RideHistoryScreen;
