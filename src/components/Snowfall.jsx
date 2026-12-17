const FLAKES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${((i * 5.2 + 3) % 97).toFixed(1)}%`,
  size: `${3 + (i % 4) * 1.4}px`,
  opacity: (0.28 + (i % 5) * 0.11).toFixed(2),
  duration: `${10 + (i % 6) * 2.4}s`,
  delay: `${-((i * 1.7) % 12).toFixed(1)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 7)}px`,
}));

export function Snowfall() {
  return (
    <div className="snowfall-layer" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            '--snow-drift': flake.drift,
          }}
        />
      ))}
    </div>
  );
}
