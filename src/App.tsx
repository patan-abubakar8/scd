import { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { HeroSection } from './components/home/HeroSection';
import { StatsSection } from './components/home/StatsSection';
import { ServicesSection } from './components/home/ServicesSection';
import { AboutSection } from './components/home/AboutSection';
import { ServiceAreaSection } from './components/home/ServiceAreaSection';
import { Footer } from './components/layout/Footer';
import { AboutPage } from './components/about/AboutPage';
import { ServicePage } from './components/servicepage/ServicePage';
import { ProductsPage } from './components/products/ProductsPage';
import { ContactPage } from './components/contact/ContactPage';
import { AppointmentModal } from './components/ui/AppointmentModal';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#home');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#home');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="app bg-bg text-text-primary min-h-screen transition-colors duration-300">
      <Header 
        currentPath={currentPath} 
        onBookAppointment={openModal} 
        theme={theme} 
        onToggleTheme={toggleTheme} 
      />
      <main>
        {currentPath === '#about' ? (
          <AboutPage onBookAppointment={openModal} />
        ) : currentPath === '#services' ? (
          <ServicePage />
        ) : currentPath === '#products' ? (
          <ProductsPage />
        ) : currentPath === '#contact' ? (
          <ContactPage />
        ) : (
          <>
            <HeroSection onBookAppointment={openModal} />
            <StatsSection />
            <ServicesSection />
            <AboutSection />
            <ServiceAreaSection />
          </>
        )}
      </main>
      <Footer />

      {/* Global appointment modal — shared across all triggers */}
      <AppointmentModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

export default App;
