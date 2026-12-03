import React from 'react';
import { FOUNDER } from '../site';
import { BLOG_ARTICLES, getOptimizedImageUrl } from '../data';

export default function FounderView() {
  const articles = BLOG_ARTICLES.filter((article) => article.author === FOUNDER.name);

  return (
    <article className="w-full">
      <section className="relative eclipse-bg px-4 py-12 sm:py-20 border-b border-white/5">
        <div className="max-w-5xl mx-auto space-y-10 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-text-muted flex flex-wrap gap-2">
            <a href="/" className="hover:text-white">Home</a><span>/</span>
            <a href="/about" className="hover:text-white">About</a><span>/</span>
            <span className="text-white">Pramod Shetty</span>
          </nav>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-10 items-center">
            <div className="space-y-5">
              <p className="text-xs font-mono font-bold text-brand-red uppercase tracking-wider">Founder profile</p>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white leading-tight">Pramod Shetty</h1>
              <p className="text-xl sm:text-2xl font-display font-bold text-brand-red">Founder of Pravibe Smarttech</p>
              <p className="text-base text-text-grey leading-relaxed">{FOUNDER.description}</p>
            </div>
            <img src={getOptimizedImageUrl(FOUNDER.image, 500)} alt="Pramod Shetty, founder of Pravibe Smarttech" width="240" height="240" referrerPolicy="no-referrer" className="w-60 h-60 rounded-full object-cover border-4 border-white/10 mx-auto" />
          </div>
        </div>
      </section>
      <section className="px-4 py-12 sm:py-16 bg-[#0A0A0D]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-6">
            <h2 className="font-display font-bold text-2xl text-white">Pramod's work at Pravibe Smarttech</h2>
            <p className="text-sm text-text-grey leading-relaxed">Pramod leads the studio's generative video production and workflow automation. His work combines creative direction, AI video rendering, human editing and sound design with campaign delivery and lead follow-up.</p>
            <p className="text-sm text-text-grey leading-relaxed">Pravibe Smarttech works with real estate, FMCG and agribusiness brands. Its services include AI films, Meta advertising, WhatsApp CRM workflows, brand design and website development.</p>
            <p className="text-sm text-text-grey leading-relaxed">The studio operates from Jayanagar 4th Block, Bengaluru. Clients can contact the studio to discuss a video brief, campaign or automation project with Pramod.</p>
            <div className="flex flex-wrap gap-4">
              <a href="/services/ai-video" className="text-sm text-brand-red font-bold hover:underline">Explore AI video production</a>
              <a href="/contact" className="text-sm text-brand-red font-bold hover:underline">Contact Pravibe Smarttech</a>
            </div>
          </div>
          <aside className="rounded-2xl bg-card-bg border border-border-grey p-6 space-y-5">
            <h2 className="text-lg font-display font-bold text-white">At a glance</h2>
            <dl className="space-y-4 text-sm">
              <div><dt className="text-text-muted">Name</dt><dd className="text-white">Pramod Shetty</dd></div>
              <div><dt className="text-text-muted">Role</dt><dd className="text-white">Founder</dd></div>
              <div><dt className="text-text-muted">Company</dt><dd><a href="/about" className="text-brand-red hover:underline">Pravibe Smarttech</a></dd></div>
              <div><dt className="text-text-muted">Studio location</dt><dd className="text-white">Jayanagar, Bengaluru, India</dd></div>
            </dl>
          </aside>
        </div>
      </section>
      <section className="px-4 py-12 sm:py-16 border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2 className="text-2xl font-display font-bold text-white">Articles by Pramod Shetty</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {articles.map((article) => (
              <li key={article.id} className="rounded-xl border border-border-grey p-5 space-y-2">
                <a href={`/blog/${article.id}`} className="text-sm font-bold text-white hover:text-brand-red">{article.title}</a>
                <p className="text-xs text-text-muted">{article.category} · {article.date}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
