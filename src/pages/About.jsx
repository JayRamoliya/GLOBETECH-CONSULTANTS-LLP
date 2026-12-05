import { useOutletContext } from 'react-router-dom';
import { AboutConnectSection } from '../components/about/AboutConnectSection';
import { AboutHero } from '../components/about/AboutHero';
import { AchievementsSection } from '../components/about/AchievementsSection';
import { CompetenciesSection } from '../components/about/CompetenciesSection';
import { EducationSection } from '../components/about/EducationSection';
import { ExperienceTimeline } from '../components/about/ExperienceTimeline';
import { LanguagesInterestsSection } from '../components/about/LanguagesInterestsSection';
import { ProfileSection } from '../components/about/ProfileSection';

export default function About() {
  const { openInquiry } = useOutletContext();

  return (
    <>
      <AboutHero />
      <ProfileSection />
      <ExperienceTimeline />
      <CompetenciesSection />
      <AchievementsSection />
      <EducationSection />
      <LanguagesInterestsSection />
      <AboutConnectSection onOpenInquiry={openInquiry} />
    </>
  );
}
