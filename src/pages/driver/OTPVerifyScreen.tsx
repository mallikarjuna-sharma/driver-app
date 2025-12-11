import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { ArrowLeft, RefreshCw } from 'lucide-react';

const OTPVerifyScreen: React.FC = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto submit when complete
    if (newOtp.every((digit) => digit) && newOtp.join('').length === 4) {
      setTimeout(() => navigate('/home'), 500);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (resendTimer === 0) {
      setResendTimer(30);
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
          <h1 className="text-lg font-semibold text-foreground">Verify OTP</h1>
        </div>

        {/* Content */}
        <div className="flex-1 px-6 pt-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Enter verification code
            </h2>
            <p className="text-muted-foreground">
              We've sent a 4-digit code to{' '}
              <span className="font-semibold text-foreground">+91 98765 43210</span>
            </p>
          </div>

          {/* OTP Inputs */}
          <div className="flex justify-center gap-4 mb-8">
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
                className="w-14 h-14 text-center text-2xl font-bold rounded-xl border-2 border-input bg-card focus:border-primary focus:outline-none transition-colors"
              />
            ))}
          </div>

          {/* Resend */}
          <div className="text-center">
            <button
              onClick={handleResend}
              disabled={resendTimer > 0}
              className={`inline-flex items-center gap-2 font-medium ${
                resendTimer > 0 ? 'text-muted-foreground' : 'text-primary'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${resendTimer > 0 ? '' : 'hover:rotate-180 transition-transform'}`} />
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-8">
          <button
            onClick={() => navigate('/home')}
            disabled={!otp.every((d) => d)}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Verify & Continue
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default OTPVerifyScreen;
