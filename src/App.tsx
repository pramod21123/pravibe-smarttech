import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate, useParams } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomeView from './components/HomeView';
import ServicesView from './components/ServicesView';
import ServiceDetailView from './components/ServiceDetailView';
import BlogDetailView from './components/BlogDetailView';
import BlogView from './components/BlogView';
import AboutView from './components/AboutView';
import FounderView from './components/FounderView';
import ContactView from './components/ContactView';
import NotFoundView from './components/NotFoundView';
import { ActivePage } from './types';
import { getActivePageFromPath, getPagePath } from './utils/routes';
import { SITE, getPageMeta, buildJsonLd, normalizePath } from './site';
import LegalView from './components/LegalView';
import BengaluruAgencyView from './components/BengaluruAgencyView';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ServiceRouteWrapper({ handlePageChange }: { handlePageChange: (page: ActivePage) => void }) {
  const { serviceId } = useParams<{ serviceId: string }>();
  const serviceSlug = `service-${serviceId}` as ActivePage;
  return <ServiceDetailView serviceSlug={serviceSlug} setActivePage={handlePageChange} />;
}

function BlogRouteWrapper({ handlePageChange }: { handlePageChange: (page: ActivePage) => void }) {
  const { blogId } = useParams<{ blogId: string }>();
  const articleSlug = `blog-${blogId}`;
  return <BlogDetailView articleSlug={articleSlug} setActivePage={handlePageChange} />;
}

export function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const activePage = getActivePageFromPath(location.pathname);

  // Clear hash on mount if present, to migrate legacy links
  useEffect(() => {
    if (window.location.hash) {
      const oldHash = window.location.hash.replace('#/', '');
      if (oldHash) {
        const targetPath = getPagePath(oldHash as ActivePage);
        navigate(targetPath, { replace: true });
      }
    }
  }, [navigate]);

  const handlePageChange = (page: ActivePage) => {
    const targetPath = getPagePath(page);
    navigate(targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SEO: keep title, description and JSON-LD in sync on client-side navigation.
  // The server renders the same values into the first HTML response (see server.ts).
  useEffect(() => {
    const { title, description } = getPageMeta(location.pathname);
    document.title = title;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    const path = normalizePath(location.pathname);
    const canonicalUrl = `${SITE.url}${path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    for (const [attribute, key, content] of [
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', canonicalUrl],
      ['name', 'twitter:title', title],
    ]) {
      let meta = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    }

    let script = document.getElementById('jsonld-schema');
    if (!script) {
      script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('id', 'jsonld-schema');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(buildJsonLd(location.pathname));
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E1A] text-white antialiased">
      <ScrollToTop />
      {/* Universal header layout */}
      <Header activePage={activePage} setActivePage={handlePageChange} />

      {/* Main interactive SPA stage */}
      <main className="flex-grow w-full relative overflow-x-clip">
        <div className="w-full">
          <Routes>
            <Route path="/" element={<HomeView setActivePage={handlePageChange} />} />
            <Route path="/services" element={<ServicesView setActivePage={handlePageChange} />} />
            <Route path="/services/ai-video" element={<ServiceDetailView serviceSlug="service-ai-video" setActivePage={handlePageChange} />} />
            <Route path="/services/meta-ads" element={<ServiceDetailView serviceSlug="service-meta-ads" setActivePage={handlePageChange} />} />
            <Route path="/services/whatsapp-crm" element={<ServiceDetailView serviceSlug="service-whatsapp-crm" setActivePage={handlePageChange} />} />
            <Route path="/services/ai-agents" element={<ServiceDetailView serviceSlug="service-ai-agents" setActivePage={handlePageChange} />} />
            <Route path="/services/brand-design" element={<ServiceDetailView serviceSlug="service-brand-design" setActivePage={handlePageChange} />} />
            <Route path="/services/social-media" element={<ServiceDetailView serviceSlug="service-social-media" setActivePage={handlePageChange} />} />
            <Route path="/services/website-development" element={<ServiceDetailView serviceSlug="service-website-development" setActivePage={handlePageChange} />} />
            <Route path="/services/:serviceId" element={<ServiceRouteWrapper handlePageChange={handlePageChange} />} />

            <Route path="/blog" element={<BlogView setActivePage={handlePageChange} />} />
            <Route path="/blog/prompt-to-film" element={<BlogDetailView articleSlug="blog-prompt-to-film" setActivePage={handlePageChange} />} />
            <Route path="/blog/ai-walkthroughs-prelaunch" element={<BlogDetailView articleSlug="blog-ai-walkthroughs-prelaunch" setActivePage={handlePageChange} />} />
            <Route path="/blog/crop-nutrition-video" element={<BlogDetailView articleSlug="blog-crop-nutrition-video" setActivePage={handlePageChange} />} />
            <Route path="/blog/meta-click-to-whatsapp" element={<BlogDetailView articleSlug="blog-meta-click-to-whatsapp" setActivePage={handlePageChange} />} />
            <Route path="/blog/shelf-appeal-feed" element={<BlogDetailView articleSlug="blog-shelf-appeal-feed" setActivePage={handlePageChange} />} />
            <Route path="/blog/cost-traditional-vs-ai" element={<BlogDetailView articleSlug="blog-cost-traditional-vs-ai" setActivePage={handlePageChange} />} />
            <Route path="/blog/drone-vs-ai-flythroughs" element={<BlogDetailView articleSlug="blog-drone-vs-ai-flythroughs" setActivePage={handlePageChange} />} />
            <Route path="/blog/real-estate-launch-film-length" element={<BlogDetailView articleSlug="blog-real-estate-launch-film-length" setActivePage={handlePageChange} />} />
            <Route path="/blog/:blogId" element={<BlogRouteWrapper handlePageChange={handlePageChange} />} />

            <Route path="/about" element={<AboutView setActivePage={handlePageChange} />} />
            <Route path="/pramod-shetty" element={<FounderView />} />
            <Route path="/contact" element={<ContactView setActivePage={handlePageChange} />} />
            <Route path="/terms" element={<LegalView kind="terms" />} />
            <Route path="/privacy" element={<LegalView kind="privacy" />} />
            <Route path="/ai-production-agency-bengaluru" element={<BengaluruAgencyView />} />

            <Route path="*" element={<NotFoundView setActivePage={handlePageChange} />} />
          </Routes>
        </div>
      </main>

      {/* Universal footer layout */}
      <Footer setActivePage={handlePageChange} />

      {/* Persistent floating WhatsApp connection */}
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
