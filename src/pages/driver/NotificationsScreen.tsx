import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { ArrowLeft, Bell, Gift, AlertCircle, TrendingUp, Car, CheckCircle } from 'lucide-react';

const NotificationsScreen: React.FC = () => {
  const navigate = useNavigate();

  const notifications = [
    {
      id: 1,
      type: 'promo',
      icon: Gift,
      title: 'Weekend Bonus!',
      message: 'Complete 15 rides this weekend and earn ₹500 extra bonus!',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 2,
      type: 'alert',
      icon: AlertCircle,
      title: 'Document Expiring',
      message: 'Your vehicle insurance expires in 10 days. Please update.',
      time: '5 hours ago',
      read: false,
    },
    {
      id: 3,
      type: 'earning',
      icon: TrendingUp,
      title: 'Daily Goal Achieved!',
      message: 'Congratulations! You earned ₹150 bonus for completing 10 rides.',
      time: 'Yesterday',
      read: true,
    },
    {
      id: 4,
      type: 'ride',
      icon: Car,
      title: 'High Demand Alert',
      message: 'Surge pricing active in Koramangala. Head there for higher earnings!',
      time: 'Yesterday',
      read: true,
    },
    {
      id: 5,
      type: 'success',
      icon: CheckCircle,
      title: 'Payout Successful',
      message: '₹8,500 has been transferred to your bank account.',
      time: '2 days ago',
      read: true,
    },
  ];

  const getIconColor = (type: string) => {
    switch (type) {
      case 'promo':
        return 'bg-warning/10 text-warning';
      case 'alert':
        return 'bg-destructive/10 text-destructive';
      case 'earning':
        return 'bg-success/10 text-success';
      case 'ride':
        return 'bg-primary/10 text-primary';
      case 'success':
        return 'bg-success/10 text-success';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen pb-8">
        {/* Header */}
        <div className="page-header flex items-center justify-between safe-top">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="icon-button">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="text-lg font-semibold text-foreground">Notifications</h1>
          </div>
          <button className="text-sm text-primary font-medium">Mark all read</button>
        </div>

        {/* Notifications List */}
        <div className="px-4 pt-4 space-y-3">
          {notifications.map((notification) => (
            <div 
              key={notification.id}
              className={`ride-card ${!notification.read ? 'border-l-4 border-l-primary' : ''}`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${getIconColor(notification.type)}`}>
                  <notification.icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`font-semibold ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {notification.title}
                    </h4>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-primary rounded-full shrink-0 mt-2" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (if needed) */}
        {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center h-[60vh] px-4 text-center">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
              <Bell className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No notifications</h3>
            <p className="text-sm text-muted-foreground">You're all caught up!</p>
          </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default NotificationsScreen;
