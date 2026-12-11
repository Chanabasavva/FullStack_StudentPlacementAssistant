
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true
    },
    role: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    location: {
      type: String,
      default: "Not specified"
    },
    salary: {
      type: String,
      default: "Not disclosed"
    },
    type: {
      type: String,
      enum: ["Full Time", "Internship"],
      default: "Full Time"
    },
    requiredSkills: {
      type: [String],
      default: []
    },
    minimumCGPA: {
      type: Number,
      default: 0
    },
    deadline: {
      type: Date
    },

    // Company application website
    applicationLink: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: function (value) {
          if (!value) return true;

          try {
            const url = new URL(value);
            return ["http:", "https:"].includes(url.protocol);
          } catch {
            return false;
          }
        },
        message: "Please enter a valid HTTP or HTTPS application URL."
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
