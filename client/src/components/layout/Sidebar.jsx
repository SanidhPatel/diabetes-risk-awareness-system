import { NavLink } from "react-router-dom";
import { LayoutDashboard, ClipboardList, History, User } from "lucide-react";
import Logo from "../common/Logo";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/assessment", label: "Assessment", icon: ClipboardList },
  { to: "/history", label: "History", icon: History },
  { to: "/profile", label: "Profile", icon: User },
];

// Left navigation sidebar.
export default function Sidebar({ open, onNavigate }) {
  return (
    <aside
      className={`fixed md:static z-30 h-full w-64 shrink-0 p-5 flex flex-col gap-8
        transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      style={{ background: "var(--c-surface)", borderRight: "1px solid var(--c-border)" }}
    >
      <div className="pt-1">
        <Logo />
      </div>

      <nav className="flex flex-col gap-1">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `nav-link flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
                isActive ? "active" : ""
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>

      <p className="mt-auto text-xs" style={{ color: "var(--c-text-muted)" }}>
        For awareness only - not a medical diagnosis.
      </p>
    </aside>
  );
}
