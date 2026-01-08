'use client';

import { useState, useRef, useEffect } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
  className?: string;
}

export default function FAQ({ items, className = '' }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    switch (event.key) {
      case 'Enter':
      case ' ': // Spacebar
        event.preventDefault();
        toggleItem(index);
        break;
      case 'ArrowDown':
        event.preventDefault();
        const nextIndex = index < items.length - 1 ? index + 1 : 0;
        itemRefs.current[nextIndex]?.focus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        const prevIndex = index > 0 ? index - 1 : items.length - 1;
        itemRefs.current[prevIndex]?.focus();
        break;
      case 'Home':
        event.preventDefault();
        itemRefs.current[0]?.focus();
        break;
      case 'End':
        event.preventDefault();
        itemRefs.current[items.length - 1]?.focus();
        break;
    }
  };

  // Focus management when item opens
  useEffect(() => {
    if (openIndex !== null) {
      // Small delay to ensure content is rendered
      setTimeout(() => {
        const answerElement = document.getElementById(`faq-answer-${openIndex}`);
        if (answerElement) {
          // Announce to screen readers
          answerElement.setAttribute('tabIndex', '-1');
        }
      }, 100);
    }
  }, [openIndex]);

  return (
    <div 
      className={`space-y-4 ${className}`}
      role="region"
      aria-label="Frequently Asked Questions"
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden bg-white dark:bg-neutral-900"
          >
            <button
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              onClick={() => toggleItem(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-neutral-900"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
              id={`faq-question-${index}`}
              type="button"
            >
              <span className="font-semibold text-neutral-900 dark:text-neutral-100 pr-8">
                {item.question}
              </span>
              <svg
                className={`w-5 h-5 text-neutral-500 dark:text-neutral-400 flex-shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
              }`}
              hidden={!isOpen}
            >
              <div className="px-6 py-4 text-neutral-600 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

