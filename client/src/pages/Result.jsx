import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Footprints, Moon, HeartPulse, Flame, CheckCircle2, Sparkles } from "lucide-react";
import Button from "@mui/material/Button";

import { assessmentService } from "../services/assessmentService";
import Card from "../components/ui/Card";
import GradientButton from "../components/ui/GradientButton";
import ScoreRing from "../components/ui/ScoreRing";
import RiskBadge from "../components/ui/RiskBadge";
import StatCard from "../components/ui/StatCard";
import Loader from "../components/common/Loader";
import { formatSleep, formatNumber } from "../utils/format";

export default function Result() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    assessmentService.get(id).then(setData).catch(() => setData(null)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader label="Loading your result..." />;
  if (!data) return <p className="p-8">Result not found.</p>;

  const { prediction, awarenessScore, recommendations, wearable } = data;
  const high = prediction.riskLevel === "High";

  const stats = [
    { icon: Footprints, label: "Today's Steps", value: formatNumber(wearable?.steps) },
    { icon: Moon, label: "Sleep Duration", value: formatSleep(wearable?.sleepHours) },
    { icon: HeartPulse, label: "Avg Heart Rate", value: wearable?.heartRate ?? "-", unit: "bpm" },
    { icon: Flame, label: "Active Minutes", value: wearable?.activeMinutes ?? "-", unit: "min" },
  ];

  return (
    <div className="stagger">
      {/* Prediction hero */}
      <Card className="p-8 mb-6 relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-1.5"
          style={{ background: high ? "var(--c-risk-high)" : "var(--c-risk-low)" }}
        />
        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="text-sm mb-2" style={{ color: "var(--c-text-muted)" }}>Machine Learning Prediction</p>
            <div className="flex items-center gap-4 flex-wrap">
              <h1 className="text-4xl" style={{ color: high ? "var(--c-risk-high)" : "var(--c-risk-low)" }}>
                {prediction.risk}
              </h1>
              <RiskBadge level={prediction.riskLevel} size="lg" />
            </div>
            <p className="mt-3" style={{ color: "var(--c-text-muted)" }}>
              Prediction confidence <strong style={{ color: "var(--c-text)" }}>{prediction.confidence}%</strong>
              {" · "}Model: {prediction.model}
            </p>
          </div>
          <div className="flex flex-col items-center">
            <ScoreRing score={awarenessScore} label="Awareness" />
          </div>
        </div>
      </Card>

      {/* Wearable summary */}
      <h3 className="font-semibold text-lg mb-3">Wearable Summary</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Recommendations */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={20} style={{ color: "var(--c-secondary)" }} />
          <h3 className="font-semibold text-lg">Personalised Recommendations</h3>
        </div>
        <ul className="flex flex-col gap-3">
          {recommendations?.map((tip, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle2 size={20} style={{ color: "var(--c-risk-low)", flexShrink: 0, marginTop: 2 }} />
              <span style={{ color: "var(--c-text)" }}>{tip}</span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="flex gap-3 mt-6">
        <GradientButton onClick={() => navigate("/assessment")}>New Assessment</GradientButton>
        <Button variant="outlined" onClick={() => navigate("/history")}>View History</Button>
      </div>
    </div>
  );
}
