import { useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturesScrollSection } from './components/FeaturesScrollSection';
import { ProductCatalogueSection } from './components/ProductCatalogueSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutPage } from './components/CheckoutPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Toast } from './components/Toast';

function AppContent() {
  const { route } = useStore();

  useEffect(() => {
    if (route === 'checkout') return;
    const sections = Array.from(document.querySelectorAll('main > section'));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((sec, index) => {
      sec.classList.add('reveal-section');
      if (index === 0) {
        sec.classList.add('is-visible');
      } else {
        observer.observe(sec);
      }
    });

    return () => observer.disconnect();
  }, [route]);

  return (
    <>
      {route === 'checkout' ? (
        <CheckoutPage />
      ) : (
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <HeroSection />
            <FeaturesScrollSection />
            <ProductCatalogueSection />
            <ProcessSection />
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
