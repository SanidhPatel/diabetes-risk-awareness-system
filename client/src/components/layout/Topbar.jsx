import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu as MenuIcon, LogOut, ChevronDown } from "lucide-react";
import Avatar from "@mui/material/Avatar";
import MuiMenu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useAuth } from "../../context/AuthContext";

// Top bar: mobile menu button + welcome + user menu.
export default function Topbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState(null);

  const handleLogout = () => {
    setAnchor(null);
    logout();
    navigate("/login");
  };

  return (
    <header
      className="sticky top-0 z-20 flex items-center justify-between px-5 py-3 glass"
      style={{ borderBottom: "1px solid var(--c-border)" }}
    >
      <button
        className="md:hidden p-2 rounded-lg"
        style={{ color: "var(--c-text)" }}
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <MenuIcon size={22} />
      </button>

      <p className="hidden md:block" style={{ color: "var(--c-text-muted)" }}>
        Welcome back, <strong style={{ color: "var(--c-text)" }}>{user?.name}</strong>
      </p>

      <button
        className="flex items-center gap-2 px-2 py-1 rounded-full transition hover:bg-[var(--c-surface-muted)]"
        onClick={(e) => setAnchor(e.currentTarget)}
      >
        <Avatar sx={{ width: 36, height: 36, background: "var(--gradient-brand)", fontSize: 15 }}>
          {user?.name?.[0]?.toUpperCase()}
        </Avatar>
        <ChevronDown size={16} style={{ color: "var(--c-text-muted)" }} />
      </button>

      <MuiMenu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        <MenuItem onClick={() => { setAnchor(null); navigate("/profile"); }}>Profile</MenuItem>
        <MenuItem onClick={handleLogout}>
          <LogOut size={16} style={{ marginRight: 8 }} /> Logout
        </MenuItem>
      </MuiMenu>
    </header>
  );
}
