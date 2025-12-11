import React from 'react';

interface MobileLayoutProps {
  children: React.ReactNode;
  className?: string;
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ children, className = '' }) => {
  return (
    <div className={`mobile-container ${className}`}>
      {children}
    </div>
  );
};

export default MobileLayout;
