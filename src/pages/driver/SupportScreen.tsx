import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/driver/MobileLayout';
import { ArrowLeft, Phone, MessageCircle, Mail, FileText, HelpCircle, ChevronRight, ExternalLink } from 'lucide-react';

const SupportScreen: React.FC = () => {
  const navigate = useNavigate();

  const supportOptions = [
    {
      icon: Phone,
      title: 'Call Support',
      description: '24/7 driver support line',
      action: 'tel:+911800123456',
      type: 'external',
    },
    {
      icon: MessageCircle,
      title: 'Chat with Us',
      description: 'Get instant help via chat',
      action: '#chat',
      type: 'internal',
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'support@ridedriver.com',
      action: 'mailto:support@ridedriver.com',
      type: 'external',
    },
  ];

  const faqItems = [
    { question: 'How do I update my documents?', category: 'Documents' },
    { question: 'When will I receive my payout?', category: 'Payments' },
    { question: 'How do incentives work?', category: 'Earnings' },
    { question: 'How to handle ride disputes?', category: 'Rides' },
    { question: 'Vehicle change process', category: 'Vehicle' },
    { question: 'Account verification issues', category: 'Account' },
  ];

  const quickLinks = [
    { icon: FileText, label: 'Terms of Service', url: '#' },
    { icon: FileText, label: 'Privacy Policy', url: '#' },
    { icon: FileText, label: 'Driver Guidelines', url: '#' },
  ];

  return (
    <MobileLayout className="bg-background">
      <div className="min-h-screen pb-8">
        {/* Header */}
        <div className="page-header flex items-center gap-4 safe-top">
          <button onClick={() => navigate(-1)} className="icon-button">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Help & Support</h1>
        </div>

        {/* Hero */}
        <div className="px-4 pt-4">
          <div className="bg-primary rounded-2xl p-6 text-center">
            <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-bold text-primary-foreground mb-2">How can we help?</h2>
            <p className="text-primary-foreground/80 text-sm">
              Get support for rides, payments, and more
            </p>
          </div>
        </div>

        {/* Contact Options */}
        <div className="px-4 pt-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Contact Us</h3>
          <div className="space-y-3">
            {supportOptions.map((option) => (
              <a
                key={option.title}
                href={option.action}
                className="ride-card flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <option.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{option.title}</p>
                    <p className="text-sm text-muted-foreground">{option.description}</p>
                  </div>
                </div>
                {option.type === 'external' ? (
                  <ExternalLink className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                )}
              </a>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="px-4 pt-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Frequently Asked Questions</h3>
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            {faqItems.map((faq, index) => (
              <button
                key={index}
                className={`w-full flex items-center justify-between p-4 hover:bg-muted transition-colors ${
                  index < faqItems.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                    {faq.category}
                  </span>
                  <span className="text-sm font-medium text-foreground text-left">{faq.question}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="px-4 pt-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Quick Links</h3>
          <div className="grid grid-cols-3 gap-3">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                className="stat-card flex flex-col items-center gap-2 text-center hover:border-primary transition-colors"
              >
                <link.icon className="w-6 h-6 text-primary" />
                <span className="text-xs font-medium text-foreground">{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Emergency */}
        <div className="px-4 pt-6">
          <div className="bg-destructive/10 rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-destructive/20 rounded-full flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Emergency?</p>
              <p className="text-sm text-muted-foreground">
                Call 112 for immediate assistance
              </p>
            </div>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default SupportScreen;
