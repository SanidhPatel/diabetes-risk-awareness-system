const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },

    // Connected wearable device (any provider — see wearableService)
    wearable: {
      connected: { type: Boolean, default: false },
      provider: { type: String }, // "fitbit" | "apple" | "garmin" | ...
      connectedAt: { type: Date },
    },
  },
  { timestamps: true }
);

// Hash the password automatically before saving.
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// Helper to check a login attempt.
userSchema.methods.matchPassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

// Never send the password to the client.
userSchema.methods.toSafeObject = function () {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    wearable: this.wearable,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model("User", userSchema);
