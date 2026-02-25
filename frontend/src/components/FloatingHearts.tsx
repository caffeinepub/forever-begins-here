export default function FloatingHearts({ count = 12 }: { count?: number }) {
  return (
    <div className="floating-hearts-container" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="floating-heart"
          style={{
            '--fh-delay': `${(i * 1.3) % 8}s`,
            '--fh-left': `${5 + (i * 9) % 90}%`,
            '--fh-duration': `${6 + (i % 4) * 1.5}s`,
            '--fh-size': `${0.8 + (i % 3) * 0.6}rem`,
            '--fh-opacity': `${0.3 + (i % 3) * 0.2}`,
          } as React.CSSProperties}
        >
          ♥
        </div>
      ))}
    </div>
  );
}
