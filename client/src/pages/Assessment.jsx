import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Stethoscope, Watch, Info } from "lucide-react";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";

import { useAuth } from "../context/AuthContext";
import { assessmentService } from "../services/assessmentService";
import { wearableService } from "../services/wearableService";
import { SYMPTOM_FIELDS, WEARABLE_FIELDS, DEFAULT_WEARABLE, providerLabel } from "../utils/constants";
import Card from "../components/ui/Card";
import GradientButton from "../components/ui/GradientButton";
import ChoiceToggle from "../components/ui/ChoiceToggle";
import PageHeader from "../components/ui/PageHeader";

const YES_NO = [
  { label: "No", value: "No" },
  { label: "Yes", value: "Yes" },
];
const GENDER = [
  { label: "Male", value: "Male" },
  { label: "Female", value: "Female" },
];

export default function Assessment() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Build initial symptom answers: age blank, gender Male, symptoms "No".
  const [symptoms, setSymptoms] = useState(() => {
    const init = {};
    SYMPTOM_FIELDS.forEach((f) => {
      init[f.key] = f.type === "number" ? "" : f.type === "gender" ? "Male" : "No";
    });
    return init;
  });
  const [wearable, setWearable] = useState(DEFAULT_WEARABLE);

  // If a wearable device is connected, auto-fill the metric fields.
  useEffect(() => {
    if (user?.wearable?.connected) {
      wearableService.getData().then((res) => setWearable(res.data)).catch(() => {});
    }
  }, [user]);

  const setSymptom = (key, value) => setSymptoms((s) => ({ ...s, [key]: value }));
  const setWearableValue = (key, value) => setWearable((w) => ({ ...w, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symptoms.age) return setError("Please enter your age.");
    setError("");
    setSubmitting(true);
    try {
      // Numbers must be sent as numbers.
      const inputs = { ...symptoms, age: Number(symptoms.age) };
      const numericWearable = Object.fromEntries(
        Object.entries(wearable).map(([k, v]) => [k, Number(v)])
      );
      const result = await assessmentService.create({ inputs, wearable: numericWearable });
      navigate(`/result/${result._id}`);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="stagger">
      <PageHeader
        title="Diabetes Assessment"
        subtitle="Answer the questions below to check your risk. It only takes a minute."
      />

      {error && <Alert severity="error" className="mb-4">{error}</Alert>}

      {/* Personal details */}
      <Card className="p-6 mb-6">
        <SectionTitle icon={User} title="Personal Details" />
        <div className="grid sm:grid-cols-2 gap-6 mt-4">
          <div>
            <label className="block text-sm mb-2" style={{ color: "var(--c-text-muted)" }}>Age</label>
            <TextField
              type="number" fullWidth placeholder="e.g. 45"
              value={symptoms.age}
              onChange={(e) => setSymptom("age", e.target.value)}
              inputProps={{ min: 1, max: 120 }}
            />
          </div>
          <div>
            <label className="block text-sm mb-2" style={{ color: "var(--c-text-muted)" }}>Gender</label>
            <ChoiceToggle options={GENDER} value={symptoms.gender} onChange={(v) => setSymptom("gender", v)} />
          </div>
        </div>
      </Card>

      {/* Symptoms */}
      <Card className="p-6 mb-6">
        <SectionTitle icon={Stethoscope} title="Symptoms" hint="Select Yes or No for each." />
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mt-4">
          {SYMPTOM_FIELDS.filter((f) => f.type === "boolean").map((f) => (
            <div key={f.key} className="flex items-center justify-between gap-4 py-1">
              <span className="text-sm" style={{ color: "var(--c-text)" }}>{f.label}</span>
              <ChoiceToggle options={YES_NO} value={symptoms[f.key]} onChange={(v) => setSymptom(f.key, v)} />
            </div>
          ))}
        </div>
      </Card>

      {/* Wearable data */}
      <Card className="p-6 mb-6">
        <SectionTitle
          icon={Watch}
          title="Wearable Data"
          hint={
            user?.wearable?.connected
              ? `Auto-filled from ${providerLabel(user.wearable.provider)} - edit if needed.`
              : "Enter manually or connect a device from the dashboard."
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {WEARABLE_FIELDS.map((f) => (
            <div key={f.key}>
              <label className="block text-sm mb-2" style={{ color: "var(--c-text-muted)" }}>{f.label}</label>
              <TextField
                type="number" fullWidth
                value={wearable[f.key]}
                onChange={(e) => setWearableValue(f.key, e.target.value)}
                InputProps={{ endAdornment: <span className="text-xs whitespace-nowrap" style={{ color: "var(--c-text-muted)" }}>{f.unit}</span> }}
                inputProps={{ min: 0, step: f.key === "sleepHours" ? 0.25 : 1 }}
              />
            </div>
          ))}
        </div>
      </Card>

      <div className="flex items-center gap-3 mb-4 text-sm" style={{ color: "var(--c-text-muted)" }}>
        <Info size={16} /> This tool is for awareness only and does not replace professional medical advice.
      </div>

      <GradientButton type="submit" disabled={submitting} sx={{ py: 1.3, px: 4 }}>
        {submitting ? "Analysing..." : "Get My Result"}
      </GradientButton>
    </form>
  );
}

function SectionTitle({ icon: Icon, title, hint }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl" style={{ background: "var(--gradient-brand-soft)", color: "var(--c-primary)" }}>
        <Icon size={20} />
      </div>
      <div>
        <h3 className="font-semibold">{title}</h3>
        {hint && <p className="text-xs" style={{ color: "var(--c-text-muted)" }}>{hint}</p>}
      </div>
    </div>
  );
}
