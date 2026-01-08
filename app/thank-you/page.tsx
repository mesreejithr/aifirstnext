import { Section, Container, Card, Button, Badge } from '@/components';
import { siteContent } from '@/content/site';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thank You - Registration Confirmed',
  description: 'Your registration for AI-First Fresher has been confirmed. Check your email for program details and next steps.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouPage() {
  return (
    <Section background="default" className="pt-24 pb-16 min-h-screen">
      <Container size="lg">
        <div className="max-w-3xl mx-auto">
          {/* Confirmation Message */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20 mb-6">
              <svg
                className="w-8 h-8 text-green-600 dark:text-green-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
              Registration Confirmed!
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-2">
              Thank you for enrolling in {siteContent.programName}
            </p>
            <Badge variant="success" className="mt-4">
              {siteContent.dates.formatted}
            </Badge>
          </div>

          {/* What Happens Next */}
          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
              What Happens Next
            </h2>
            <div className="space-y-6">
              {siteContent.afterRegister.map((step, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-neutral-700 dark:text-neutral-300 text-lg leading-relaxed">
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Program Details */}
          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Program Details
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-neutral-600 dark:text-neutral-400">Dates:</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {siteContent.dates.formatted}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-neutral-600 dark:text-neutral-400">Duration:</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {siteContent.duration}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-neutral-600 dark:text-neutral-400">Time:</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {siteContent.time}
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-neutral-600 dark:text-neutral-400">Fee:</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {siteContent.price}
                </span>
              </div>
            </div>
          </Card>

          {/* Support Contact */}
          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Need Help?
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed">
              If you have any questions or need assistance, we're here to help. Reach out to us through:
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-neutral-600 dark:text-neutral-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">Email</p>
                  <a
                    href={`mailto:${siteContent.supportEmail}`}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    {siteContent.supportEmail}
                  </a>
                </div>
              </div>
            </div>
          </Card>

          {/* WhatsApp CTA */}
          <Card padding="lg" className="mb-8 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500 mb-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                Join Our WhatsApp Group
              </h2>
              <p className="text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed">
                Connect with other participants, get updates, and ask questions in our private WhatsApp group.
              </p>
              <a
                href={`https://wa.me/${siteContent.whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  <svg
                    className="w-5 h-5 mr-2 inline-block"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Join WhatsApp Group
                </Button>
              </a>
            </div>
          </Card>

          {/* Refund Reminder */}
          <Card padding="lg" className="mb-8 border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <svg
                className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  Remember: Full Refund Available
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 text-sm leading-relaxed">
                  {siteContent.refundNote} Request a refund within 24 hours after Day 1 session ends. See our{' '}
                  <Link href="/refund" className="text-blue-600 dark:text-blue-400 hover:underline">
                    refund policy
                  </Link>{' '}
                  for details.
                </p>
              </div>
            </div>
          </Card>

          {/* Back to Home */}
          <div className="text-center">
            <Link href="/">
              <Button variant="outline" size="lg">
                ← Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}

