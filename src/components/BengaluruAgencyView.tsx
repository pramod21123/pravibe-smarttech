import React from 'react';
import { SITE } from '../site';
import { BENGALURU_FAQ } from '../bengaluru';

const WORK = [
  {
    title: 'AI ad films and product reels',
    text: 'Launch films, product ads and short reels for FMCG, agribusiness and local brands, written, generated, edited and sound-designed in our Jayanagar studio.',
  },
  {
    title: 'Medical and health explainers',
    text: '3D explainers and patient-education reels for doctors and clinics, in English and Kannada, from knee and bone health to heart and eye care.',
  },
  {
    title: 'Real estate walkthroughs',
    text: 'Floor-plan-to-3D walkthroughs and off-plan launch films that show a project before it is built, for builders in Bengaluru and Dubai.',
  },
  {
    title: 'Kannada and regional content',
    text: 'Reels and films made for Karnataka audiences, with Kannada text, voice-over and culturally right visuals, including devotional and daiva films.',
  },
];

const STEPS = [
  { title: 'Brief and script', text: 'We agree the goal, audience and length, then write the script and shot list.' },
  { title: 'Storyboard first', text: 'You see a storyboard or a short test cut before the full production, so changes are cheap.' },
  { title: 'AI production', text: 'Shots are generated with current AI video tools, then picked and fixed shot by shot by a human editor.' },
  { title: 'Edit, sound and delivery', text: 'Tight edit, music, voice-over and captions, delivered in 9:16, 1:1 and 16:9 for Instagram, YouTube and ads.' },
];

export default function BengaluruAgencyView() {
  return (
    <article className="w-full">
      <section className="relative eclipse-bg px-4 py-12 sm:py-20 border-b border-white/5">
        <div className="max-w-5xl mx-auto space-y-8 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-text-muted flex flex-wrap gap-2">
            <a href="/" className="hover:text-white">Home</a><span>/</span>
            <a href="/services/ai-video" className="hover:text-white">AI Video</a><span>/</span>
            <span className="text-white">AI production agency in Bengaluru</span>
          </nav>
          <p className="text-xs font-mono font-bold text-brand-red uppercase tracking-wider">Jayanagar, Bengaluru</p>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
            AI production agency in Bengaluru
          </h1>
          <p className="text-lg sm:text-xl text-text-grey leading-relaxed max-w-3xl">
            Pravibe Smarttech is an AI video production studio in Jayanagar, Bengaluru. We make AI ad films, 3D explainers, real estate walkthroughs and Kannada reels for brands, doctors and builders, from script to final edit.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/contact" className="px-6 py-3 rounded-full bg-brand-red text-black font-bold text-sm hover:bg-brand-red-hover">Get a project quote</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full border border-white/20 text-white font-bold text-sm hover:border-white/40">WhatsApp the studio</a>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16 bg-[#0A0A0D]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-card-bg border border-border-grey p-6 space-y-2">
            <p className="font-display font-black text-4xl text-brand-red">3 crore+</p>
            <p className="text-sm text-text-grey">views on one AI health reel we made, "Best vs Worst for Bone Health", on our Instagram.</p>
          </div>
          <div className="rounded-2xl bg-card-bg border border-border-grey p-6 space-y-2">
            <p className="font-display font-black text-4xl text-brand-red">English + ಕನ್ನಡ</p>
            <p className="text-sm text-text-grey">Scripts, voice-over and on-screen text in English, Kannada and Hindi.</p>
          </div>
          <div className="rounded-2xl bg-card-bg border border-border-grey p-6 space-y-2">
            <p className="font-display font-black text-4xl text-brand-red">Script → edit</p>
            <p className="text-sm text-text-grey">One studio handles writing, AI generation, editing, sound and ad delivery.</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16 border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-8">
          <h2 className="font-display font-bold text-3xl text-white">What we produce</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WORK.map((w) => (
              <div key={w.title} className="rounded-2xl border border-border-grey p-6 space-y-3">
                <h3 className="text-lg font-display font-bold text-white">{w.title}</h3>
                <p className="text-sm text-text-grey leading-relaxed">{w.text}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-text-grey">
            See recent work on <a href={SITE.sameAs[0]} target="_blank" rel="noopener noreferrer" className="text-brand-red font-bold hover:underline">Instagram @pravibe_smarttech</a>, or read about our <a href="/services/ai-video" className="text-brand-red font-bold hover:underline">AI video production service</a>.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16 bg-[#0A0A0D] border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-8">
          <h2 className="font-display font-bold text-3xl text-white">How a project runs</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <li key={s.title} className="space-y-2">
                <p className="font-mono text-xs text-brand-red font-bold">STEP {i + 1}</p>
                <h3 className="text-base font-display font-bold text-white">{s.title}</h3>
                <p className="text-sm text-text-grey leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16 border-t border-white/5">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="font-display font-bold text-3xl text-white">Questions Bengaluru clients ask</h2>
          <div className="space-y-5">
            {BENGALURU_FAQ.map((f) => (
              <div key={f.q} className="rounded-xl border border-border-grey p-5 space-y-2">
                <h3 className="text-base font-bold text-white">{f.q}</h3>
                <p className="text-sm text-text-grey leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16 bg-[#0A0A0D] border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <h2 className="font-display font-bold text-3xl text-white">Visit or call the studio</h2>
          <p className="text-sm text-text-grey">
            {SITE.address.streetAddress}, {SITE.address.addressLocality} {SITE.address.postalCode} · <a href={`tel:${SITE.telephone}`} className="text-white hover:text-brand-red">{SITE.telephone}</a> · <a href={`mailto:${SITE.email}`} className="text-white hover:text-brand-red">{SITE.email}</a>
          </p>
          <a href="/contact" className="inline-block px-6 py-3 rounded-full bg-brand-red text-black font-bold text-sm hover:bg-brand-red-hover">Start your AI video project</a>
        </div>
      </section>
    </article>
  );
}
