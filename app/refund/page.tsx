import { Section, Container, Card } from '@/components';
import { siteContent } from '@/content/site';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'Full refund after Day 1 if the program is not relevant for you. Request via email within 24 hours after Day 1 session ends.',
  openGraph: {
    title: 'Refund Policy - AI-First Fresher',
    description: 'Full refund after Day 1 if the program is not relevant for you. Request via email within 24 hours after Day 1 session ends.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Refund Policy - AI-First Fresher',
    description: 'Full refund after Day 1 if the program is not relevant for you.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RefundPage() {
  return (
    <Section background="default" className="pt-24 pb-16">
      <Container size="lg">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Refund Policy
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Full Refund After Day 1
            </h2>
            <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
              We offer a <strong>full refund</strong> if after Day 1 you find the program is not relevant for you.
            </p>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
              This is a fee, not a payment for a service. If the program doesn't meet your needs after the first day, we'll refund you completely—no questions asked.
            </p>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              How to Request a Refund
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  1. Send an Email
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 mb-2">
                  Email us at <a href={`mailto:${siteContent.supportEmail}`} className="text-blue-600 dark:text-blue-400 hover:underline">{siteContent.supportEmail}</a> with your refund request.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  2. Include Your Details
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 mb-2">
                  Please include:
                </p>
                <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 space-y-1 ml-4">
                  <li>Your full name</li>
                  <li>Email address used for registration</li>
                  <li>Transaction ID or payment reference</li>
                  <li>Brief reason for the refund request (optional)</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  3. Timing
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300">
                  Refund requests must be submitted <strong>within 24 hours after the Day 1 session ends</strong>. We'll process your refund within 5-7 business days.
                </p>
              </div>
            </div>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Important Notes
            </h2>
            <ul className="space-y-3 text-neutral-700 dark:text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>Refunds are only available after Day 1, not before the program starts.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>You must attend Day 1 to be eligible for a refund.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>Refund requests submitted after 24 hours of Day 1 session ending will not be processed.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>Refunds will be processed to the original payment method used during registration.</span>
              </li>
            </ul>
          </Card>

          <Card padding="lg">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Questions?
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4">
              If you have any questions about our refund policy, please contact us at{' '}
              <a href={`mailto:${siteContent.supportEmail}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                {siteContent.supportEmail}
              </a>
            </p>
            <Link 
              href="/" 
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              ← Back to Home
            </Link>
          </Card>
        </div>
      </Container>
    </Section>
  );
}

