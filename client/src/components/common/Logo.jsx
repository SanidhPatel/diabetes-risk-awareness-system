import { Activity } from "lucide-react";

// App logo: gradient icon tile + wordmark.
export default function Logo({ showText = true, size = 38 }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex items-center justify-center text-white shrink-0"
        style={{
          width: size,
          height: size,
          background: "var(--gradient-brand)",
          borderRadius: "var(--radius-md)",
          boxShadow: "var(--shadow-glow)",
        }}
      >
        <Activity size={size * 0.55} />
      </div>
      {showText && (
        <div className="leading-tight">
          <span className="block font-bold" style={{ color: "var(--c-text)" }}>DiaSense</span>
          <span className="block text-xs" style={{ color: "var(--c-text-muted)" }}>Diabetes Risk Awareness</span>
        </div>
      )}
    </div>
  );
}
