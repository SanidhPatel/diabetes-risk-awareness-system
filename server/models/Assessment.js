const mongoose = require("mongoose");

// One saved diabetes assessment: the answers, the wearable data,
// the model prediction and the awareness result.
const assessmentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // Symptom / profile answers sent to the ML model
    inputs: { type: Object, required: true },

    // Wearable device metrics used for the awareness score
    wearable: {
      provider: String, // which device the data came from
      steps: Number,
      sleepHours: Number,
      heartRate: Number,
      activeMinutes: Number,
    },

    // Result from the Python model
    prediction: {
      risk: String, // "High Risk" | "Low Risk"
      riskLevel: String, // "High" | "Low"
      confidence: Number, // percentage
      model: String, // e.g. "Random Forest"
    },

    awarenessScore: Number, // 0 - 100
    recommendations: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assessment", assessmentSchema);
