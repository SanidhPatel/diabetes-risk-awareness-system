const asyncHandler = require("../utils/asyncHandler");
const { getWearableData, isSupported } = require("../services/wearableService");

// POST /api/wearable/connect  — connect a chosen device (simulated).
// Body: { provider: "fitbit" | "apple" | "garmin" | ... }
const connect = asyncHandler(async (req, res) => {
  const provider = req.body.provider || "other";
  if (!isSupported(provider)) {
    return res.status(400).json({ error: "Unsupported device provider" });
  }

  req.user.wearable = { connected: true, provider, connectedAt: new Date() };
  await req.user.save();
  res.json({ connected: true, provider, data: getWearableData(provider) });
});

// POST /api/wearable/disconnect
const disconnect = asyncHandler(async (req, res) => {
  req.user.wearable = { connected: false };
  await req.user.save();
  res.json({ connected: false });
});

// GET /api/wearable/data — latest metrics for the connected device.
const getData = asyncHandler(async (req, res) => {
  const wearable = req.user.wearable;
  if (!wearable?.connected) {
    return res.status(400).json({ error: "No wearable device is connected" });
  }
  res.json({ connected: true, provider: wearable.provider, data: getWearableData(wearable.provider) });
});

module.exports = { connect, disconnect, getData };
