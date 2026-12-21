import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OpportunitySection } from './components/OpportunitySection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ProductCatalogueSection } from './components/ProductCatalogueSection';
import { BundlesSection } from './components/BundlesSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutPage } from './components/CheckoutPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Toast } from './components/Toast';

function AppContent() {
  const { route } = useStore();

  return (
    <>
      {route === 'checkout' ? (
        <CheckoutPage />
      ) : (
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <HeroSection />
            <OpportunitySection />
            <HowItWorksSection />
            <ProductCatalogueSection />
            <BundlesSection />
            <ProcessSection />
            <WhyUsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      )}

      <CartDrawer />
      <FloatingWhatsApp />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
