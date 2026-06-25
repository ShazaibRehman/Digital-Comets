import { ContactFormOverlay } from './components/ContactFormOverlay';
import { ContactSection } from './components/ContactSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { GlobalChrome } from './components/GlobalChrome';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WorksSection } from './components/WorksSection';
import { useLegacyRuntime } from './useLegacyRuntime';

function App() {
  useLegacyRuntime();

  return (
    <>
      <GlobalChrome />
      <Header />
      <Hero />
      <WorksSection />
      <ExpertiseSection />
      <TestimonialsSection />
      <ContactSection />
      <ContactFormOverlay />
      <Footer />
    </>
  );
}

export default App;
