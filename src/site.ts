// Shared site facts, page metadata, JSON-LD and llms.txt.
// Used by the React app (browser + server render) and by server.ts.
import { ActivePage } from './types';
import { SERVICES, BLOG_ARTICLES } from './data';
import { getActivePageFromPath, getPagePath } from './utils/routes';
import { BENGALURU_FAQ, BENGALURU_PATH } from './bengaluru';

export const SITE = {
  name: 'Pravibe Smarttech',
  url: 'https://pravibesmarttech.com',
  logo: 'https://pravibesmarttech.com/logo.png',
  image: 'https://pravibesmarttech.com/og-image.jpg',
  telephone: '+91-8970382380',
  email: 'pramodsshetty021@gmail.com',
  whatsapp: 'https://wa.me/918970382380',
  founder: 'Pramod Shetty',
  summary:
    'Pravibe Smarttech is an AI video production and Meta ads agency founded by Pramod Shetty in Jayanagar, Bengaluru. It makes AI films, runs Meta lead ads and builds WhatsApp CRM automations, AI agents and websites for real estate, FMCG and agribusiness brands.',
  address: {
    streetAddress: 'Jayanagar 4th Block',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560041',
    addressCountry: 'IN',
  },
  // Public profiles of the business. Add more (Google Business Profile, LinkedIn, YouTube) here.
  sameAs: ['https://www.instagram.com/pravibe_smarttech/'],
};

export const FOUNDER = {
  name: SITE.founder,
  url: `${SITE.url}/pramod-shetty`,
  id: `${SITE.url}/pramod-shetty#person`,
  role: 'Founder, Pravibe Smarttech',
  description: 'Pramod Shetty is from Kundapura, Karnataka. He is the founder of Pravibe Smarttech, an AI video production studio in Jayanagar, Bengaluru.',
  image: 'https://lh3.googleusercontent.com/d/1oWQtnHolU8lV5whWO6r-EyUZm9y8pbU3',
};

export interface PageMeta {
  title: string;
  description: string;
}

const DEFAULT_META: PageMeta = {
  title: 'AI Video Production Company in Bengaluru | Pravibe Smarttech',
  description:
    'AI video production company in Jayanagar, Bengaluru. AI ad films, Meta lead ads and WhatsApp automation for real estate, FMCG and agri brands. Get a quote.',
};

