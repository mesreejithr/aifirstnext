'use client';

import { type MouseEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from './Container';
import Button from './Button';
import { siteContent } from '@/content/site';
import { getRazorpayUrlWithUTM } from '@/lib/url';
import { logCTAClick } from '@/lib/track';

export default function Header() {
  const handleCTAClick = (location: string) => {
    if (typeof window === 'undefined') return;
    const urlWithUTM = getRazorpayUrlWithUTM(siteContent.razorpayUrl);
    logCTAClick('header', location, urlWithUTM);
    window.open(urlWithUTM, '_blank', 'noopener,noreferrer');
  };

  const handleSmoothScroll = (sectionId: string, e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // Account for sticky header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Desktop Header */}
      <header className="hidden md:block sticky top-0 z-50 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm shadow-sm">
        <Container>
          <nav className="flex items-center justify-between h-16" aria-label="Main navigation">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center flex-shrink-0">
                <Image
                  src="/hireclap-logo-HD.svg"
                  alt="Hireclap"
                  width={140}
                  height={45}
                  className="h-9 w-auto object-contain"
                  priority
                />
              </Link>
              <div className="hidden lg:flex items-center gap-6">
                <a 
                  href="#program-format"
                  onClick={(e) => handleSmoothScroll('program-format', e)}
                  className="text-sm text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Program
                </a>
                <a 
                  href="#pricing"
                  onClick={(e) => handleSmoothScroll('pricing', e)}
                  className="text-sm text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Pricing
                </a>
                <a 
                  href="#faq"
                  onClick={(e) => handleSmoothScroll('faq', e)}
                  className="text-sm text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  FAQ
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden xl:flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                    {siteContent.dates.formatted}
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    {siteContent.duration}
                  </p>
                </div>
                <div className="h-6 w-px bg-neutral-200 dark:bg-neutral-800" />
              </div>
              <div className="flex items-center gap-2">
                <p className="text-base font-bold text-blue-600 dark:text-blue-400">
                  {siteContent.price}
                </p>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => handleCTAClick('header-desktop')}
                  className="whitespace-nowrap"
                >
                  Reserve your seat
                </Button>
              </div>
            </div>
          </nav>
        </Container>
      </header>

      {/* Mobile Header - Simple Navigation */}
      <header className="md:hidden sticky top-0 z-50 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm">
        <Container>
          <nav className="flex items-center justify-between h-16" aria-label="Main navigation">
            <Link href="/" className="flex items-center">
              <Image
                src="/hireclap-logo-HD.svg"
                alt="Hireclap"
                width={120}
                height={38}
                className="h-8 w-auto object-contain"
                priority
              />
            </Link>
            <div className="flex items-center gap-3">
              <a 
                href="#what-is"
                onClick={(e) => handleSmoothScroll('what-is', e)}
                className="text-xs text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                What's Included
              </a>
              <a 
                href="#program-format"
                onClick={(e) => handleSmoothScroll('program-format', e)}
                className="text-xs text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                Program
              </a>
              <a 
                href="#pricing"
                onClick={(e) => handleSmoothScroll('pricing', e)}
                className="text-xs text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                Pricing
              </a>
              <a 
                href="#faq"
                onClick={(e) => handleSmoothScroll('faq', e)}
                className="text-xs text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                FAQ
              </a>
            </div>
          </nav>
        </Container>
      </header>
    </>
  );
}

