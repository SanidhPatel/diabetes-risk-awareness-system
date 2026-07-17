/**
 * Assessment field definitions - used to build the assessment form
 * and to render saved answers. Keys match the ML model features
 * (server/services/mlService.js and ml-model/config.py).
 */

// 15 symptom / profile inputs from the UCI dataset.
export const SYMPTOM_FIELDS = [
  { key: "age", label: "Age", type: "number" },
  { key: "gender", label: "Gender", type: "gender" },
  { key: "polyuria", label: "Polyuria (excessive urination)", type: "boolean" },
  { key: "polydipsia", label: "Polydipsia (excessive thirst)", type: "boolean" },
  { key: "sudden_weight_loss", label: "Sudden weight loss", type: "boolean" },
  { key: "weakness", label: "Weakness", type: "boolean" },
  { key: "polyphagia", label: "Polyphagia (excessive hunger)", type: "boolean" },
  { key: "visual_blurring", label: "Visual blurring", type: "boolean" },
  { key: "itching", label: "Itching", type: "boolean" },
  { key: "irritability", label: "Irritability", type: "boolean" },
  { key: "delayed_healing", label: "Delayed healing", type: "boolean" },
  { key: "partial_paresis", label: "Partial paresis (muscle weakness)", type: "boolean" },
  { key: "muscle_stiffness", label: "Muscle stiffness", type: "boolean" },
  { key: "alopecia", label: "Alopecia (hair loss)", type: "boolean" },
  { key: "obesity", label: "Obesity", type: "boolean" },
];

// Wearable inputs (auto-filled from the connected device, editable by the user).
export const WEARABLE_FIELDS = [
  { key: "steps", label: "Daily steps", unit: "steps" },
  { key: "sleepHours", label: "Sleep duration", unit: "hours" },
  { key: "heartRate", label: "Average heart rate", unit: "bpm" },
  { key: "activeMinutes", label: "Active minutes", unit: "min" },
];

// Sensible starting values for the form.
export const DEFAULT_WEARABLE = { steps: 5000, sleepHours: 7, heartRate: 72, activeMinutes: 30 };

// Smart devices the user can connect (must match the server's list).
export const WEARABLE_PROVIDERS = [
  { id: "fitbit", label: "Fitbit" },
  { id: "apple", label: "Apple Watch" },
  { id: "garmin", label: "Garmin" },
  { id: "samsung", label: "Samsung Galaxy Watch" },
  { id: "google_fit", label: "Google Fit" },
  { id: "other", label: "Other device" },
];

// Look up a provider's friendly label from its id.
export const providerLabel = (id) =>
  WEARABLE_PROVIDERS.find((p) => p.id === id)?.label || "Wearable device";
