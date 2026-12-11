
const User = require("../models/User");

// Get student profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "Student profile not found"
      });
    }

    res.status(200).json({
      message: "Profile fetched successfully",
      user
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching profile",
      error: error.message
    });
  }
};

// Update student profile
const updateProfile = async (req, res) => {
  try {
    const {
      name,
      phone,
      college,
      department,
      course,
      graduationYear,
      cgpa,
      skills
    } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (college !== undefined) user.college = college;
    if (department !== undefined) user.department = department;
    if (course !== undefined) user.course = course;
    if (graduationYear !== undefined) {
      user.graduationYear = graduationYear;
    }
    if (cgpa !== undefined) user.cgpa = cgpa;
    if (skills !== undefined) user.skills = skills;

    await user.save();

    const updatedUser = await User.findById(user._id).select("-password");

    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating profile",
      error: error.message
    });
  }
};

module.exports = {
  getProfile,
  updateProfile
};