const META: Partial<Record<ActivePage, PageMeta>> = {
  home: DEFAULT_META,
  services: {
    title: 'AI Video, Meta Ads & Web Design Services | Pravibe Smarttech',
    description:
      'AI video, Meta ads, WhatsApp CRM, AI agents, brand design, social media and websites from one studio in Jayanagar, Bengaluru.',
  },
  'service-ai-video': {
    title: 'AI Video Production in Bengaluru | Pravibe Smarttech',
    description:
      'AI video production for Bengaluru brands: product ads, real estate walkthroughs and launch films with scripting, editing and sound. Request a project quote.',
  },
  'service-meta-ads': {
    title: 'Meta Ads Agency in Bengaluru | Pravibe Smarttech',
    description: 'Facebook and Instagram lead ads for real estate, FMCG and agri brands, planned and run from our Jayanagar, Bengaluru studio. Request a quote.',
  },
  'service-whatsapp-crm': {
    title: 'WhatsApp CRM Setup in Bengaluru | Pravibe Smarttech',
    description: 'WhatsApp CRM and automatic replies that answer and sort new leads from your ads. Set up by Pravibe Smarttech, Jayanagar, Bengaluru.',
  },
  'service-ai-agents': {
    title: 'AI Intelligent Agents & Automation | Pravibe Smarttech',
    description: 'Custom AI agents trained on your business knowledge to resolve front-line inquiries and book appointments 24/7.',
  },
  'service-brand-design': {
    title: 'Graphic & Brand Design in Bengaluru | Pravibe Smarttech',
    description: 'Logos, posts, packaging concepts and promo design for Bengaluru brands, made for mobile screens. Request a quote from Pravibe Smarttech.',
  },
  'service-social-media': {
    title: 'Social Media Management in Bengaluru | Pravibe Smarttech',
    description: 'Social media management for Bengaluru brands: planning, posts, reels and scheduling, with AI video made in-house. Request a quote.',
  },
  'service-website-development': {
    title: 'Website Design in Bengaluru | Pravibe Smarttech',
    description: 'Landing pages and full websites for Bengaluru businesses, built for mobile and lead capture by Pravibe Smarttech in Jayanagar. Get a quote.',
  },
  'blog-prompt-to-film': {
    title: 'Prompt-to-Film Pipeline | Pravibe Insights',
    description: 'How one line of text becomes a cinematic launch campaign. Read our deep research on prompt structures and video continuity.',
  },
  'blog-crop-nutrition-video': {
    title: 'Selling Crop Nutrition on Video | Pravibe Insights',
    description: 'A guide on how 3D molecular micro-simulations and localized voiceovers convert risk-averse modern farmers.',
  },
  'blog-meta-click-to-whatsapp': {
    title: 'Direct Click-to-WhatsApp Conversions | Pravibe Insights',
    description: 'How bypassing landing pages and using automated qualifying flows drives massive sales under 60 seconds.',
  },
  blog: {
    title: 'Pravibe Insights & Deep Research',
    description:
      'Read our findings on prompt-to-film pipelines, real estate launch film retention, agricultural video conversions, and instant lead reply automations.',
  },
  about: {
    title: 'About Pravibe Smarttech | Founder Pramod Shetty',
    description: 'Meet Pravibe Smarttech, the AI video and performance marketing studio in Jayanagar, Bengaluru, founded by Pramod Shetty.',
  },
  founder: {
    title: 'Pramod Shetty, Kundapura | Founder of Pravibe Smarttech',
    description: FOUNDER.description,
  },
  contact: {
    title: 'Request a Video Production Quote | Pravibe Smarttech Bengaluru',
    description: 'Tell our Jayanagar, Bengaluru studio about your video brief, budget and launch date. Request a quote or ask about a free AI storyboard draft.',
  },
  'ai-agency-bengaluru': {
    title: 'AI Production Agency in Bengaluru | Pravibe Smarttech',
    description:
      'AI production agency in Jayanagar, Bengaluru making AI ad films, 3D explainers, real estate walkthroughs and Kannada reels. One reel hit 3 crore+ views. Get a quote.',
  },
  terms: {
    title: 'Terms of Service | Pravibe Smarttech',
    description: 'The terms that apply when you use pravibesmarttech.com or hire Pravibe Smarttech for a project.',
  },
  privacy: {
    title: 'Privacy Policy | Pravibe Smarttech',
    description: 'What personal data Pravibe Smarttech collects through this website, why, and how to ask for it to be deleted.',
  },
};

export const NOT_FOUND_META: PageMeta = {
  title: 'Page Not Found | Pravibe Smarttech',
  description: 'This page does not exist. Browse our services, blog, or contact Pravibe Smarttech.',
};

/** Every path the site really serves (without trailing slash). */
export function knownPaths(): string[] {
  return [
    '/',
    '/services',
    ...SERVICES.map((s) => `/services/${s.id}`),
    '/blog',
    ...BLOG_ARTICLES.map((a) => `/blog/${a.id}`),
    '/about',
    '/pramod-shetty',
    '/contact',
    BENGALURU_PATH,
    '/terms',
    '/privacy',
  ];
}

export function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

export function isKnownPath(pathname: string): boolean {
  return knownPaths().includes(normalizePath(pathname));
}

export function getPageMeta(pathname: string): PageMeta {
  if (!isKnownPath(pathname)) return NOT_FOUND_META;
  const page = getActivePageFromPath(pathname);
  if (META[page]) return META[page]!;
  if (page.startsWith('blog-')) {
    const article = BLOG_ARTICLES.find((a) => `blog-${a.id}` === page);
    if (article) return { title: `${article.title} | Pravibe Insights`, description: article.excerpt };
  }
  return DEFAULT_META;
}

