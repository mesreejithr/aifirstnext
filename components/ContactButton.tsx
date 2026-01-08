'use client';

import { useState } from 'react';
import Button from './Button';
import Card from './Card';

interface ContactButtonProps {
  email: string;
  whatsappNumber: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export default function ContactButton({ 
  email, 
  whatsappNumber,
  variant = 'outline',
  size = 'lg'
}: ContactButtonProps) {
  const [showContact, setShowContact] = useState(false);

  const handleWhatsAppClick = () => {
    // Remove all non-digits and ensure country code format
    const cleanNumber = whatsappNumber.replace(/\D/g, '');
    // If number doesn't start with country code, assume it's Indian (+91)
    const formattedNumber = cleanNumber.startsWith('91') ? cleanNumber : `91${cleanNumber}`;
    const url = `https://wa.me/${formattedNumber}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${email}`;
  };

  return (
    <div className="relative">
      <Button 
        variant={variant} 
        size={size}
        onClick={() => setShowContact(!showContact)}
      >
        Have Questions? Contact Us
      </Button>
      
      {showContact && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowContact(false)}
          />
          <Card 
            padding="lg" 
            className="absolute top-full mt-2 left-0 sm:right-0 sm:left-auto z-50 min-w-[280px] shadow-lg"
          >
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
                Contact Us
              </h3>
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                    Email
                  </p>
                  <button
                    onClick={handleEmailClick}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    {email}
                  </button>
                </div>
                
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                    WhatsApp
                  </p>
                  <button
                    onClick={handleWhatsAppClick}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    {whatsappNumber}
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

