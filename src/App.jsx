import { usePortfolioEngine } from './hooks/usePortfolioEngine';
import Header from './components/Header';
import HeroStage from './components/HeroStage';
import CaseStudyGate from './components/CaseStudyGate';
import ClientMarquee from './components/ClientMarquee';
import ProcessStage from './components/ProcessStage';
import AvatarBands from './components/AvatarBands';
import ProjectsBento from './components/ProjectsBento';
import ArchiveStrips from './components/ArchiveStrips';
import FeaturedPortrait from './components/FeaturedPortrait';
import PricingSection from './components/PricingSection';
import LimeMarquee from './components/LimeMarquee';
import ContactDuo from './components/ContactDuo';
import Footer from './components/Footer';

export default function App() {
  usePortfolioEngine();

  return (
    <div className="ea-root" id="eaRoot">
      <Header />
      <HeroStage />
      <CaseStudyGate />
      <ClientMarquee />
      <ProcessStage />
      <AvatarBands />
      <ProjectsBento />
      <ArchiveStrips />
      <FeaturedPortrait />
      <PricingSection />
      <LimeMarquee />
      <ContactDuo />
      <Footer />
    </div>
  );
}
