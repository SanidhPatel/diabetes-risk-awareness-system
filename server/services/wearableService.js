/**
 * Wearable / smartwatch integration (provider-agnostic).
 *
 * The app can connect to ANY smart device — Fitbit, Apple Watch, Garmin,
 * Samsung, Google Fit, etc. Each real provider has its own OAuth flow and
 * endpoints, but they all expose the same core metrics we need
 * (steps, sleep, heart rate, active minutes).
 *
 * To keep the project runnable without provider credentials, this service
 * returns simulated data for whichever provider the user picked. To go live,
 * add a real fetcher per provider in PROVIDER_FETCHERS below.
 */

// Devices the user can choose from. `id` is stored on the user.
const SUPPORTED_PROVIDERS = [
  { id: "fitbit", label: "Fitbit" },
  { id: "apple", label: "Apple Watch" },
  { id: "garmin", label: "Garmin" },
  { id: "samsung", label: "Samsung Galaxy Watch" },
  { id: "google_fit", label: "Google Fit" },
  { id: "other", label: "Other device" },
];

const isSupported = (id) => SUPPORTED_PROVIDERS.some((p) => p.id === id);

// Pick a random number between min and max, rounded to `step`.
function randomIn(min, max, step = 1) {
  const value = min + Math.random() * (max - min);
  return Math.round(value / step) * step;
}

/**
 * Return one day of realistic-looking metrics from the wearable.
 * Values vary on each call so the awareness score changes naturally.
 * `provider` is accepted so real integrations can branch per device later.
 */
function getWearableData(provider = "other") {
  // Real integration point: swap this for a per-provider API call, e.g.
  //   if (provider === "fitbit") return fetchFromFitbit(accessToken);
  return {
    steps: randomIn(2000, 12000, 50), // daily step count
    sleepHours: randomIn(4.5, 8.5, 0.25), // hours of sleep
    heartRate: randomIn(58, 95), // average bpm
    activeMinutes: randomIn(10, 60), // active minutes
  };
}

module.exports = { getWearableData, SUPPORTED_PROVIDERS, isSupported };