function toIsoDate(d: string): string {
  const parsed = new Date(d + ' UTC');
  return isNaN(parsed.getTime()) ? d : parsed.toISOString().slice(0, 10);
}

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function organizationNode() {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: { '@type': 'ImageObject', url: SITE.logo },
    image: SITE.image,
    description: SITE.summary,
    telephone: SITE.telephone,
    email: SITE.email,
    address: { '@type': 'PostalAddress', ...SITE.address },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: SITE.telephone,
        email: SITE.email,
        url: `${SITE.url}/contact`,
        areaServed: 'IN',
        availableLanguage: ['English', 'Kannada', 'Hindi'],
      },
    ],
    founder: { '@id': FOUNDER.id },
    areaServed: ['Bengaluru', 'Karnataka', 'India'],
    knowsAbout: ['AI Video Production', 'AI Ad Films', 'Generative AI Video', 'AI Video', 'Meta Lead Ads', 'WhatsApp Automation', 'AI Chat Agents', 'Brand Design', 'Website Development'],
    sameAs: SITE.sameAs,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@id': `${SITE.url}/services/${s.id}#service` },
      })),
    },
  };
}

export function founderNode() {
  return {
    '@type': 'Person',
    '@id': FOUNDER.id,
    name: FOUNDER.name,
    url: FOUNDER.url,
    image: FOUNDER.image,
    description: FOUNDER.description,
    jobTitle: 'Founder',
    homeLocation: { '@type': 'Place', name: 'Kundapura, Karnataka, India' },
    worksFor: { '@id': ORG_ID },
    mainEntityOfPage: { '@id': `${FOUNDER.url}#webpage` },
    knowsAbout: ['AI video production', 'Performance marketing', 'Meta ads', 'WhatsApp automation'],
  };
}

function serviceNode(s: (typeof SERVICES)[number]) {
  return {
    '@type': 'Service',
    '@id': `${SITE.url}/services/${s.id}#service`,
    name: s.title,
    description: s.shortDesc,
    url: `${SITE.url}/services/${s.id}`,
    provider: { '@id': ORG_ID },
    areaServed: 'IN',
  };
}

