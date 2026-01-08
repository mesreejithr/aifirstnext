'use client';

import { siteContent } from '@/content/site';
import Button from './Button';
import { getRazorpayUrlWithUTM } from '@/lib/url';
import { logCTAClick } from '@/lib/track';

interface CTAButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  location: string;
  className?: string;
  showPrice?: boolean;
}

export default function CTAButton({
  variant = 'primary',
  size = 'md',
  children,
  location,
  className = '',
  showPrice = false,
}: CTAButtonProps) {
  const handleClick = () => {
    if (typeof window === 'undefined') return;
    const urlWithUTM = getRazorpayUrlWithUTM(siteContent.razorpayUrl);
    logCTAClick('button', location, urlWithUTM);
    window.open(urlWithUTM, '_blank', 'noopener,noreferrer');
  };

  const displayText = showPrice 
    ? `${children} - ${siteContent.price}`
    : children;

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleClick}
      className={className}
    >
      {displayText}
    </Button>
  );
}

