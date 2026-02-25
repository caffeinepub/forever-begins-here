import { useState } from 'react';
import LandingPage from './components/LandingPage';
import RevealPage from './components/RevealPage';

type Page = 'landing' | 'reveal';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleReveal = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage('reveal');
      setIsTransitioning(false);
    }, 800);
  };

  return (
    <div
      className={`transition-opacity duration-700 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
    >
      {currentPage === 'landing' ? (
        <LandingPage onReveal={handleReveal} />
      ) : (
        <RevealPage />
      )}
    </div>
  );
}