function crumb(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path === '/' ? '/' : it.path}`,
    })),
  };
}

/** JSON-LD @graph for a given path. */
export function buildJsonLd(pathname: string) {
  const path = normalizePath(pathname);
  const meta = getPageMeta(path);
  const url = `${SITE.url}${path === '/' ? '/' : path}`;
  const page = getActivePageFromPath(path);

  const graph: any[] = [
    organizationNode(),
    founderNode(),
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE.url}/`,
      name: SITE.name,
      description: DEFAULT_META.description,
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-IN',
    },
  ];

  let pageType = 'WebPage';
  if (page === 'about') pageType = 'AboutPage';
  if (page === 'founder') pageType = 'ProfilePage';
  if (page === 'contact') pageType = 'ContactPage';
  if (page === 'blog' || page === 'services') pageType = 'CollectionPage';

  graph.push({
    '@type': pageType,
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': page === 'founder' ? FOUNDER.id : ORG_ID },
    ...(page === 'founder' ? { mainEntity: { '@id': FOUNDER.id } } : {}),
    inLanguage: 'en-IN',
  });

  if (path === '/' || page === 'services') {
    SERVICES.forEach((s) => graph.push(serviceNode(s)));
  }

  if (page.startsWith('service-')) {
    const s = SERVICES.find((x) => x.slug === page);
    if (s) {
      graph.push(serviceNode(s));
      graph.push(crumb([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.title, path: `/services/${s.id}` }]));
    }
  }

  if (page === 'ai-agency-bengaluru') {
    graph.push({
      '@type': 'Service',
      '@id': `${SITE.url}${BENGALURU_PATH}#service`,
      name: 'AI production agency in Bengaluru',
      serviceType: 'AI video production',
      description: getPageMeta(BENGALURU_PATH).description,
      url: `${SITE.url}${BENGALURU_PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: [
        { '@type': 'City', name: 'Bengaluru' },
        { '@type': 'State', name: 'Karnataka' },
        { '@type': 'Country', name: 'India' },
      ],
      availableLanguage: ['English', 'Kannada', 'Hindi'],
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE.url}${BENGALURU_PATH}#faq`,
      mainEntity: BENGALURU_FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
    graph.push(crumb([{ name: 'Home', path: '/' }, { name: 'AI Video', path: '/services/ai-video' }, { name: 'AI production agency in Bengaluru', path: BENGALURU_PATH }]));
  }

  if (page === 'blog') {
    graph.push({
      '@type': 'Blog',
      '@id': `${SITE.url}/blog#blog`,
      name: 'Pravibe Insights & Deep Research',
      url: `${SITE.url}/blog`,
      publisher: { '@id': ORG_ID },
      blogPost: BLOG_ARTICLES.map((a) => ({ '@id': `${SITE.url}/blog/${a.id}#article` })),
    });
  }

  if (page.startsWith('blog-')) {
    const a = BLOG_ARTICLES.find((x) => `blog-${x.id}` === page);
    if (a) {
      graph.push({
        '@type': 'BlogPosting',
        '@id': `${SITE.url}/blog/${a.id}#article`,
        headline: a.title,
        description: a.excerpt,
        image: a.photoUrl,
        datePublished: toIsoDate(a.date),
        author: a.author === FOUNDER.name ? { '@id': FOUNDER.id } : { '@type': 'Person', name: a.author },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: `${SITE.url}/blog/${a.id}`,
        articleSection: a.category,
      });
      graph.push(crumb([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: a.title, path: `/blog/${a.id}` }]));
    }
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** llms.txt (https://llmstxt.org) */
export function buildLlmsTxt(): string {
  const u = (p: string) => `${SITE.url}${p}`;
  return [
    `# ${SITE.name}`,
    '',
    `> ${SITE.summary}`,
    '',
    '## Founder',
    '',
    FOUNDER.description,
    `Founder profile: ${FOUNDER.url}`,
    '',
    `Contact: ${SITE.telephone} · ${SITE.email} · WhatsApp ${SITE.whatsapp}. Office: Jayanagar 4th Block, Bengaluru 560041, India.`,
    'Every page is also available as Markdown: send `Accept: text/markdown`, or add `.md` to the path (for example /services.md, and /index.md for the homepage).',
    '',
    '## Main pages',
    '',
    `- [Home](${u('/index.md')}): What we do, results and clients`,
    `- [Services](${u('/services.md')}): All services in one place`,
    `- [About](${u('/about.md')}): Who runs Pravibe Smarttech and how we work`,
    `- [Pramod Shetty — Founder of Pravibe Smarttech](${u('/pramod-shetty.md')}): Founder profile and articles`,
    `- [Contact](${u('/contact.md')}): Phone, email, WhatsApp and the project quote form`,
    `- [AI production agency in Bengaluru](${u(`${BENGALURU_PATH}.md`)}): What our Jayanagar studio produces, how projects run, and FAQs`,
    '',
    '## Services',
    '',
    ...SERVICES.map((s) => `- [${s.title}](${u(`/services/${s.id}.md`)}): ${s.shortDesc}`),
    '',
    '## Blog',
    '',
    ...BLOG_ARTICLES.map((a) => `- [${a.title}](${u(`/blog/${a.id}.md`)}): ${a.excerpt}`),
    '',
    '## Optional',
    '',
    `- [Terms of Service](${u('/terms.md')})`,
    `- [Privacy Policy](${u('/privacy.md')})`,
    `- [MCP server card](${u('/.well-known/mcp/server-card.json')}): Read-only MCP server at ${u('/mcp')} with tools for services, blog posts and contact details`,
    `- [Sitemap](${u('/sitemap.xml')})`,
    '',
  ].join('\n');
}

export { getPagePath };
