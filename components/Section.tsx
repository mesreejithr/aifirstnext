import { ReactNode } from 'react';
import Container from './Container';

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  id?: string;
  background?: 'default' | 'muted' | 'accent';
}

export default function Section({ 
  children, 
  className = '', 
  containerClassName = '',
  containerSize = 'lg',
  id,
  background = 'default'
}: SectionProps) {
  const backgroundClasses = {
    default: 'bg-white dark:bg-neutral-950',
    muted: 'bg-neutral-50 dark:bg-neutral-900',
    accent: 'bg-neutral-100 dark:bg-neutral-800',
  };

  return (
    <section 
      id={id}
      className={`py-10 sm:py-12 lg:py-16 ${backgroundClasses[background]} ${className}`}
    >
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}

