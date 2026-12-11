
const express = require("express");
const router = express.Router();

const {
  getJobs,
  addJob,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

const {
  protect,
  adminOnly
} = require("../middleware/auth");

// Get all jobs
router.get("/", getJobs);

// Add new job
router.post("/", protect, adminOnly, addJob);

// Update existing job
router.put("/:id", protect, adminOnly, updateJob);

// Delete job
router.delete("/:id", protect, adminOnly, deleteJob);

module.exports = router;
