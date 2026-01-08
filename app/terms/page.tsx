import { Section, Container, Card } from '@/components';
import { siteContent } from '@/content/site';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for AI-First Fresher program. Read our program terms, registration requirements, and participant conduct guidelines.',
  openGraph: {
    title: 'Terms of Service - AI-First Fresher',
    description: 'Terms of service for AI-First Fresher program. Read our program terms, registration requirements, and participant conduct guidelines.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service - AI-First Fresher',
    description: 'Terms of service for AI-First Fresher program.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <Section background="default" className="pt-24 pb-16">
      <Container size="lg">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Terms of Service
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Program Description
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              AI-First Fresher is a 2-day live workshop designed to teach early-career developers how to use AI coding tools effectively. The program includes live sessions, hands-on projects, and access to program materials.
            </p>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Registration and Payment
            </h2>
            <ul className="space-y-3 text-neutral-700 dark:text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>Registration requires payment of a fee of {siteContent.price}.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>Payment is processed securely through Razorpay.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>By registering, you agree to attend both days of the program.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>All program details, including dates and times, are provided at registration.</span>
              </li>
            </ul>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Refund Policy
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
              Full refund is available after Day 1 if the program is not relevant for you. Refund requests must be submitted via email within 24 hours after the Day 1 session ends. For complete details, please see our{' '}
              <Link href="/refund" className="text-blue-600 dark:text-blue-400 hover:underline">
                Refund Policy
              </Link>.
            </p>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Program Access
            </h2>
            <ul className="space-y-3 text-neutral-700 dark:text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>Live sessions are conducted via Zoom. Links are provided after registration.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>Program materials are provided for personal use only.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>Access to materials may be revoked if terms are violated.</span>
              </li>
            </ul>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Participant Conduct
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
              Participants are expected to:
            </p>
            <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 space-y-2 ml-4">
              <li>Respect other participants and instructors</li>
              <li>Not share program materials with non-participants</li>
              <li>Not record or distribute session content without permission</li>
              <li>Use program resources responsibly</li>
            </ul>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Limitation of Liability
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              This program is provided "as is" for educational purposes. We do not guarantee job placement, salary increases, or specific outcomes. Participants are responsible for applying what they learn. We are not liable for any indirect, incidental, or consequential damages arising from participation in the program.
            </p>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Changes to Terms
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated "Last updated" date. Continued participation after changes constitutes acceptance of the new terms.
            </p>
          </Card>

          <Card padding="lg">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Contact Us
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4">
              If you have questions about these terms, please contact us at{' '}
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

