const Assessment = require("../models/Assessment");
const asyncHandler = require("../utils/asyncHandler");
const { getPrediction, FEATURE_KEYS } = require("../services/mlService");
const { calculateAwareness } = require("../services/awarenessService");

// POST /api/assessments  - run a new assessment and save it.
const createAssessment = asyncHandler(async (req, res) => {
  const { inputs = {}, wearable = {} } = req.body;

  // Basic validation: all model features must be present.
  const missing = FEATURE_KEYS.filter((key) => inputs[key] === undefined || inputs[key] === "");
  if (missing.length) {
    return res.status(400).json({ error: "Missing assessment fields", fields: missing });
  }

  // 1. Machine learning prediction (Python model).
  const prediction = await getPrediction(inputs);

  // 2. Awareness score + recommendations from wearable data.
  const { score, recommendations } = calculateAwareness(wearable, prediction.riskLevel);

  // 3. Save everything.
  const assessment = await Assessment.create({
    user: req.user._id,
    inputs,
    wearable,
    prediction,
    awarenessScore: score,
    recommendations,
  });

  res.status(201).json(assessment);
});

// GET /api/assessments - history for the logged-in user (newest first).
const getAssessments = asyncHandler(async (req, res) => {
  const assessments = await Assessment.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(assessments);
});

// GET /api/assessments/:id
const getAssessment = asyncHandler(async (req, res) => {
  const assessment = await Assessment.findOne({ _id: req.params.id, user: req.user._id });
  if (!assessment) return res.status(404).json({ error: "Assessment not found" });
  res.json(assessment);
});

// DELETE /api/assessments/:id
const deleteAssessment = asyncHandler(async (req, res) => {
  const assessment = await Assessment.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!assessment) return res.status(404).json({ error: "Assessment not found" });
  res.json({ success: true });
});

module.exports = { createAssessment, getAssessments, getAssessment, deleteAssessment };
