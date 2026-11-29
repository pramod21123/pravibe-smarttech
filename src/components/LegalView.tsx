import React from 'react';
import { SITE } from '../site';

interface LegalViewProps {
  kind: 'terms' | 'privacy';
}

const UPDATED = '29 November 2026';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display font-bold text-xl text-white">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function Terms() {
  return (
    <>
      <Section title="Who we are">
        <p>
          This website is run by {SITE.name}, Jayanagar 4th Block, Bengaluru, Karnataka 560041, India. By using this
          site you agree to these terms.
        </p>
      </Section>
      <Section title="Using this website">
        <p>
          The content on this site is for general information about our services. You may read, link to and quote it
          with credit. Do not copy our videos, images or designs for commercial use without written permission.
        </p>
      </Section>
      <Section title="Projects and quotes">
        <p>
          Prices, timelines and results mentioned on the site are examples, not offers. Every project is governed by
          its own written proposal or agreement, which sets out scope, fees, payment terms and ownership of the
          finished work.
        </p>
      </Section>
      <Section title="Results">
        <p>
          Case-study figures describe past projects. Advertising results depend on budget, market and offer, so we do
          not guarantee any particular number of leads or sales.
        </p>
      </Section>
      <Section title="Liability">
        <p>
          The site is provided as it is. To the extent the law allows, {SITE.name} is not liable for losses caused by
          using the site or relying on its content.
        </p>
      </Section>
      <Section title="Governing law">
        <p>These terms are governed by the laws of India, with courts in Bengaluru having jurisdiction.</p>
      </Section>
    </>
  );
}

function Privacy() {
  return (
    <>
      <Section title="What we collect">
        <p>
          When you fill in the contact form or message us on WhatsApp, we receive the details you give us, such as
          your name, phone number, email, company and project brief.
        </p>
        <p>
          We also record anonymous usage data (pages viewed, device type, how you arrived) to understand how the site
          is used.
        </p>
      </Section>
      <Section title="How we use it">
        <p>
          We use your details only to reply to you, prepare a proposal or demo, and deliver work you hire us for. We
          do not sell your personal data.
        </p>
      </Section>
      <Section title="Who we share it with">
        <p>
          Your details may pass through the tools we use to run the business, such as WhatsApp, email and our hosting
          provider. They are not shared with anyone else unless the law requires it.
        </p>
      </Section>
      <Section title="Your choices">
        <p>
          You can ask us to show, correct or delete the personal data we hold about you at any time by emailing{' '}
          <a className="text-brand-red underline" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>{' '}
          or calling{' '}
          <a className="text-brand-red underline" href={`tel:${SITE.telephone.replace(/-/g, '')}`}>
            {SITE.telephone}
          </a>
          .
        </p>
      </Section>
    </>
  );
}

export default function LegalView({ kind }: LegalViewProps) {
  const title = kind === 'terms' ? 'Terms of Service' : 'Privacy Policy';
  return (
    <div className="w-full">
      <section className="pt-12 sm:pt-20 pb-16 sm:pb-24 px-4">
        <article className="max-w-3xl mx-auto space-y-8 text-text-grey text-sm sm:text-base leading-relaxed">
          <header className="space-y-3">
            <h1 className="font-display font-black text-white text-4xl sm:text-5xl tracking-tight">{title}</h1>
            <p className="text-text-muted text-xs">Last updated {UPDATED}</p>
          </header>
          {kind === 'terms' ? <Terms /> : <Privacy />}
        </article>
      </section>
    </div>
  );
}
