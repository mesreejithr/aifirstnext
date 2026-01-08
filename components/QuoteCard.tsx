import Card from './Card';

interface QuoteCardProps {
  quote: string;
  author: string;
  role?: string;
  company?: string;
  className?: string;
}

export default function QuoteCard({ quote, author, role, company, className = '' }: QuoteCardProps) {
  return (
    <Card className={className} padding="lg">
      <div className="mb-4">
        <svg
          className="w-10 h-10 text-blue-600 dark:text-blue-400"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>
      <blockquote className="text-lg text-neutral-800 dark:text-neutral-200 mb-6 leading-relaxed">
        "{quote}"
      </blockquote>
      <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4">
        <p className="font-semibold text-neutral-900 dark:text-neutral-100">{author}</p>
        {role && (
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {role}
            {company && ` at ${company}`}
          </p>
        )}
      </div>
    </Card>
  );
}



