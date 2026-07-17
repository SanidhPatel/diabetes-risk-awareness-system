// Small formatting helpers used across pages.

// 5.75 -> "5h 45m"
export function formatSleep(hours) {
  if (hours == null) return "-";
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return m ? `${h}h ${m}m` : `${h}h`;
}

// 3250 -> "3,250"
export function formatNumber(n) {
  return n == null ? "-" : Number(n).toLocaleString();
}

// ISO date -> "1 Jul 2026, 14:30"
export function formatDate(iso) {
  if (!iso) return "-";
  return new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
