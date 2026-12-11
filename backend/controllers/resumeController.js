
const User = require("../models/User");
const path = require("path");
const fs = require("fs");

// Upload Student Resume
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please select a PDF resume."
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      fs.unlinkSync(req.file.path);

      return res.status(404).json({
        message: "Student not found."
      });
    }

    // Delete previous resume
    if (user.resume) {
      const oldResumePath = path.join(
        __dirname,
        "../uploads/resumes",
        path.basename(user.resume)
      );

      if (fs.existsSync(oldResumePath)) {
        fs.unlinkSync(oldResumePath);
      }
    }

    // Save new resume details
    user.resume = req.file.filename;
    user.resumeFileName = req.file.originalname;

    await user.save();

    res.status(200).json({
      message: "Resume uploaded successfully!",
      resume: user.resume,
      resumeFileName: user.resumeFileName
    });

  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      message: error.message
    });
  }
};


// Helper: Find logged-in student's resume
const getStudentResume = async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    res.status(404).json({
      message: "Student not found."
    });
    return null;
  }

  if (!user.resume) {
    res.status(404).json({
      message: "No resume uploaded yet."
    });
    return null;
  }

  const resumePath = path.join(
    __dirname,
    "../uploads/resumes",
    path.basename(user.resume)
  );

  if (!fs.existsSync(resumePath)) {
    res.status(404).json({
      message: "Resume file not found on server."
    });
    return null;
  }

  return { user, resumePath };
};


// View Student Resume
exports.viewResume = async (req, res) => {
  try {
    const result = await getStudentResume(req, res);

    if (!result) return;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "inline");

    res.sendFile(result.resumePath);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Download Student Resume
exports.downloadResume = async (req, res) => {
  try {
    const result = await getStudentResume(req, res);

    if (!result) return;

    res.download(
      result.resumePath,
      result.user.resumeFileName || "resume.pdf"
    );

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
