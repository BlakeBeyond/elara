import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { HomePage } from './components/HomePage';
import { ProductPage } from './components/ProductPage';
import { ArchitecturePage } from './components/ArchitecturePage';
import { ImplementationPage } from './components/ImplementationPage';
import { ContactPage } from './components/ContactPage';

// Elara AI Voice Agent - Main Application Component
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showDemoModal, setShowDemoModal] = useState(false);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestDemo = () => {
    setShowDemoModal(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onRequestDemo={handleRequestDemo}
      />

      <main>
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} onRequestDemo={handleRequestDemo} />
        )}
        {currentPage === 'product' && <ProductPage onRequestDemo={handleRequestDemo} />}
        {currentPage === 'architecture' && <ArchitecturePage onRequestDemo={handleRequestDemo} />}
        {currentPage === 'implementation' && (
          <ImplementationPage onRequestDemo={handleRequestDemo} />
        )}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer />

      <DemoModal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} />
    </div>
  );
}
