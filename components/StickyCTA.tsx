'use client';

import { useState, useEffect } from 'react';
import { siteContent } from '@/content/site';
import Button from './Button';
import { getRazorpayUrlWithUTM } from '@/lib/url';
import { logCTAClick } from '@/lib/track';

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === 'undefined') return;
      
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;
      
      // Show after 10% scroll (between 10-15% as requested)
      if (scrollPercentage >= 10) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    handleScroll(); // Check initial state

    return () => window.removeEventListener('scroll', throttledScroll);
  }, []);

  const handleCTAClick = (location: string) => {
    if (typeof window === 'undefined') return;
    const urlWithUTM = getRazorpayUrlWithUTM(siteContent.razorpayUrl);
    logCTAClick('sticky', location, urlWithUTM);
    window.open(urlWithUTM, '_blank', 'noopener,noreferrer');
  };

  // Mobile Sticky Bottom CTA only (desktop is now in Header)
  if (!isVisible) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm shadow-lg">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              ₹999 · Reserve seat
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Refundable after Day 1
            </p>
          </div>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => handleCTAClick('sticky-mobile')}
            className="flex-shrink-0"
          >
            Reserve
          </Button>
        </div>
      </div>
    </div>
  );
}
