
const express = require("express");
const router = express.Router();

const {
  getProfile,
  updateProfile
} = require("../controllers/profileController");

// Import existing authentication middleware
const { protect } = require("../middleware/auth");

// Get student profile
router.get("/", protect, getProfile);

// Update student profile
router.put("/", protect, updateProfile);

module.exports = router;
