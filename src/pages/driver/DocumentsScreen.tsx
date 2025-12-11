import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { ArrowLeft, FileText, Shield, CreditCard, Car, CheckCircle, AlertCircle, Clock, Upload } from 'lucide-react';

const DocumentsScreen: React.FC = () => {
  const navigate = useNavigate();

  const documents = [
    { 
      name: 'Driving License', 
      number: 'DL-1420110012345',
      expiry: '15 Aug 2028',
      status: 'verified',
      icon: CreditCard 
    },
    { 
      name: 'Aadhaar Card', 
      number: 'XXXX XXXX 4567',
      expiry: null,
      status: 'verified',
      icon: FileText 
    },
    { 
      name: 'PAN Card', 
      number: 'ABCDE1234F',
      expiry: null,
      status: 'verified',
      icon: FileText 
    },
    { 
      name: 'Vehicle RC', 
      number: 'KA 01 AB 1234',
      expiry: '15 Mar 2025',
      status: 'verified',
      icon: Car 
    },
    { 
      name: 'Vehicle Insurance', 
      number: 'INS-2024-123456',
      expiry: '20 Dec 2024',
      status: 'expiring',
      icon: Shield 
    },
    { 
      name: 'Pollution Certificate', 
      number: 'PUC-2024-7890',
      expiry: '10 Jan 2025',
      status: 'pending',
      icon: FileText 
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return {
          icon: CheckCircle,
          text: 'Verified',
          className: 'bg-success/10 text-success',
        };
      case 'pending':
        return {
          icon: Clock,
          text: 'Pending',
          className: 'bg-warning/10 text-warning',
        };
      case 'expiring':
        return {
          icon: AlertCircle,
          text: 'Expiring Soon',
          className: 'bg-warning/10 text-warning',
        };
      case 'rejected':
        return {
          icon: AlertCircle,
          text: 'Rejected',
          className: 'bg-destructive/10 text-destructive',
        };
      default:
        return {
          icon: Clock,
          text: 'Unknown',
          className: 'bg-muted text-muted-foreground',
        };
    }
  };

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen pb-8">
        {/* Header */}
        <div className="page-header flex items-center gap-4 safe-top">
          <button onClick={() => navigate(-1)} className="icon-button">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Documents</h1>
        </div>

        {/* Summary */}
        <div className="px-4 pt-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="stat-card text-center bg-success/10">
              <CheckCircle className="w-6 h-6 text-success mx-auto mb-1" />
              <p className="text-lg font-bold text-foreground">4</p>
              <p className="text-xs text-muted-foreground">Verified</p>
            </div>
            <div className="stat-card text-center bg-warning/10">
              <Clock className="w-6 h-6 text-warning mx-auto mb-1" />
              <p className="text-lg font-bold text-foreground">1</p>
              <p className="text-xs text-muted-foreground">Pending</p>
            </div>
            <div className="stat-card text-center bg-warning/10">
              <AlertCircle className="w-6 h-6 text-warning mx-auto mb-1" />
              <p className="text-lg font-bold text-foreground">1</p>
              <p className="text-xs text-muted-foreground">Expiring</p>
            </div>
          </div>
        </div>

        {/* Documents List */}
        <div className="px-4 pt-6 space-y-3">
          {documents.map((doc, index) => {
            const statusBadge = getStatusBadge(doc.status);
            const StatusIcon = statusBadge.icon;
            
            return (
              <div 
                key={index}
                className={`ride-card ${
                  doc.status === 'expiring' || doc.status === 'pending' 
                    ? 'border-warning/30' 
                    : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    doc.status === 'verified' ? 'bg-success/10' : 'bg-warning/10'
                  }`}>
                    <doc.icon className={`w-6 h-6 ${
                      doc.status === 'verified' ? 'text-success' : 'text-warning'
                    }`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-foreground">{doc.name}</h4>
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusBadge.className}`}>
                        <StatusIcon className="w-3 h-3" />
                        {statusBadge.text}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{doc.number}</p>
                    {doc.expiry && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Expires: {doc.expiry}
                      </p>
                    )}
                  </div>
                </div>

                {(doc.status === 'expiring' || doc.status === 'pending') && (
                  <button className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium">
                    <Upload className="w-4 h-4" />
                    {doc.status === 'pending' ? 'Upload Document' : 'Update Document'}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Add Document */}
        <div className="px-4 pt-6">
          <button className="btn-secondary flex items-center justify-center gap-2">
            <Upload className="w-5 h-5" />
            Add New Document
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default DocumentsScreen;
