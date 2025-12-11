import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { ArrowLeft, Wallet, ArrowUpRight, ArrowDownLeft, Building2, Plus, ChevronRight, Clock } from 'lucide-react';

const WalletScreen: React.FC = () => {
  const navigate = useNavigate();

  const walletData = {
    balance: 4520,
    pendingPayout: 1245,
    lastPayout: 8500,
    lastPayoutDate: '05 Dec 2024',
  };

  const transactions = [
    { id: 1, type: 'credit', title: 'Ride Earnings', amount: 156, time: '10:30 AM', date: 'Today' },
    { id: 2, type: 'credit', title: 'Ride Earnings', amount: 320, time: '09:15 AM', date: 'Today' },
    { id: 3, type: 'credit', title: 'Incentive Bonus', amount: 200, time: '08:00 AM', date: 'Today' },
    { id: 4, type: 'debit', title: 'Withdrawal', amount: 8500, time: '11:00 AM', date: 'Yesterday' },
    { id: 5, type: 'credit', title: 'Ride Earnings', amount: 410, time: '06:30 PM', date: 'Yesterday' },
  ];

  const bankAccount = {
    name: 'HDFC Bank',
    number: 'XXXX XXXX 4567',
    ifsc: 'HDFC0001234',
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen pb-8">
        {/* Header */}
        <div className="bg-primary pt-10 pb-20 px-4 safe-top">
          <div className="flex items-center gap-4 mb-6">
            <button onClick={() => navigate(-1)} className="icon-button bg-primary-foreground/20">
              <ArrowLeft className="w-5 h-5 text-primary-foreground" />
            </button>
            <h1 className="text-lg font-semibold text-primary-foreground">Wallet</h1>
          </div>

          {/* Balance */}
          <div className="text-center">
            <p className="text-primary-foreground/80 text-sm">Available Balance</p>
            <h2 className="text-4xl font-bold text-primary-foreground mt-1">
              ₹{walletData.balance.toLocaleString()}
            </h2>
          </div>
        </div>

        {/* Action Cards */}
        <div className="px-4 -mt-10 relative z-10">
          <div className="bg-card rounded-2xl border border-border shadow-lg p-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="stat-card flex items-center gap-3">
                <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Pending</p>
                  <p className="font-bold text-foreground">₹{walletData.pendingPayout}</p>
                </div>
              </div>
              <div className="stat-card flex items-center gap-3">
                <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Last Payout</p>
                  <p className="font-bold text-foreground">₹{walletData.lastPayout}</p>
                </div>
              </div>
            </div>

            <button className="btn-primary mt-4">
              Withdraw to Bank
            </button>
          </div>
        </div>

        {/* Bank Account */}
        <div className="px-4 pt-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Bank Account</h3>
          <div className="ride-card flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{bankAccount.name}</p>
                <p className="text-sm text-muted-foreground">{bankAccount.number}</p>
              </div>
            </div>
            <button className="text-primary text-sm font-medium">Change</button>
          </div>
        </div>

        {/* Transactions */}
        <div className="px-4 pt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
            <button className="text-sm text-primary font-medium flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-3">
            {transactions.map((txn) => (
              <div key={txn.id} className="ride-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    txn.type === 'credit' ? 'bg-success/10' : 'bg-destructive/10'
                  }`}>
                    {txn.type === 'credit' ? (
                      <ArrowDownLeft className="w-5 h-5 text-success" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-destructive" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{txn.title}</p>
                    <p className="text-xs text-muted-foreground">{txn.date} • {txn.time}</p>
                  </div>
                </div>
                <span className={`font-bold ${
                  txn.type === 'credit' ? 'text-success' : 'text-destructive'
                }`}>
                  {txn.type === 'credit' ? '+' : '-'}₹{txn.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default WalletScreen;
