import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { Car, Phone, ArrowRight } from 'lucide-react';

const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      navigate('/verify-otp');
    }
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <div className="bg-primary pt-12 pb-16 px-6 rounded-b-[2.5rem]">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
              <Car className="w-7 h-7 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-primary-foreground">RideDriver</span>
          </div>
          
          <h1 className="text-3xl font-bold text-primary-foreground mb-2">
            Welcome Back!
          </h1>
          <p className="text-primary-foreground/80">
            Login to start accepting rides
          </p>
        </div>

        {/* Form */}
        <div className="flex-1 px-6 pt-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">+91</span>
                  <div className="w-px h-5 bg-border" />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter your mobile number"
                  className="input-field pl-24"
                  maxLength={10}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={phone.length < 10}
              className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Continue</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Terms */}
          <p className="text-center text-sm text-muted-foreground mt-8 px-4">
            By continuing, you agree to our{' '}
            <span className="text-primary font-medium">Terms of Service</span>
            {' '}and{' '}
            <span className="text-primary font-medium">Privacy Policy</span>
          </p>
        </div>

        {/* Footer illustration */}
        <div className="mt-auto px-6 pb-8">
          <div className="bg-muted rounded-2xl p-6 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Car className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Drive with us</h3>
            <p className="text-sm text-muted-foreground">
              Earn money on your schedule
            </p>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default LoginScreen;
