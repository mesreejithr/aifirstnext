'use client';

import Button from './Button';

export default function LearnMoreButton() {
  const handleClick = () => {
    const element = document.getElementById('why-exists');
    if (element) {
      const headerOffset = 80; // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <Button 
      variant="outline" 
      size="lg"
      onClick={handleClick}
    >
      Learn More
    </Button>
  );
}

