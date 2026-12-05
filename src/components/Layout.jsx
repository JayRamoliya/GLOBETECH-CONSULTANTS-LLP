import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { InquiryModal } from './InquiryModal';
import { PreviewModal } from './PreviewModal';
import { NAV_ROUTES } from '../routes/routesConfig';

export function Layout() {
  const location = useLocation();
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState('General Consulting Inquiry');
  const [previewPayload, setPreviewPayload] = useState(null);

  useEffect(() => {
    const matchedRoute = NAV_ROUTES.find((route) => route.path === location.pathname);
    document.title =
      matchedRoute?.pageTitle || 'GLOBETECH CONSULTANTS LLP | Building a Better Future';

    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  const openInquiry = (subject = 'General Consulting Inquiry') => {
    setInquirySubject(subject);
    setInquiryOpen(true);
  };

  const openPreview = (payload) => {
    setPreviewPayload(payload);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#07172F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0869C8] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header onOpenInquiry={openInquiry} />

      <main id="main-content" className="flex-1">
        <Outlet context={{ openInquiry, openPreview }} />
      </main>

      <Footer
        onSelectService={(service) => openPreview({ type: 'service', data: service })}
        onOpenFuturePage={(pageName) => openPreview({ type: 'futurePage', pageName })}
        onOpenInquiry={openInquiry}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        defaultSubject={inquirySubject}
        onClose={() => setInquiryOpen(false)}
      />

      <PreviewModal
        payload={previewPayload}
        onClose={() => setPreviewPayload(null)}
        onOpenInquiry={openInquiry}
      />
    </div>
  );
}
