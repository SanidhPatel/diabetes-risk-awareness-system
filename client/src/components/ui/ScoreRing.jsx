import { useEffect, useState } from "react";

// Animated circular progress ring for the awareness score (0-100).
export default function ScoreRing({ score = 0, size = 160, stroke = 12, label = "Awareness" }) {
  const [progress, setProgress] = useState(0);

  // Animate from 0 up to the score when it changes.
  useEffect(() => {
    const timer = setTimeout(() => setProgress(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  // Colour shifts with the score.
  const color =
    score >= 70 ? "var(--c-risk-low)" : score >= 40 ? "var(--c-warning)" : "var(--c-risk-high)";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="var(--c-border)" strokeWidth={stroke}
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.4,0,0.2,1)" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold" style={{ color }}>{progress}</span>
        <span className="text-xs" style={{ color: "var(--c-text-muted)" }}>{label}</span>
      </div>
    </div>
  );
}
