import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { ArrowLeft, Bell, Navigation, Volume2, Moon, Globe, Shield, ChevronRight, ToggleLeft, ToggleRight } from 'lucide-react';

const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    notifications: true,
    sounds: true,
    darkMode: false,
    autoAccept: false,
    shareLocation: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const settingsGroups = [
    {
      title: 'Preferences',
      items: [
        {
          icon: Bell,
          label: 'Push Notifications',
          description: 'Get ride alerts and updates',
          type: 'toggle' as const,
          key: 'notifications' as const,
        },
        {
          icon: Volume2,
          label: 'Sound & Vibration',
          description: 'Play sound for new rides',
          type: 'toggle' as const,
          key: 'sounds' as const,
        },
        {
          icon: Moon,
          label: 'Dark Mode',
          description: 'Switch to dark theme',
          type: 'toggle' as const,
          key: 'darkMode' as const,
        },
      ],
    },
    {
      title: 'Ride Settings',
      items: [
        {
          icon: Navigation,
          label: 'Navigation App',
          description: 'Google Maps',
          type: 'link' as const,
        },
        {
          icon: ToggleRight,
          label: 'Auto Accept Rides',
          description: 'Automatically accept ride requests',
          type: 'toggle' as const,
          key: 'autoAccept' as const,
        },
        {
          icon: Shield,
          label: 'Share Live Location',
          description: 'Share location with support',
          type: 'toggle' as const,
          key: 'shareLocation' as const,
        },
      ],
    },
    {
      title: 'General',
      items: [
        {
          icon: Globe,
          label: 'Language',
          description: 'English',
          type: 'link' as const,
        },
      ],
    },
  ];

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen pb-8">
        {/* Header */}
        <div className="page-header flex items-center gap-4 safe-top">
          <button onClick={() => navigate(-1)} className="icon-button">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Settings</h1>
        </div>

        {/* Settings Groups */}
        <div className="px-4 pt-4 space-y-6">
          {settingsGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
                {group.title}
              </h3>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                {group.items.map((item, index) => (
                  <div
                    key={item.label}
                    className={`flex items-center justify-between p-4 ${
                      index < group.items.length - 1 ? 'border-b border-border' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    
                    {item.type === 'toggle' && item.key && (
                      <button
                        onClick={() => toggleSetting(item.key)}
                        className={`w-12 h-7 rounded-full transition-colors ${
                          settings[item.key] ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                            settings[item.key] ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    )}
                    
                    {item.type === 'link' && (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* App Info */}
        <div className="px-4 pt-8 text-center">
          <p className="text-sm text-muted-foreground">RideDriver Partner App</p>
          <p className="text-xs text-muted-foreground mt-1">Version 2.4.1</p>
        </div>
      </div>
    </MobileLayout>
  );
};

export default SettingsScreen;
