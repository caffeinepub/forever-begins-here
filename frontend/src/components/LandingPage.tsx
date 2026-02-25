import { useState } from 'react';

interface LandingPageProps {
  onReveal: () => void;
}

export default function LandingPage({ onReveal }: LandingPageProps) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (clicked) return;
    setClicked(true);
    setTimeout(() => onReveal(), 600);
  };

  return (
    <div className="landing-page">
      {/* Animated background elements */}
      <div className="landing-bg-overlay" />
      <div className="petals-container">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="petal" style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>

      {/* Floating hearts */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="floating-heart-bg"
          style={{
            '--delay': `${i * 0.7}s`,
            '--left': `${10 + i * 8}%`,
            '--size': `${1 + (i % 3) * 0.5}rem`,
          } as React.CSSProperties}
        >
          ♥
        </div>
      ))}

      {/* Center content */}
      <div className="landing-center">
        <div className="landing-title-wrap">
          <p className="landing-subtitle">A special message awaits you...</p>
        </div>

        <button
          onClick={handleClick}
          disabled={clicked}
          className={`surprise-btn ${clicked ? 'surprise-btn-clicked' : ''}`}
        >
          <span className="surprise-btn-icon">🎁</span>
          <span className="surprise-btn-text">Click to open surprise</span>
          <div className="surprise-btn-glow" />
        </button>

        <p className="landing-hint">Tap the gift to reveal something beautiful</p>
      </div>
    </div>
  );
}
