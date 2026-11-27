'use client';

const COLORS = ['#F97316', '#FBBF24', '#EF4444', '#10B981', '#6366F1', '#EC4899', '#14B8A6'];

// Deterministic pseudo-random spread (golden-ratio sequence), so render stays pure.
const frac = (n: number) => n - Math.floor(n);
const PIECES = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  left: frac(i * 0.618034) * 100,
  color: COLORS[i % COLORS.length],
  delay: frac(i * 0.414214) * 2,
  size: frac(i * 0.732051) * 8 + 4,
}));

/** Falling confetti while `active` is true. The parent decides when to stop. */
export function Confetti({ active }: { active: boolean }) {
  if (!active) return null;
  const pieces = PIECES;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece absolute rounded-sm"
          style={{
            left: `${p.left}%`,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
