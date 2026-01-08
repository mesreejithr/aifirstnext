import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

export default function Card({ 
  children, 
  className = '', 
  hover = false,
  padding = 'md'
}: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const hoverClasses = hover 
    ? 'transition-all duration-200 hover:shadow-xl hover:-translate-y-1' 
    : '';

  return (
    <div 
      className={`
        bg-white dark:bg-neutral-900 
        rounded-xl 
        shadow-md 
        border border-neutral-200 dark:border-neutral-800
        ${paddingClasses[padding]}
        ${hoverClasses}
        ${className}
      `}
    >
      {children}
    </div>
  );
}



