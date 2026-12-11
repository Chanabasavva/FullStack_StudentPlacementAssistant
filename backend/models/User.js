
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // Basic Information
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student"
    },

    // Personal Information
    phone: {
      type: String,
      default: ""
    },
    profilePhoto: {
      type: String,
      default: ""
    },

    // Academic Information
    college: {
      type: String,
      default: ""
    },
    department: {
      type: String,
      default: ""
    },
    course: {
      type: String,
      default: ""
    },
    graduationYear: {
      type: Number
    },
    cgpa: {
      type: Number,
      min: 0,
      max: 10
    },

    // Skills
    skills: {
      type: [String],
      default: []
    },

    // Resume Information
    resume: {
      type: String,
      default: ""
    },
    resumeFileName: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
