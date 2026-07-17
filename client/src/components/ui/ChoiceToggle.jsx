// Segmented control (e.g. Yes/No or Male/Female).
// options: [{ label, value }], value: current value, onChange: (value) => void
export default function ChoiceToggle({ options, value, onChange }) {
  return (
    <div
      className="inline-flex p-1 rounded-full"
      style={{ background: "var(--c-surface-muted)", border: "1px solid var(--c-border)" }}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            onClick={() => onChange(opt.value)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition"
            style={{
              color: active ? "#fff" : "var(--c-text-muted)",
              background: active ? "var(--gradient-brand)" : "transparent",
              boxShadow: active ? "var(--shadow-sm)" : "none",
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
