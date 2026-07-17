import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, ClipboardList, Plus } from "lucide-react";
import IconButton from "@mui/material/IconButton";

import { assessmentService } from "../services/assessmentService";
import Card from "../components/ui/Card";
import GradientButton from "../components/ui/GradientButton";
import RiskBadge from "../components/ui/RiskBadge";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/common/Loader";
import { formatDate } from "../utils/format";

export default function History() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    assessmentService.list().then(setItems).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const remove = async (e, id) => {
    e.stopPropagation();
    await assessmentService.remove(id);
    setItems((list) => list.filter((i) => i._id !== id));
  };

  if (loading) return <Loader />;

  return (
    <div>
      <PageHeader
        title="Assessment History"
        subtitle="Review your past results and track changes over time."
        action={<GradientButton onClick={() => navigate("/assessment")} startIcon={<Plus size={18} />}>New</GradientButton>}
      />

      {items.length === 0 ? (
        <Card className="p-12 flex flex-col items-center text-center animate-fade-in">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{ background: "var(--gradient-brand-soft)", color: "var(--c-primary)" }}>
            <ClipboardList size={30} />
          </div>
          <h3 className="font-semibold text-lg">No assessments yet</h3>
          <p className="mt-1 mb-5" style={{ color: "var(--c-text-muted)" }}>Take your first assessment to get started.</p>
          <GradientButton onClick={() => navigate("/assessment")}>Start Assessment</GradientButton>
        </Card>
      ) : (
        <div className="grid gap-4 stagger">
          {items.map((a) => (
            <Card
              key={a._id}
              hover
              onClick={() => navigate(`/result/${a._id}`)}
              className="p-5 flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <RiskBadge level={a.prediction.riskLevel} />
                <div>
                  <p className="font-medium" style={{ color: "var(--c-text)" }}>{formatDate(a.createdAt)}</p>
                  <p className="text-sm" style={{ color: "var(--c-text-muted)" }}>
                    Confidence {a.prediction.confidence}% · Awareness {a.awarenessScore}/100
                  </p>
                </div>
              </div>
              <IconButton onClick={(e) => remove(e, a._id)} sx={{ color: "var(--c-text-muted)" }}>
                <Trash2 size={18} />
              </IconButton>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
