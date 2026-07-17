// Coloured pill showing the risk level ("High" / "Low").
export default function RiskBadge({ level, size = "md" }) {
  const high = level === "High";
  const color = high ? "var(--c-risk-high)" : "var(--c-risk-low)";
  const padding = size === "lg" ? "0.5rem 1.1rem" : "0.25rem 0.75rem";
  const fontSize = size === "lg" ? "1rem" : "0.8rem";

  return (
    <span
      className="inline-flex items-center gap-2 font-semibold"
      style={{
        color,
        background: `color-mix(in srgb, ${color} 14%, transparent)`,
        borderRadius: "var(--radius-full)",
        padding,
        fontSize,
      }}
    >
      <span
        style={{ width: 8, height: 8, borderRadius: "50%", background: color, display: "inline-block" }}
      />
      {high ? "High Risk" : "Low Risk"}
    </span>
  );
}
