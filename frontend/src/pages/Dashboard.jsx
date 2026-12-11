
import { useEffect, useState } from "react";

import {
  Briefcase,
  FileText,
  Users,
  TrendingUp,
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
  MapPin,
  IndianRupee,
  UploadCloud,
  FileUp,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { getJobs } from "../services/jobService";
import API from "../services/api";

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Resume states
  const [resume, setResume] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [resumeMessage, setResumeMessage] = useState("");
  const [resumeError, setResumeError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchJobs = async () => {
      try {
        const data = await getJobs();

        if (isMounted) {
          setJobs(data);
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
            "Unable to load jobs. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchJobs();

    return () => {
      isMounted = false;
    };
  }, []);

  // Handle resume selection
  const handleResumeChange = (e) => {
    const file = e.target.files[0];

    setResumeMessage("");
    setResumeError("");

    if (!file) return;

    if (file.type !== "application/pdf") {
      setResumeError("Please select a PDF file only.");
      setResume(null);
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setResumeError("Resume size must not exceed 5 MB.");
      setResume(null);
      e.target.value = "";
      return;
    }

    setResume(file);
  };

  // Upload resume to backend
  const handleResumeUpload = async (e) => {
    e.preventDefault();

    if (!resume) {
      setResumeError("Please select a resume first.");
      return;
    }

    try {
      setUploading(true);
      setResumeError("");
      setResumeMessage("");

      const formData = new FormData();
      formData.append("resume", resume);

      const response = await API.post(
        "/resume/upload",
        formData
      );

      setResumeMessage(
        response.data.message || "Resume uploaded successfully!"
      );

      setResume(null);

      e.target.reset();

    } catch (err) {
      setResumeError(
        err.response?.data?.message ||
        "Resume upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  const stats = [
    {
      title: "Available Jobs",
      value: jobs.length,
      icon: Briefcase,
    },
    {
      title: "Applications",
      value: "—",
      icon: FileText,
    },
    {
      title: "Companies",
      value: new Set(jobs.map((job) => job.company)).size,
      icon: Users,
    },
    {
      title: "Placement Progress",
      value: "Getting started",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">

        {/* Welcome Banner */}
        <div className="welcome-banner">
          <div>
            <span className="eyebrow">STUDENT PORTAL</span>

            <h1>Welcome to PlaceMent!</h1>

            <p>
              Your journey towards your dream career starts here.
            </p>
          </div>

          <GraduationIllustration />
        </div>

        {/* Statistics */}
        <div className="stats-grid">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div className="stat-card" key={item.title}>
                <div className="stat-icon">
                  <Icon size={25} />
                </div>

                <p>{item.title}</p>

                <h2>{item.value}</h2>
              </div>
            );
          })}
        </div>

        {/* Resume Upload Section */}
        <div className="section-heading">
          <div>
            <h2>My Resume</h2>

            <p>
              Upload your latest resume to prepare for placements.
            </p>
          </div>
        </div>

        <div className="tip-card">
          <UploadCloud size={32} />

          <div style={{ width: "100%" }}>
            <h3>Upload Your Resume</h3>

            <p>
              Select your latest resume in PDF format.
              Maximum file size: 5 MB.
            </p>

            <form onSubmit={handleResumeUpload}>
              <div style={{ marginTop: "16px" }}>
                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleResumeChange}
                  style={{
                    display: "block",
                    marginBottom: "12px",
                    maxWidth: "100%",
                  }}
                />

                {resume && (
                  <p>
                    <FileText size={16} />
                    {" "}{resume.name}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!resume || uploading}
                  style={{
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "8px",
                    background: "#2563eb",
                    color: "white",
                    cursor: uploading ? "not-allowed" : "pointer",
                    opacity: !resume || uploading ? 0.6 : 1,
                  }}
                >
                  <FileUp
                    size={17}
                    style={{
                      display: "inline",
                      verticalAlign: "middle",
                      marginRight: "7px",
                    }}
                  />

                  {uploading ? "Uploading..." : "Upload Resume"}
                </button>

                {resumeMessage && (
                  <p style={{ color: "green", marginTop: "12px" }}>
                    <CheckCircle
                      size={17}
                      style={{
                        display: "inline",
                        verticalAlign: "middle",
                      }}
                    />
                    {" "}{resumeMessage}
                  </p>
                )}

                {resumeError && (
                  <p style={{ color: "red", marginTop: "12px" }}>
                    <AlertCircle
                      size={17}
                      style={{
                        display: "inline",
                        verticalAlign: "middle",
                      }}
                    />
                    {" "}{resumeError}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Latest Jobs */}
        <div className="section-heading">
          <div>
            <h2>Latest Opportunities</h2>

            <p>
              Explore recently added placement opportunities.
            </p>
          </div>

          <a href="/jobs">
            View all jobs <ArrowUpRight size={16} />
          </a>
        </div>

        {loading ? (
          <div className="empty-state">
            <p>Loading jobs from MongoDB...</p>
          </div>
        ) : error ? (
          <div className="empty-state">
            <h3>Unable to load opportunities</h3>
            <p>{error}</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <Briefcase size={38} />

            <h3>No jobs available yet</h3>

            <p>
              New opportunities will appear here when added.
            </p>
          </div>
        ) : (
          <div className="job-grid">
            {jobs.slice(0, 3).map((job) => (
              <div className="job-card" key={job._id}>

                <span className="job-tag">
                  Opportunity
                </span>

                <h3>{job.role}</h3>

                <p className="company-name">
                  {job.company}
                </p>

                <p>
                  <MapPin size={15} />
                  {" "}{job.location || "Location not specified"}
                </p>

                <p>{job.description}</p>

                <p>
                  <IndianRupee size={15} />
                  {" "}{job.salary || "Not disclosed"}
                </p>

                {job.requiredSkills?.length > 0 && (
                  <p>
                    Skills: {job.requiredSkills.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Preparation Tip */}
        <div className="tip-card">
          <CalendarDays size={25} />

          <div>
            <h3>Placement preparation tip</h3>

            <p>
              Practice aptitude questions and update your resume regularly.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
};

const GraduationIllustration = () => (
  <div className="welcome-art">
    <GraduationCap size={90} />
  </div>
);

export default Dashboard;
