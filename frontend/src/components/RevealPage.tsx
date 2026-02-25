import FloatingHearts from './FloatingHearts';
import PhotoUpload from './PhotoUpload';
import StoryCarousel from './StoryCarousel';

export default function RevealPage() {
  return (
    <div className="reveal-page">
      {/* Romantic background */}
      <div className="reveal-bg">
        <img
          src="/assets/generated/romantic-bg.dim_1920x1080.png"
          alt=""
          className="reveal-bg-img"
        />
        <div className="reveal-bg-overlay" />
      </div>

      {/* Floating hearts */}
      <FloatingHearts count={14} />

      {/* Header */}
      <header className="reveal-header">
        <div className="reveal-header-deco">
          <span className="deco-line" />
          <span className="deco-heart">♥</span>
          <span className="deco-line" />
        </div>
        <h1 className="reveal-title">Forever Begins Here</h1>
        <div className="reveal-header-deco">
          <span className="deco-line" />
          <span className="deco-heart">♥</span>
          <span className="deco-line" />
        </div>
        <p className="reveal-tagline">A love story written in the stars</p>
      </header>

      {/* Main content */}
      <main className="reveal-main">
        {/* First photo upload */}
        <div className="reveal-section animate-float-up" style={{ animationDelay: '0.2s' }}>
          <PhotoUpload heading="Their Best Photo Together" frameStyle="gold" />
        </div>

        {/* Story carousel */}
        <div className="reveal-section animate-float-up" style={{ animationDelay: '0.4s' }}>
          <StoryCarousel />
        </div>

        {/* Second photo upload with caption */}
        <div className="reveal-section animate-float-up" style={{ animationDelay: '0.6s' }}>
          <PhotoUpload
            heading="A Moment to Remember"
            frameStyle="rose"
            caption="You both are perfect together. Your love inspires everyone around you. Wishing you endless happiness and love forever."
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="reveal-footer">
        <div className="footer-hearts">
          {['💗', '💕', '💖'].map((h, i) => (
            <span key={i}>{h}</span>
          ))}
        </div>
        <p className="footer-text">
          © {new Date().getFullYear()} — Built with{' '}
          <span className="footer-heart-icon">♥</span> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'forever-begins-here')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
