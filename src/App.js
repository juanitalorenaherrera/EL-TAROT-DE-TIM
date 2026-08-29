import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TarotCardDisplay from './components/TarotCardDisplay';
import ReadingSection from './components/ReadingSection';
import LunarPhaseCalculator from './components/LunarPhaseCalculator';
import ZodiacSignCalculator from './components/ZodiacSignCalculator';
import ContactForm from './components/ContactForm';

const renderHome = (setCurrentPage) => (
  <>
    <HeroSection setCurrentPage={setCurrentPage} />
    <ReadingSection />
    <LunarPhaseCalculator />
    <ZodiacSignCalculator />
    <TarotCardDisplay />
  </>
);

const App = () => {
  const [currentPage, setCurrentPage] = useState('inicio');

  const renderPage = () => {
    switch (currentPage) {
      case 'lectura':
        return <ReadingSection />;
      case 'lunar':
        return <LunarPhaseCalculator />;
      case 'zodiacal':
        return <ZodiacSignCalculator />;
      case 'cartas':
        return <TarotCardDisplay />;
      case 'contacto':
        return <ContactForm />;
      case 'inicio':
      default:
        return renderHome(setCurrentPage);
    }
  };

  return (
    <div className="app-shell">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main id="main-content">{renderPage()}</main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>&copy; {new Date().getFullYear()} El Tarot Astral de Tim.</p>
          <p className="footer-note">Contenido simbólico y de entretenimiento. No sustituye asesoramiento profesional.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;