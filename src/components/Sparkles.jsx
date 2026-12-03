// A fixed field of twinkling four-point sparkles. Positions are static so the layout never shifts between renders.
const SPARKS = Array.from({ length: 64 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 6 + ((i * 7) % 10),
  delay: ((i * 13) % 90) / 10,
  duration: 2.6 + ((i * 11) % 30) / 10,
}));

export default function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="spark"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            '--size': `${s.size}px`,
            '--delay': `${s.delay}s`,
            '--dur': `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
