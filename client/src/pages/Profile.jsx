import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import { LogOut, Watch } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { authService } from "../services/authService";
import Card from "../components/ui/Card";
import GradientButton from "../components/ui/GradientButton";
import PageHeader from "../components/ui/PageHeader";
import { formatDate } from "../utils/format";
import { providerLabel } from "../utils/constants";

export default function Profile() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await authService.updateProfile(form);
      setUser(res.user);
      setStatus({ type: "success", message: "Profile updated." });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      <PageHeader title="Profile" subtitle="Manage your account details." />

      <div className="grid gap-6 md:grid-cols-3 items-stretch stagger">
        {/* Identity card */}
        <Card className="p-8 flex flex-col items-center text-center h-full">
          <Avatar sx={{ width: 96, height: 96, background: "var(--gradient-brand)", fontSize: 38, boxShadow: "var(--shadow-glow)" }}>
            {user?.name?.[0]?.toUpperCase()}
          </Avatar>
          <h3 className="mt-5 font-semibold text-xl">{user?.name}</h3>
          <p className="mt-1 text-sm" style={{ color: "var(--c-text-muted)" }}>{user?.email}</p>

          <div className="w-full border-t my-7" style={{ borderColor: "var(--c-border)" }} />

          {/* Meta rows */}
          <div className="w-full flex flex-col gap-5 text-sm mb-7">
            <div className="flex items-center justify-between gap-3">
              <span style={{ color: "var(--c-text-muted)" }}>Member since</span>
              <span className="font-medium text-right" style={{ color: "var(--c-text)" }}>
                {formatDate(user?.createdAt)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span style={{ color: "var(--c-text-muted)" }}>Device</span>
              {user?.wearable?.connected ? (
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                  style={{ color: "var(--c-risk-low)", background: "color-mix(in srgb, var(--c-risk-low) 14%, transparent)" }}
                >
                  <Watch size={13} /> {providerLabel(user.wearable.provider)}
                </span>
              ) : (
                <span style={{ color: "var(--c-text-muted)" }}>Not connected</span>
              )}
            </div>
          </div>

          {/* Logout pinned to the bottom (mb-7 above guarantees a gap) */}
          <div className="w-full mt-auto pt-7 border-t" style={{ borderColor: "var(--c-border)" }}>
            <Button
              onClick={handleLogout}
              variant="outlined" color="error"
              startIcon={<LogOut size={16} />}
              fullWidth sx={{ py: 1 }}
            >
              Logout
            </Button>
          </div>
        </Card>

        {/* Edit form */}
        <Card className="p-8 md:col-span-2 flex flex-col h-full">
          <h3 className="font-semibold text-xl">Account Details</h3>
          <p className="mt-1 mb-7 text-sm" style={{ color: "var(--c-text-muted)" }}>
            Update your name and email address.
          </p>

          {status.message && <Alert severity={status.type} className="mb-6">{status.message}</Alert>}

          <form onSubmit={save} className="flex flex-col gap-7">
            <div className="grid sm:grid-cols-2 gap-6">
              <TextField label="Full name" fullWidth value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <TextField label="Email" type="email" fullWidth value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <GradientButton type="submit" disabled={saving} sx={{ alignSelf: "flex-start", px: 4, py: 1.2 }}>
              {saving ? "Saving..." : "Save changes"}
            </GradientButton>
          </form>
        </Card>
      </div>
    </div>
  );
}
