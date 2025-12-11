import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import BottomNavigation from '@/components/driver/BottomNavigation';
import StarRating from '@/components/driver/StarRating';
import { 
  ChevronRight, 
  User, 
  Car, 
  FileText, 
  Wallet, 
  Settings, 
  HelpCircle, 
  LogOut,
  Phone,
  Mail,
  Shield,
  Bell
} from 'lucide-react';

const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Car, label: 'Vehicle Info', path: '/vehicle-info', badge: null },
    { icon: FileText, label: 'Documents', path: '/documents', badge: '2 Pending' },
    { icon: Wallet, label: 'Wallet & Payouts', path: '/wallet', badge: null },
    { icon: Bell, label: 'Notifications', path: '/notifications', badge: '3' },
    { icon: Settings, label: 'Settings', path: '/settings', badge: null },
    { icon: HelpCircle, label: 'Help & Support', path: '/support', badge: null },
  ];

  const driver = {
    name: 'Rajesh Singh',
    phone: '+91 98765 43210',
    email: 'rajesh.singh@email.com',
    rating: 4.8,
    totalRides: 1547,
    memberSince: 'March 2022',
  };

  return (
    <MobileLayout className="bg-background pb-20">
      {/* Header */}
      <div className="bg-primary pt-10 pb-20 px-4 safe-top">
        <h1 className="text-lg font-semibold text-primary-foreground mb-6">My Profile</h1>
        
        {/* Profile Card */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-primary-foreground/20 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-primary-foreground">{driver.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <StarRating rating={4} size="sm" />
              <span className="text-primary-foreground/80 text-sm">{driver.rating}</span>
            </div>
            <p className="text-primary-foreground/70 text-sm mt-1">
              {driver.totalRides} rides • Since {driver.memberSince}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Card */}
      <div className="px-4 -mt-10 relative z-10">
        <div className="bg-card rounded-2xl border border-border shadow-md p-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{driver.totalRides}</p>
              <p className="text-xs text-muted-foreground">Total Rides</p>
            </div>
            <div className="text-center border-x border-border">
              <p className="text-2xl font-bold text-foreground">{driver.rating}</p>
              <p className="text-xs text-muted-foreground">Rating</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-success">98%</p>
              <p className="text-xs text-muted-foreground">Acceptance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="px-4 pt-6">
        <div className="bg-card rounded-xl border border-border">
          <div className="flex items-center gap-4 p-4 border-b border-border">
            <Phone className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium text-foreground">{driver.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4">
            <Mail className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium text-foreground">{driver.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 pt-6">
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center justify-between p-4 hover:bg-muted transition-colors ${
                index < menuItems.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <item.icon className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-foreground">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    item.badge.includes('Pending') 
                      ? 'bg-warning/10 text-warning' 
                      : 'bg-primary/10 text-primary'
                  }`}>
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Verification Badge */}
      <div className="px-4 pt-6">
        <div className="bg-success/10 rounded-xl p-4 flex items-center gap-4">
          <Shield className="w-8 h-8 text-success" />
          <div>
            <p className="font-semibold text-foreground">Verified Driver</p>
            <p className="text-sm text-muted-foreground">All documents verified</p>
          </div>
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 pt-6 pb-8">
        <button 
          onClick={() => navigate('/login')}
          className="w-full flex items-center justify-center gap-2 p-4 rounded-xl border border-destructive text-destructive font-medium hover:bg-destructive/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>

      <BottomNavigation />
    </MobileLayout>
  );
};

export default ProfileScreen;
