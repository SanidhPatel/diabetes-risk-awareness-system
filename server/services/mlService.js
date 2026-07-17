const axios = require("axios");

// Talks to the Python (Flask) model API.
const ML_API_URL = process.env.ML_API_URL || "http://localhost:5001";

// The 15 features the model expects (must match ml-model/config.py).
const FEATURE_KEYS = [
  "age", "gender", "polyuria", "polydipsia", "sudden_weight_loss",
  "weakness", "polyphagia", "visual_blurring", "itching", "irritability",
  "delayed_healing", "partial_paresis", "muscle_stiffness", "alopecia", "obesity",
];

// Send the assessment answers to the model and return its prediction.
async function getPrediction(inputs) {
  const payload = {};
  FEATURE_KEYS.forEach((key) => (payload[key] = inputs[key]));

  const { data } = await axios.post(`${ML_API_URL}/predict`, payload, {
    timeout: 8000,
  });
  return data; // { risk, riskLevel, confidence, model }
}

module.exports = { getPrediction, FEATURE_KEYS };
