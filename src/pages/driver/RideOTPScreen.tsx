import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { ArrowLeft, Shield, User } from 'lucide-react';

const RideOTPScreen: React.FC = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const correctOTP = '1234'; // Demo OTP

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const enteredOTP = otp.join('');
    if (enteredOTP === correctOTP) {
      navigate('/active-ride');
    } else {
      setError('Invalid OTP. Please try again.');
      setOtp(['', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <div className="page-header flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="icon-button">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Verify Ride OTP</h1>
        </div>

        {/* Content */}
        <div className="flex-1 px-6 pt-8">
          {/* User Info */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Priya Sharma</p>
              <p className="text-sm text-muted-foreground">Ask user for ride OTP</p>
            </div>
          </div>

          {/* OTP Section */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Enter Ride OTP</h3>
                <p className="text-sm text-muted-foreground">Ask the user for their 4-digit OTP</p>
              </div>
            </div>

            {/* OTP Inputs */}
            <div className="flex justify-center gap-4 mb-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="tel"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className={`w-14 h-14 text-center text-2xl font-bold rounded-xl border-2 bg-background focus:outline-none transition-colors ${
                    error ? 'border-destructive' : 'border-input focus:border-primary'
                  }`}
                />
              ))}
            </div>

            {error && (
              <p className="text-center text-sm text-destructive mb-4">{error}</p>
            )}

            <p className="text-center text-sm text-muted-foreground">
              Demo OTP: <span className="font-bold text-foreground">1234</span>
            </p>
          </div>

          {/* Security Note */}
          <div className="mt-6 p-4 bg-warning/10 rounded-xl">
            <p className="text-sm text-warning font-medium">
              ⚠️ Never start the ride without verifying the OTP from the user.
            </p>
          </div>
        </div>

        {/* Action */}
        <div className="px-6 py-6 safe-bottom">
          <button
            onClick={handleVerify}
            disabled={!otp.every((d) => d)}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start Ride
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default RideOTPScreen;
