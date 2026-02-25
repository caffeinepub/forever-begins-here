import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Scene1 from './Scene1';
import Scene2 from './Scene2';
import Scene3 from './Scene3';

const SCENES = [
  { id: 1, label: 'First Meeting' },
  { id: 2, label: 'The Bold Move' },
  { id: 3, label: 'The Perfect Moment' },
];

const AUTO_ADVANCE_MS = 5000;

export default function StoryCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((index: number, dir: 'next' | 'prev') => {
    if (animating) return;
    setAnimating(true);
    setDirection(dir);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 400);
  }, [animating]);

  const next = useCallback(() => {
    const nextIdx = (current + 1) % SCENES.length;
    goTo(nextIdx, 'next');
  }, [current, goTo]);

  const prev = useCallback(() => {
    const prevIdx = (current - 1 + SCENES.length) % SCENES.length;
    goTo(prevIdx, 'prev');
  }, [current, goTo]);

  // Auto-advance
  useEffect(() => {
    timerRef.current = setTimeout(next, AUTO_ADVANCE_MS);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current, next]);

  return (
    <section className="story-carousel-section">
      <div className="story-carousel-header">
        <h2 className="story-carousel-title">Their Love Story</h2>
        <p className="story-carousel-subtitle">A journey from first glance to forever</p>
      </div>

      <div className="carousel-wrapper">
        {/* Scene display */}
        <div className={`carousel-scene-container ${animating ? `carousel-exit-${direction}` : 'carousel-enter'}`}>
          {current === 0 && <Scene1 active={!animating && current === 0} />}
          {current === 1 && <Scene2 active={!animating && current === 1} />}
          {current === 2 && <Scene3 active={!animating && current === 2} />}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prev}
          className="carousel-nav carousel-nav-prev"
          aria-label="Previous scene"
          disabled={animating}
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={next}
          className="carousel-nav carousel-nav-next"
          aria-label="Next scene"
          disabled={animating}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="carousel-dots">
        {SCENES.map((scene, i) => (
          <button
            key={scene.id}
            onClick={() => goTo(i, i > current ? 'next' : 'prev')}
            className={`carousel-dot ${i === current ? 'carousel-dot-active' : ''}`}
            aria-label={`Go to scene: ${scene.label}`}
          />
        ))}
      </div>

      {/* Scene label */}
      <p className="carousel-scene-label">{SCENES[current].label}</p>
    </section>
  );
}
