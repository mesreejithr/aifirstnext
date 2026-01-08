import { Section, Button, Card, Badge } from '@/components';
import { FAQ, Testimonial, QuoteCard, StickyCTA, CTAButton } from '@/components';
import { siteContent } from '@/content/site';
import type { Metadata } from 'next';
import ContactButton from '@/components/ContactButton';

export const metadata: Metadata = {
  title: siteContent.headline,
  description: siteContent.subheadline,
  openGraph: {
    title: siteContent.headline,
    description: siteContent.subheadline,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteContent.headline,
    description: siteContent.subheadline,
  },
};

export default function Home() {
  return (
    <>
      <StickyCTA />
      
      {/* 1. Hero Section */}
      <Section id="hero" background="default" className="pt-24 sm:pt-32 md:pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="primary" className="mb-6 text-base px-4 py-1.5">
            {siteContent.programName}
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 tracking-tight">
            {siteContent.headline}
          </h1>
          <p className="text-xl sm:text-2xl text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
            {siteContent.subheadline}
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-500 mb-8 italic">
            {siteContent.credibilityLine}
          </p>
          <div className="mb-6">
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
              {siteContent.dates.formatted} • {siteContent.duration} • {siteContent.time}
            </p>
          </div>
          
          {/* Decision Box */}
          <div className="mb-8 flex justify-center">
            <Card padding="lg" className="w-full max-w-md bg-blue-50 dark:bg-blue-950/20 border-2 border-blue-200 dark:border-blue-800">
              <div className="text-center space-y-3">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                  Join the live 2-day workshop
                </h3>
                <div className="space-y-2">
                  <p className="text-base font-semibold text-neutral-800 dark:text-neutral-200">
                    ₹999 commitment fee
                  </p>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300">
                    ✅ Full refund after Day 1 if not relevant
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-center mb-6">
            <CTAButton variant="primary" size="lg" location="hero">
              Reserve your seat
            </CTAButton>
          </div>
        </div>
      </Section>

      {/* 2. Why This Program Exists */}
      <Section id="why-exists" background="muted">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 text-center">
            Why This Program Exists
          </h2>
          <Card padding="lg">
            <div className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-4">
              {siteContent.whyExists.split('\n\n').map((paragraph, index) => (
                <p key={index} className={paragraph.trim().startsWith('"') ? 'italic text-neutral-600 dark:text-neutral-400' : ''}>
                  {paragraph.trim()}
                </p>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      {/* 3. What Employers Are Saying */}
      <Section id="employers" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-12 text-center">
            What Employers Are Saying
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {siteContent.employerQuotes.map((quote, index) => (
              <QuoteCard
                key={index}
                quote={quote.quote}
                author={quote.author}
                role={quote.role}
                company={quote.company}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Participant Feedback */}
      <Section id="testimonials" background="muted">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4 text-center">
            Participant Feedback
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-12 text-center max-w-2xl mx-auto">
            Feedback from early-career developers who completed the program
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {siteContent.testimonials.map((testimonial, index) => (
              <Testimonial
                key={index}
                name={testimonial.name}
                role={testimonial.role}
                content={testimonial.content}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* 5. What This Program is NOT */}
      <Section id="what-not" background="default">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 text-center">
            What This Program is NOT
          </h2>
          <Card padding="lg">
            <ul className="space-y-3">
              {siteContent.whatNot.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-red-500 dark:text-red-400 text-lg font-bold mt-0.5">✗</span>
                  <p className="text-neutral-700 dark:text-neutral-300">{item}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* 6. What This Program IS */}
      <Section id="what-is" background="muted">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 text-center">
            What This Program IS
          </h2>
          <Card padding="lg">
            <ul className="space-y-3">
              {siteContent.whatIs.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-green-500 dark:text-green-400 text-lg font-bold mt-0.5">✓</span>
                  <p className="text-neutral-700 dark:text-neutral-300">{item}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* 7. Who This is For + Not Suitable If */}
      <Section id="who-for" background="default">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                Who This is For
              </h2>
              <div className="space-y-3">
                {siteContent.whoFor.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-blue-600 dark:text-blue-400 text-xl font-bold mt-1">→</span>
                    <p className="text-neutral-700 dark:text-neutral-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                Not Suitable If
              </h2>
              <div className="space-y-3">
                {siteContent.notSuitable.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-red-500 dark:text-red-400 text-xl font-bold mt-1">✗</span>
                    <p className="text-neutral-700 dark:text-neutral-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 8. What You'll Be Able to Do */}
      <Section id="what-youll-do" background="muted">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-8 text-center">
            What You'll Be Able to Do
          </h2>
          <Card padding="lg">
            <ul className="space-y-4">
              {siteContent.whatYoullDo.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-blue-600 dark:text-blue-400 text-xl font-bold mt-1">✓</span>
                  <p className="text-neutral-700 dark:text-neutral-300 text-lg">{item}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* 9. What This Skill Unlocks */}
      <Section id="what-unlocks" background="default">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-8 text-center">
            What This Skill Unlocks
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {siteContent.whatUnlocks.map((item, index) => (
              <Card key={index} hover padding="md">
                <div className="flex items-start gap-3">
                  <Badge variant="primary" size="sm">{index + 1}</Badge>
                  <p className="text-neutral-700 dark:text-neutral-300 flex-1">{item}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* 10. Program Format & Structure */}
      <Section id="program-format" background="muted">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-12 text-center">
            Program Format & Structure
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card padding="lg" hover>
              <Badge variant="primary" className="mb-4">Day 1</Badge>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
                {siteContent.day1.title}
              </h3>
              <ul className="space-y-3">
                {siteContent.day1.topics.map((topic, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-blue-600 dark:text-blue-400 text-sm font-bold mt-1">•</span>
                    <p className="text-neutral-700 dark:text-neutral-300">{topic}</p>
                  </li>
                ))}
              </ul>
            </Card>
            <Card padding="lg" hover>
              <Badge variant="primary" className="mb-4">Day 2</Badge>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
                {siteContent.day2.title}
              </h3>
              <ul className="space-y-3">
                {siteContent.day2.topics.map((topic, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-blue-600 dark:text-blue-400 text-sm font-bold mt-1">•</span>
                    <p className="text-neutral-700 dark:text-neutral-300">{topic}</p>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Section>

      {/* 11. Pricing & Refund Policy */}
      <Section id="pricing" background="default">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-12 text-center">
            Fee & Refund Policy
          </h2>
          <Card padding="lg" className="text-center">
            <div className="mb-6">
              <p className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {siteContent.price}
              </p>
              <p className="text-lg text-neutral-600 dark:text-neutral-400">
                {siteContent.duration} • {siteContent.time}
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-500 mt-2">
                {siteContent.dates.formatted}
              </p>
            </div>
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
                What's Included:
              </h3>
              <ul className="space-y-2 text-left max-w-md mx-auto">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-neutral-700 dark:text-neutral-300">Live interactive sessions</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-neutral-700 dark:text-neutral-300">Hands-on projects</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-neutral-700 dark:text-neutral-300">Access to participant group</span>
                </li>
              </ul>
            </div>
            <div className="border-t border-neutral-200 dark:border-neutral-800 pt-6 mb-6">
              <p className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                Refund Policy
              </p>
              <p className="text-neutral-700 dark:text-neutral-300 text-lg">
                {siteContent.refundNote}
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-500 mt-2">
                No questions asked. If it's not relevant after Day 1, we'll refund you completely.
              </p>
            </div>
            <div className="mt-8">
              <CTAButton variant="primary" size="lg" location="pricing">
                Reserve your seat
              </CTAButton>
            </div>
          </Card>
        </div>
      </Section>

      {/* 12. What Happens After You Register */}
      <Section id="after-register" background="muted">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-8 text-center">
            What Happens After You Register
          </h2>
          <Card padding="lg">
            <ol className="space-y-4">
              {siteContent.afterRegister.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {index + 1}
                  </span>
                  <p className="text-neutral-700 dark:text-neutral-300 text-lg pt-1">{item}</p>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </Section>

      {/* 13. FAQ Accordion */}
      <Section id="faq" background="default">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <FAQ items={siteContent.faqs} />
        </div>
      </Section>

      {/* 14. Final CTA */}
      <Section id="final-cta" background="muted">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Ready to Learn?
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8">
            Join us on {siteContent.dates.formatted} for a practical 2-day workshop.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <CTAButton variant="primary" size="lg" location="final-cta">
              Reserve your seat
            </CTAButton>
            <ContactButton 
              email={siteContent.supportEmail}
              whatsappNumber={siteContent.whatsappNumber}
            />
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-base font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              ✓ {siteContent.refundNote}
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              If after Day 1 you don't find it relevant, we'll refund you completely. No questions asked.
            </p>
          </div>
    </div>
      </Section>

      {/* Spacer for mobile sticky CTA - matches sticky bar height */}
      <div className="h-20 md:hidden" />
    </>
  );
}
