import CircularProgress from "@mui/material/CircularProgress";

// Centered loading spinner.
export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 animate-fade-in">
      <CircularProgress sx={{ color: "var(--c-primary)" }} />
      <p style={{ color: "var(--c-text-muted)" }}>{label}</p>
    </div>
  );
}
