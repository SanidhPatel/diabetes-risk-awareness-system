import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Watch, Activity, TrendingUp, ArrowRight, Plus } from "lucide-react";
import Button from "@mui/material/Button";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

import { useAuth } from "../context/AuthContext";
import { assessmentService } from "../services/assessmentService";
import { wearableService } from "../services/wearableService";
import { WEARABLE_PROVIDERS, providerLabel } from "../utils/constants";
import Card from "../components/ui/Card";
import GradientButton from "../components/ui/GradientButton";
import ScoreRing from "../components/ui/ScoreRing";
import RiskBadge from "../components/ui/RiskBadge";
import Loader from "../components/common/Loader";
import { formatDate } from "../utils/format";

export default function Dashboard() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [provider, setProvider] = useState("fitbit"); // device chosen before connecting

  useEffect(() => {
    assessmentService.list().then(setAssessments).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const latest = assessments[0];
  const connected = user?.wearable?.connected;

  const toggleWearable = async () => {
    setConnecting(true);
    try {
      if (connected) {
        const res = await wearableService.disconnect();
        setUser({ ...user, wearable: { connected: res.connected } });
      } else {
        const res = await wearableService.connect(provider);
        setUser({ ...user, wearable: { connected: res.connected, provider: res.provider } });
      }
    } finally {
      setConnecting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="stagger">
      {/* Welcome hero */}
      <Card className="p-8 mb-6 text-white relative overflow-hidden" style={{ background: "var(--gradient-brand)", border: "none" }}>
        <div className="relative z-10 max-w-lg">
          <p className="text-white/80">Welcome back,</p>
          <h1 className="text-3xl text-white" style={{ color: "#fff" }}>{user?.name} 👋</h1>
          <p className="mt-2 text-white/85">
            Take a quick assessment to check your diabetes risk and get personalised
            lifestyle recommendations.
          </p>
          <GradientButton
            onClick={() => navigate("/assessment")}
            startIcon={<Plus size={18} />}
            sx={{ mt: 3, background: "#fff", color: "var(--c-primary)", boxShadow: "none", "&:hover": { background: "#fff", transform: "translateY(-2px)" } }}
          >
            Start Assessment
          </GradientButton>
        </div>
        <div className="absolute -top-16 -right-10 w-64 h-64 rounded-full animate-float" style={{ background: "rgba(255,255,255,0.1)" }} />
      </Card>

      {/* Widgets grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Wearable device connection */}
        <Card hover className="p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-xl" style={{ background: "var(--gradient-brand-soft)", color: "var(--c-secondary)" }}>
              <Watch size={22} />
            </div>
            <h3 className="font-semibold">Wearable Device</h3>
          </div>

          {connected ? (
            <>
              <p className="text-sm mb-3" style={{ color: "var(--c-text-muted)" }}>
                {providerLabel(user.wearable.provider)} is connected.
              </p>
              <span
                className="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
                style={{ color: "var(--c-risk-low)", background: "color-mix(in srgb, var(--c-risk-low) 14%, transparent)" }}
              >
                ● Connected
              </span>
              <Button variant="outlined" onClick={toggleWearable} disabled={connecting} className="mt-auto">
                {connecting ? "..." : "Disconnect"}
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm mb-3" style={{ color: "var(--c-text-muted)" }}>
                Connect any smart device to enrich your awareness score.
              </p>
              <Select
                size="small" fullWidth
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="mb-4"
                sx={{ borderRadius: "var(--radius-md)" }}
              >
                {WEARABLE_PROVIDERS.map((p) => (
                  <MenuItem key={p.id} value={p.id}>{p.label}</MenuItem>
                ))}
              </Select>
              <Button
                variant="contained"
                onClick={toggleWearable}
                disabled={connecting}
                sx={{ background: "var(--gradient-brand)" }}
                className="mt-auto"
              >
                {connecting ? "..." : "Connect Device"}
              </Button>
            </>
          )}
        </Card>

        {/* Latest prediction */}
        <Card hover className="p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-xl" style={{ background: "var(--gradient-brand-soft)", color: "var(--c-primary)" }}>
              <TrendingUp size={22} />
            </div>
            <h3 className="font-semibold">Latest Prediction</h3>
          </div>
          {latest ? (
            <>
              <RiskBadge level={latest.prediction.riskLevel} size="lg" />
              <p className="mt-3 text-sm" style={{ color: "var(--c-text-muted)" }}>
                Confidence <strong style={{ color: "var(--c-text)" }}>{latest.prediction.confidence}%</strong>
                <br />Model: {latest.prediction.model}
              </p>
              <Button
                onClick={() => navigate(`/result/${latest._id}`)}
                endIcon={<ArrowRight size={16} />}
                className="mt-auto self-start"
                sx={{ color: "var(--c-primary)" }}
              >
                View details
              </Button>
            </>
          ) : (
            <p className="text-sm" style={{ color: "var(--c-text-muted)" }}>No assessment yet.</p>
          )}
        </Card>

        {/* Awareness score */}
        <Card hover className="p-6 flex flex-col items-center justify-center">
          <div className="flex items-center gap-2 self-start mb-2">
            <Activity size={20} style={{ color: "var(--c-secondary)" }} />
            <h3 className="font-semibold">Awareness Score</h3>
          </div>
          {latest ? (
            <ScoreRing score={latest.awarenessScore} />
          ) : (
            <p className="text-sm py-8" style={{ color: "var(--c-text-muted)" }}>Complete an assessment to see your score.</p>
          )}
        </Card>
      </div>

      {/* Recent assessments */}
      <Card className="p-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">Recent Assessments</h3>
          <Button onClick={() => navigate("/history")} sx={{ color: "var(--c-primary)" }} endIcon={<ArrowRight size={16} />}>
            View all
          </Button>
        </div>
        {assessments.length ? (
          <div className="flex flex-col divide-y" style={{ borderColor: "var(--c-border)" }}>
            {assessments.slice(0, 4).map((a) => (
              <button
                key={a._id}
                onClick={() => navigate(`/result/${a._id}`)}
                className="flex items-center justify-between py-3 text-left transition hover:opacity-70"
              >
                <div className="flex items-center gap-4">
                  <RiskBadge level={a.prediction.riskLevel} />
                  <span className="text-sm" style={{ color: "var(--c-text-muted)" }}>{formatDate(a.createdAt)}</span>
                </div>
                <span className="text-sm font-medium" style={{ color: "var(--c-text)" }}>
                  Score {a.awarenessScore}/100
                </span>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm" style={{ color: "var(--c-text-muted)" }}>Your assessments will appear here.</p>
        )}
      </Card>
    </div>
  );
}
