const express = require("express");
const {
  createAssessment,
  getAssessments,
  getAssessment,
  deleteAssessment,
} = require("../controllers/assessmentController");
const protect = require("../middleware/auth");

const router = express.Router();

// All assessment routes require a logged-in user.
router.use(protect);

router.route("/").post(createAssessment).get(getAssessments);
router.route("/:id").get(getAssessment).delete(deleteAssessment);

module.exports = router;
