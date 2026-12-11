
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");

const {
  uploadResume,
  viewResume,
  downloadResume
} = require("../controllers/resumeController");

// Upload resume
router.post(
  "/upload",
  protect,
  upload.single("resume"),
  uploadResume
);

// View resume
router.get(
  "/view",
  protect,
  viewResume
);

// Download resume
router.get(
  "/download",
  protect,
  downloadResume
);

module.exports = router;
