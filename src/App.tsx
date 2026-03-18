import { Header } from './sections/Header';
import { HeroSection } from './sections/HeroSection';
import { HowItWorks } from './sections/HowItWorks';
import { BrokersRanking } from './sections/BrokersRanking';
import { CTASection } from './sections/CTASection';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <main>
        <HeroSection />
        <HowItWorks />
        <BrokersRanking />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
