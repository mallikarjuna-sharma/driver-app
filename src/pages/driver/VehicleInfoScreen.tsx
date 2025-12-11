import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { ArrowLeft, Car, Calendar, Palette, FileText, Shield, ChevronRight, AlertCircle } from 'lucide-react';

const VehicleInfoScreen: React.FC = () => {
  const navigate = useNavigate();

  const vehicle = {
    type: 'Bike',
    brand: 'Honda',
    model: 'Activa 6G',
    year: '2022',
    color: 'Matte Grey',
    registrationNumber: 'KA 01 AB 1234',
    registrationExpiry: '15 Mar 2025',
    insuranceExpiry: '20 Dec 2024',
    pollutionExpiry: '10 Jan 2025',
  };

  const documents = [
    { 
      name: 'Registration Certificate', 
      expiry: vehicle.registrationExpiry, 
      status: 'valid',
      icon: FileText 
    },
    { 
      name: 'Insurance', 
      expiry: vehicle.insuranceExpiry, 
      status: 'expiring',
      icon: Shield 
    },
    { 
      name: 'Pollution Certificate', 
      expiry: vehicle.pollutionExpiry, 
      status: 'valid',
      icon: FileText 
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
          <h1 className="text-lg font-semibold text-foreground">Vehicle Info</h1>
        </div>

        {/* Vehicle Card */}
        <div className="px-4 pt-4">
          <div className="bg-primary rounded-2xl p-6 text-center">
            <div className="w-20 h-20 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Car className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-bold text-primary-foreground">
              {vehicle.brand} {vehicle.model}
            </h2>
            <p className="text-primary-foreground/80 mt-1">{vehicle.registrationNumber}</p>
            <span className="inline-block mt-3 px-4 py-1.5 bg-primary-foreground/20 rounded-full text-sm font-medium text-primary-foreground">
              {vehicle.type}
            </span>
          </div>
        </div>

        {/* Vehicle Details */}
        <div className="px-4 pt-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Vehicle Details</h3>
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Car className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Brand & Model</span>
              </div>
              <span className="font-medium text-foreground">{vehicle.brand} {vehicle.model}</span>
            </div>
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Year</span>
              </div>
              <span className="font-medium text-foreground">{vehicle.year}</span>
            </div>
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Palette className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Color</span>
              </div>
              <span className="font-medium text-foreground">{vehicle.color}</span>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Registration</span>
              </div>
              <span className="font-medium text-foreground">{vehicle.registrationNumber}</span>
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="px-4 pt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-foreground">Documents</h3>
            <button 
              onClick={() => navigate('/documents')}
              className="text-sm text-primary font-medium"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {documents.map((doc, index) => (
              <div 
                key={index}
                className={`ride-card flex items-center justify-between ${
                  doc.status === 'expiring' ? 'border-warning/50 bg-warning/5' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    doc.status === 'expiring' ? 'bg-warning/10' : 'bg-success/10'
                  }`}>
                    <doc.icon className={`w-5 h-5 ${
                      doc.status === 'expiring' ? 'text-warning' : 'text-success'
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{doc.name}</p>
                    <p className="text-sm text-muted-foreground">Expires: {doc.expiry}</p>
                  </div>
                </div>
                {doc.status === 'expiring' && (
                  <AlertCircle className="w-5 h-5 text-warning" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Update Button */}
        <div className="px-4 pt-6">
          <button className="btn-secondary">
            Request Vehicle Update
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default VehicleInfoScreen;
