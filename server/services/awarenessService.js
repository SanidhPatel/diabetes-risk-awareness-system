/**
 * Turns wearable metrics (+ the ML risk level) into a 0-100 awareness score
 * and a list of personalised lifestyle recommendations.
 *
 * The machine learning prediction itself is never changed here - this only
 * adds lifestyle awareness on top of it.
 */

const clamp = (n, min = 0, max = 100) => Math.max(min, Math.min(max, n));

// Healthy targets used for scoring.
const TARGETS = {
  steps: 8000,
  sleepHours: 7.5,
  activeMinutes: 30,
  restingHeartRate: 80,
};

function calculateAwareness(wearable, riskLevel) {
  const { steps = 0, sleepHours = 0, heartRate = 0, activeMinutes = 0 } = wearable;

  // Each sub-score is 0-100.
  const stepsScore = clamp((steps / TARGETS.steps) * 100);
  const sleepScore = clamp(100 - Math.abs(sleepHours - TARGETS.sleepHours) * 20);
  const activeScore = clamp((activeMinutes / TARGETS.activeMinutes) * 100);
  const heartScore = clamp(100 - Math.max(0, heartRate - TARGETS.restingHeartRate) * 3);

  // Weighted overall score.
  const score = Math.round(
    stepsScore * 0.3 + sleepScore * 0.3 + activeScore * 0.25 + heartScore * 0.15
  );

  return { score, recommendations: buildRecommendations(wearable, riskLevel) };
}

function buildRecommendations({ steps, sleepHours, activeMinutes }, riskLevel) {
  const tips = [];

  if (steps < TARGETS.steps) {
    tips.push(`Increase daily walking to at least ${TARGETS.steps.toLocaleString()} steps.`);
  }
  if (sleepHours < 7 || sleepHours > 8) {
    tips.push("Aim for 7-8 hours of sleep each night.");
  }
  if (activeMinutes < TARGETS.activeMinutes) {
    tips.push("Maintain regular physical activity (30+ active minutes a day).");
  }

  // Health advice - stronger wording when the model flags high risk.
  if (riskLevel === "High") {
    tips.push("Monitor your blood glucose if advised by a healthcare professional.");
    tips.push("Consult a healthcare professional for further assessment.");
  } else {
    tips.push("Keep up your healthy habits and reassess periodically.");
  }

  return tips;
}

module.exports = { calculateAwareness };
