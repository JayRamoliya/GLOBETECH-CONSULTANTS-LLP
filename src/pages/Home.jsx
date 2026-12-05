import { useNavigate, useOutletContext } from 'react-router-dom';
import { AboutSection } from '../components/AboutSection';
import { ContactCtaSection } from '../components/ContactCtaSection';
import { FaqSection } from '../components/FaqSection';
import { HeroSection } from '../components/HeroSection';
import { InsightsSection } from '../components/InsightsSection';
import { PartnersSection } from '../components/PartnersSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ServicesSection } from '../components/ServicesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { ROUTES } from '../routes/routesConfig';

export default function Home() {
  const { openInquiry, openPreview } = useOutletContext();
  const navigate = useNavigate();

  return (
    <>
      <HeroSection onOpenInquiry={openInquiry} />

      <AboutSection />

      <ServicesSection
        onSelectService={(service) => openPreview({ type: 'service', data: service })}
      />

      <ProjectsSection
        onSelectProject={(project) => openPreview({ type: 'project', data: project })}
        onViewAllProjects={() => navigate(ROUTES.PORTFOLIO)}
      />

      <WhyChooseUsSection />

      <TestimonialsSection />

      <PartnersSection />

      <InsightsSection
        onSelectInsight={(insight) => openPreview({ type: 'insight', data: insight })}
        onViewAllArticles={() => navigate(ROUTES.BLOG)}
      />

      <FaqSection onOpenInquiry={openInquiry} />

      <ContactCtaSection onOpenInquiry={openInquiry} />
    </>
  );
}
