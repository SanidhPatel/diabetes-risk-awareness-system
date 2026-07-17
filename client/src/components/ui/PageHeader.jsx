// Consistent page title + optional subtitle and right-side action.
export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6 animate-fade-in">
      <div>
        <h1 className="text-3xl">{title}</h1>
        {subtitle && (
          <p className="mt-1" style={{ color: "var(--c-text-muted)" }}>{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}
