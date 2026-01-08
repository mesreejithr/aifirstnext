import { Section, Container, Card } from '@/components';
import { siteContent } from '@/content/site';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for AI-First Fresher program. Learn how we collect, use, and protect your personal information.',
  openGraph: {
    title: 'Privacy Policy - AI-First Fresher',
    description: 'Privacy policy for AI-First Fresher program. Learn how we collect, use, and protect your personal information.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy - AI-First Fresher',
    description: 'Privacy policy for AI-First Fresher program.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPage() {
  return (
    <Section background="default" className="pt-24 pb-16">
      <Container size="lg">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Information We Collect
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
              When you register for the AI-First Fresher program, we collect:
            </p>
            <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 space-y-2 ml-4">
              <li>Name and email address</li>
              <li>Payment information (processed securely through Razorpay)</li>
              <li>Information you provide during registration</li>
              <li>Usage data and interactions with our program materials</li>
            </ul>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              How We Use Your Information
            </h2>
            <ul className="space-y-3 text-neutral-700 dark:text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>To provide and deliver the program services</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>To communicate with you about the program</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>To process payments and refunds</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>To improve our program and services</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold mt-1">•</span>
                <span>To send you program-related updates and materials</span>
              </li>
            </ul>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Data Security
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              We take data security seriously. Your payment information is processed securely through Razorpay, and we use industry-standard security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.
            </p>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Third-Party Services
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
              We use third-party services that may collect information:
            </p>
            <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 space-y-2 ml-4">
              <li><strong>Razorpay:</strong> For payment processing. Their privacy policy applies to payment data.</li>
              <li><strong>Zoom:</strong> For live sessions. Their privacy policy applies to session data.</li>
              <li><strong>WhatsApp:</strong> For participant communication. Their privacy policy applies to messages.</li>
            </ul>
          </Card>

          <Card padding="lg" className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Your Rights
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 space-y-2 ml-4">
              <li>Access your personal information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
            </ul>
          </Card>

          <Card padding="lg">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Contact Us
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4">
              If you have questions about this privacy policy, please contact us at{' '}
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

