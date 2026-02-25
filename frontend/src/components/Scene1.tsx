import { useEffect, useState } from 'react';

export default function Scene1({ active }: { active: boolean }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (active) {
      const t = setTimeout(() => setAnimate(true), 300);
      return () => clearTimeout(t);
    } else {
      setAnimate(false);
    }
  }, [active]);

  return (
    <div className="scene scene1">
      <img
        src="/assets/generated/scene1-bg.dim_800x500.png"
        alt="Park background"
        className="scene-bg"
      />

      {/* Scene title */}
      <div className={`scene-title ${animate ? 'scene-title-visible' : ''}`}>
        <span className="scene-number">Chapter 1</span>
        <h3 className="scene-heading">First Meeting</h3>
      </div>

      {/* Characters */}
      <div className="scene-characters">
        {/* Friend */}
        <div className={`character character-friend ${animate ? 'char-enter' : ''}`}
          style={{ '--char-delay': '0.1s' } as React.CSSProperties}>
          <img
            src="/assets/generated/character-friend.dim_400x600.png"
            alt="Mutual friend"
            className="char-img"
          />
          <div className="speech-bubble speech-bubble-friend">
            Hey, meet her! 👋
          </div>
        </div>

        {/* Girl */}
        <div className={`character character-girl ${animate ? 'char-enter' : ''}`}
          style={{ '--char-delay': '0.3s' } as React.CSSProperties}>
          <img
            src="/assets/generated/character-girl.dim_400x600.png"
            alt="Girl"
            className="char-img"
          />
          <div className="speech-bubble speech-bubble-girl">
            Hi there! 😊
          </div>
        </div>

        {/* Boy with blush */}
        <div className={`character character-boy ${animate ? 'char-enter' : ''}`}
          style={{ '--char-delay': '0.5s' } as React.CSSProperties}>
          <img
            src="/assets/generated/character-boy.dim_400x600.png"
            alt="Boy"
            className="char-img"
          />
          {/* Blush effect */}
          <div className={`blush-container ${animate ? 'blush-visible' : ''}`}>
            <div className="blush blush-left" />
            <div className="blush blush-right" />
          </div>
          {/* Heart bubbles */}
          {animate && (
            <div className="heart-bubbles">
              {['💗', '💕', '💓', '💖'].map((h, i) => (
                <span
                  key={i}
                  className="heart-bubble"
                  style={{ '--hb-delay': `${i * 0.4}s`, '--hb-left': `${20 + i * 15}%` } as React.CSSProperties}
                >
                  {h}
                </span>
              ))}
            </div>
          )}
          <div className="speech-bubble speech-bubble-boy blush-speech">
            S-she's beautiful... 😳
          </div>
        </div>
      </div>

      {/* Scene description */}
      <div className={`scene-desc ${animate ? 'scene-desc-visible' : ''}`}>
        They met through a mutual friend, and he was instantly smitten...
      </div>
    </div>
  );
}
