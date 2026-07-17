import Card from "./Card";

// A small metric tile: icon + label + value.
// icon is a lucide-react icon component.
export default function StatCard({ icon: Icon, label, value, unit, accent = "var(--c-primary)" }) {
  return (
    <Card hover className="p-5 flex items-center gap-4">
      <div
        className="flex items-center justify-center rounded-2xl shrink-0"
        style={{
          width: 52,
          height: 52,
          background: "var(--gradient-brand-soft)",
          color: accent,
        }}
      >
        {Icon && <Icon size={24} />}
      </div>
      <div className="min-w-0">
        <p className="text-sm" style={{ color: "var(--c-text-muted)" }}>{label}</p>
        <p className="text-2xl font-bold truncate" style={{ color: "var(--c-text)" }}>
          {value}
          {unit && <span className="text-base font-medium ml-1" style={{ color: "var(--c-text-muted)" }}>{unit}</span>}
        </p>
      </div>
    </Card>
  );
}
