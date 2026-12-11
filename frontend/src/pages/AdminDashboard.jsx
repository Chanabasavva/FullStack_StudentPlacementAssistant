
import { useState, useEffect } from "react";

import {
  Briefcase,
  PlusCircle,
  Trash2,
  MapPin,
  Building2,
  IndianRupee,
  GraduationCap,
  CalendarDays,
  Code,
  ExternalLink,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { getJobs, addJob, deleteJob } from "../services/jobService";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  title: "",
  company: "",
  location: "",
  description: "",
  package: "",
  type: "Full Time",
  requiredSkills: "",
  minimumCGPA: "",
  deadline: "",
  applicationLink: "",
};

const AdminDashboard = () => {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [form, setForm] = useState(initialForm);

  // Fetch jobs
  const fetchJobs = async () => {
    try {
      setError("");

      const data = await getJobs();
      setJobs(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load jobs. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Add new job
  const handleAddJob = async (e) => {
    e.preventDefault();

    if (user?.role !== "admin") {
      setError("Only administrators can add jobs.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login again.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setMessage("");

      const jobData = {
        company: form.company.trim(),
        role: form.title.trim(),
        description: form.description.trim(),
        location: form.location.trim(),
        salary: form.package.trim(),
        type: form.type,

        requiredSkills: form.requiredSkills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),

        minimumCGPA: Number(form.minimumCGPA),

        deadline: form.deadline || undefined,

        // Company application website
        applicationLink: form.applicationLink.trim(),
      };

      await addJob(jobData, token);

      await fetchJobs();

      setForm(initialForm);
      setMessage("Job added successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to add job. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Delete job
  const handleDeleteJob = async (id) => {
    if (user?.role !== "admin") {
      setError("Only administrators can delete jobs.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login again.");
      return;
    }

    try {
      setDeletingId(id);
      setError("");
      setMessage("");

      await deleteJob(id, token);

      await fetchJobs();

      setMessage("Job deleted successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to delete job. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">

        {/* Admin Welcome */}
        <div className="admin-welcome">
          <div>
            <span>ADMINISTRATION</span>
            <h1>Admin Dashboard</h1>
            <p>
              Manage your student placement opportunities.
            </p>
          </div>

          <Briefcase size={55} />
        </div>

        {/* Statistics */}
        <div className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon">
              <Briefcase />
            </div>

            <p>Total Job Opportunities</p>
            <h2>{jobs.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Building2 />
            </div>

            <p>Companies</p>
            <h2>
              {new Set(jobs.map((job) => job.company)).size}
            </h2>
          </div>

        </div>

        {/* Messages */}
        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Add Job Form */}
        <div className="admin-form-card">

          <h2>
            <PlusCircle color="#6655d8" />
            Add New Job
          </h2>

          <form onSubmit={handleAddJob} className="admin-form">

            <input
              name="title"
              placeholder="Job Title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <input
              name="company"
              placeholder="Company Name"
              value={form.company}
              onChange={handleChange}
              required
            />

            <input
              name="location"
              placeholder="Job Location"
              value={form.location}
              onChange={handleChange}
              required
            />

            <input
              name="package"
              placeholder="Salary Package (Example: 5 LPA)"
              value={form.package}
              onChange={handleChange}
              required
            />

            {/* Job Type */}
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
            >
              <option value="Full Time">Full Time</option>
              <option value="Internship">Internship</option>
            </select>

            {/* Job Description */}
            <textarea
              name="description"
              placeholder="Job Description"
              value={form.description}
              onChange={handleChange}
              required
            />

            {/* Required Skills */}
            <label>
              <Code size={17} />
              Required Skills
            </label>

            <input
              type="text"
              name="requiredSkills"
              placeholder="Example: Java, React, MongoDB"
              value={form.requiredSkills}
              onChange={handleChange}
              required
            />

            {/* Company Application Website */}
            <label>
              <ExternalLink size={17} />
              Company Application Website
            </label>

            <input
              type="url"
              name="applicationLink"
              placeholder="https://www.company.com/careers"
              value={form.applicationLink}
              onChange={handleChange}
            />

            {/* Minimum CGPA */}
            <label>
              <GraduationCap size={17} />
              Minimum CGPA
            </label>

            <input
              type="number"
              name="minimumCGPA"
              placeholder="Example: 6.5"
              value={form.minimumCGPA}
              onChange={handleChange}
              min="0"
              max="10"
              step="0.1"
              required
            />

            {/* Application Deadline */}
            <label>
              <CalendarDays size={17} />
              Application Deadline
            </label>

            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              required
            />

            {/* Submit */}
            <button
              type="submit"
              className="primary-btn"
              disabled={submitting}
            >
              <PlusCircle size={18} />

              {submitting
                ? "Adding Job..."
                : "Add Job Opportunity"}
            </button>

          </form>
        </div>

        {/* Manage Jobs */}
        <div className="admin-list-section">

          <h2>
            Manage Job Opportunities ({jobs.length})
          </h2>

          {loading ? (
            <p>Loading jobs...</p>
          ) : jobs.length === 0 ? (

            <div className="empty-state">
              <Briefcase size={40} />
              <h3>No jobs added yet</h3>
            </div>

          ) : (

            jobs.map((job) => (

              <div className="admin-job-row" key={job._id}>

                <div className="admin-job-info">

                  <h3>{job.role}</h3>

                  <p>
                    <Building2 size={15} />
                    {job.company}
                  </p>

                  <p>
                    <MapPin size={15} />
                    {job.location}
                  </p>

                  <p>
                    <IndianRupee size={15} />
                    {job.salary}
                  </p>

                  <p>
                    <Briefcase size={15} />
                    {job.type || "Full Time"}
                  </p>

                  <p>
                    <Code size={15} />
                    {(job.requiredSkills || []).join(", ") || "Not specified"}
                  </p>

                  <p>
                    <GraduationCap size={15} />
                    Minimum CGPA: {job.minimumCGPA ?? 0}
                  </p>

                  <p>
                    <CalendarDays size={15} />
                    Deadline: {job.deadline
                      ? new Date(job.deadline).toLocaleDateString()
                      : "Not specified"}
                  </p>

                  {job.applicationLink && (
                    <p>
                      <ExternalLink size={15} />
                      <a
                        href={job.applicationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Application Website
                      </a>
                    </p>
                  )}

                </div>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDeleteJob(job._id)}
                  disabled={deletingId === job._id}
                >
                  <Trash2 size={18} />

                  {deletingId === job._id
                    ? "Deleting..."
                    : "Delete"}
                </button>

              </div>

            ))

          )}

        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;
