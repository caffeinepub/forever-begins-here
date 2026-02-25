import { useEffect, useState } from 'react';

export default function Scene2({ active }: { active: boolean }) {
  const [animate, setAnimate] = useState(false);
  const [slapPhase, setSlapPhase] = useState(false);

  useEffect(() => {
    if (active) {
      const t1 = setTimeout(() => setAnimate(true), 300);
      const t2 = setTimeout(() => setSlapPhase(true), 2000);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    } else {
      setAnimate(false);
      setSlapPhase(false);
    }
  }, [active]);

  return (
    <div className="scene scene2">
      <img
        src="/assets/generated/scene2-bg.dim_800x500.png"
        alt="Indoor background"
        className="scene-bg"
      />

      <div className={`scene-title ${animate ? 'scene-title-visible' : ''}`}>
        <span className="scene-number">Chapter 2</span>
        <h3 className="scene-heading">The Bold Move</h3>
      </div>

      <div className="scene-characters">
        {/* Boy proposing */}
        <div className={`character character-boy-propose ${animate ? 'char-enter' : ''} ${slapPhase ? 'boy-slapped' : ''}`}
          style={{ '--char-delay': '0.2s' } as React.CSSProperties}>
          <img
            src="/assets/generated/character-boy.dim_400x600.png"
            alt="Boy proposing"
            className="char-img"
          />
          {/* Ring prop */}
          {animate && !slapPhase && (
            <div className="ring-prop">
              <img
                src="/assets/generated/prop-ring.dim_200x200.png"
                alt="Ring"
                className="ring-img"
              />
            </div>
          )}
          {/* Stars after slap */}
          {slapPhase && (
            <div className="slap-stars">
              {['⭐', '💫', '✨', '⭐', '💫'].map((s, i) => (
                <span
                  key={i}
                  className="slap-star"
                  style={{ '--star-delay': `${i * 0.1}s`, '--star-angle': `${i * 72}deg` } as React.CSSProperties}
                >
                  {s}
                </span>
              ))}
            </div>
          )}
          {!slapPhase && (
            <div className="speech-bubble speech-bubble-boy">
              Will you marry me? 💍
            </div>
          )}
          {slapPhase && (
            <div className="speech-bubble speech-bubble-boy dizzy">
              😵 Ouch...
            </div>
          )}
        </div>

        {/* Girl reacting */}
        <div className={`character character-girl-react ${animate ? 'char-enter' : ''}`}
          style={{ '--char-delay': '0.4s' } as React.CSSProperties}>
          <img
            src="/assets/generated/character-girl.dim_400x600.png"
            alt="Girl reacting"
            className={`char-img ${slapPhase ? 'girl-slap-pose' : ''}`}
          />
          {slapPhase && (
            <div className="slap-effect">
              <span className="slap-text">SLAP!</span>
              <span className="slap-emoji">👋</span>
            </div>
          )}
          {!slapPhase && (
            <div className="speech-bubble speech-bubble-girl surprised">
              W-WHAT?! 😱
            </div>
          )}
          {slapPhase && (
            <div className="speech-bubble speech-bubble-girl angry">
              How dare you! 😤
            </div>
          )}
        </div>
      </div>

      <div className={`scene-desc ${animate ? 'scene-desc-visible' : ''}`}>
        He was too eager... and paid the price! 😅
      </div>
    </div>
  );
}
