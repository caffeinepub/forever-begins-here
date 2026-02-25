import { useEffect, useState } from 'react';

export default function Scene3({ active }: { active: boolean }) {
  const [animate, setAnimate] = useState(false);
  const [yesPhase, setYesPhase] = useState(false);

  useEffect(() => {
    if (active) {
      const t1 = setTimeout(() => setAnimate(true), 300);
      const t2 = setTimeout(() => setYesPhase(true), 2500);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    } else {
      setAnimate(false);
      setYesPhase(false);
    }
  }, [active]);

  return (
    <div className="scene scene3">
      <img
        src="/assets/generated/scene3-bg.dim_800x500.png"
        alt="Romantic rooftop background"
        className="scene-bg"
      />

      {/* Confetti burst */}
      {yesPhase && (
        <div className="confetti-container">
          <img
            src="/assets/generated/confetti-burst.dim_600x400.png"
            alt=""
            className="confetti-burst"
          />
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                '--cf-delay': `${i * 0.1}s`,
                '--cf-left': `${5 + i * 4.5}%`,
                '--cf-color': ['#f9a8d4', '#fbbf24', '#f472b6', '#fb7185', '#fde68a'][i % 5],
              } as React.CSSProperties}
            />
          ))}
        </div>
      )}

      <div className={`scene-title ${animate ? 'scene-title-visible' : ''}`}>
        <span className="scene-number">Chapter 3</span>
        <h3 className="scene-heading">The Perfect Moment</h3>
      </div>

      <div className="scene-characters">
        {/* Boy kneeling */}
        <div className={`character character-boy-kneel ${animate ? 'char-enter' : ''}`}
          style={{ '--char-delay': '0.2s' } as React.CSSProperties}>
          <img
            src="/assets/generated/character-boy.dim_400x600.png"
            alt="Boy proposing romantically"
            className="char-img char-kneel"
          />
          <div className="ring-prop ring-romantic">
            <img
              src="/assets/generated/prop-ring.dim_200x200.png"
              alt="Ring"
              className="ring-img ring-glow"
            />
          </div>
          {!yesPhase && (
            <div className="speech-bubble speech-bubble-boy romantic">
              You are my everything... 💍
            </div>
          )}
          {yesPhase && (
            <div className="speech-bubble speech-bubble-boy happy">
              I'm the luckiest! 🥹
            </div>
          )}
        </div>

        {/* Girl happy */}
        <div className={`character character-girl-happy ${animate ? 'char-enter' : ''}`}
          style={{ '--char-delay': '0.5s' } as React.CSSProperties}>
          <img
            src="/assets/generated/character-girl.dim_400x600.png"
            alt="Girl saying yes"
            className="char-img"
          />
          {yesPhase && (
            <div className="yes-bubble">
              <span className="yes-text">YES! 💕</span>
            </div>
          )}
          {!yesPhase && (
            <div className="speech-bubble speech-bubble-girl touched">
              Oh my... 🥺
            </div>
          )}
        </div>
      </div>

      {/* Floating hearts for scene 3 */}
      {yesPhase && (
        <div className="scene3-hearts">
          {['💗', '💕', '💖', '💓', '💝', '💘'].map((h, i) => (
            <span
              key={i}
              className="scene3-heart"
              style={{
                '--s3h-delay': `${i * 0.3}s`,
                '--s3h-left': `${10 + i * 13}%`,
              } as React.CSSProperties}
            >
              {h}
            </span>
          ))}
        </div>
      )}

      <div className={`scene-desc ${animate ? 'scene-desc-visible' : ''}`}>
        {yesPhase
          ? '🎉 She said YES! Their forever begins now! 🎉'
          : 'This time, he planned it perfectly with roses and candlelight...'}
      </div>
    </div>
  );
}
