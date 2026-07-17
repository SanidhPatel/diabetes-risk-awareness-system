const express = require("express");
const { connect, disconnect, getData } = require("../controllers/wearableController");
const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/connect", connect);
router.post("/disconnect", disconnect);
router.get("/data", getData);

// List the devices the user can choose from.
router.get("/providers", (req, res) => {
  const { SUPPORTED_PROVIDERS } = require("../services/wearableService");
  res.json(SUPPORTED_PROVIDERS);
});

module.exports = router;
