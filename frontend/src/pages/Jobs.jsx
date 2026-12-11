
import { useEffect, useState } from "react";

import {
  Briefcase,
  MapPin,
  Search,
  Building2,
  IndianRupee,
  GraduationCap,
  CalendarDays,
  ExternalLink,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { getJobs } from "../services/jobService";

// Company career websites
const companyCareersLinks = {
  cognizant: "https://careers.cognizant.com/",
  microsoft: "https://careers.microsoft.com/",
  infosys: "https://www.infosys.com/careers/",
  tcs: "https://www.tcs.com/careers",
  wipro: "https://careers.wipro.com/",
};

// Validate application URLs
const getApplicationUrl = (link, company) => {
  const isValidUrl = (value) => {
    if (!value || typeof value !== "string") {
      return null;
    }

    try {
      const url = new URL(value);

      if (
        url.protocol === "http:" ||
        url.protocol === "https:"
      ) {
        return url.href;
      }

      return null;
    } catch {
      return null;
    }
  };

  // First priority: Job-specific application link
  const jobLink = isValidUrl(link);

  if (jobLink) {
    return jobLink;
  }

  // Second priority: Official company careers website
  const companyName = company?.trim().toLowerCase();

  return companyCareersLinks[companyName] || null;
};

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch jobs from MongoDB
  useEffect(() => {
    let isMounted = true;

    const fetchJobs = async () => {
      try {
        const data = await getJobs();

        if (isMounted) {
          setJobs(Array.isArray(data) ? data : []);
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

  // Generate location options
  const locations = [
    "All",
    ...new Set(
      jobs.map((job) => job.location).filter(Boolean)
    ),
  ];

  // Search and filter jobs
  const filteredJobs = jobs.filter((job) => {
    const searchContent = [
      job.role,
      job.company,
      job.location,
      job.description,
      job.salary,
      job.type,
      ...(Array.isArray(job.requiredSkills)
        ? job.requiredSkills
        : []),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchContent.includes(
      search.toLowerCase()
    );

    const matchesLocation =
      selectedLocation === "All" ||
      job.location === selectedLocation;

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">

        {/* Page Heading */}
        <h1>Explore Job Opportunities</h1>

        <p className="page-description">
          Discover companies and find your dream job.
        </p>

        {/* Search */}
        <div className="job-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search job title, company, skills or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Location Filter */}
        <div className="filter-buttons">
          {locations.map((location) => (
            <button
              key={location}
              className={
                selectedLocation === location
                  ? "filter-active"
                  : ""
              }
              onClick={() => setSelectedLocation(location)}
            >
              {location}
            </button>
          ))}
        </div>

        {/* Jobs Count */}
        <h2 className="jobs-count">
          Available Jobs ({filteredJobs.length})
        </h2>

        {/* Loading */}
        {loading && (
          <div className="empty-state">
            <p>Loading jobs from MongoDB...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="empty-state">
            <h3>Unable to load jobs</h3>
            <p>{error}</p>
          </div>
        )}

        {/* Job Cards */}
        {!loading && !error && filteredJobs.length > 0 && (
          <div className="job-grid">

            {filteredJobs.map((job) => {
              const applicationUrl = getApplicationUrl(
                job.applicationLink,
                job.company
              );

              return (
                <div className="job-card" key={job._id}>

                  {/* Job Icon */}
                  <div className="stat-icon">
                    <Briefcase size={25} />
                  </div>

                  {/* Job Type */}
                  <span className="job-tag">
                    {job.type || "Job Type Not Specified"}
                  </span>

                  {/* Job Role */}
                  <h3>{job.role}</h3>

                  {/* Company */}
                  <p className="company-name">
                    <Building2 size={16} />

                    {applicationUrl ? (
                      <a
                        href={applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="company-link"
                      >
                        {job.company}
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span>{job.company}</span>
                    )}
                  </p>

                  {/* Location */}
                  <p>
                    <MapPin size={16} />
                    {" "}
                    {job.location || "Location not specified"}
                  </p>

                  {/* Description */}
                  <p>
                    {job.description ||
                      "No description available."}
                  </p>

                  {/* Salary */}
                  <div className="job-footer">
                    <strong>
                      <IndianRupee size={15} />
                      {" "}
                      {job.salary || "Not disclosed"}
                    </strong>
                  </div>

                  {/* Required Skills */}
                  <div className="job-skills">
                    <strong>Required Skills:</strong>

                    <p>
                      {Array.isArray(job.requiredSkills) &&
                      job.requiredSkills.length > 0
                        ? job.requiredSkills.join(", ")
                        : "Not specified"}
                    </p>
                  </div>

                  {/* Minimum CGPA */}
                  <div className="job-eligibility">
                    <GraduationCap size={17} />

                    Minimum CGPA:{" "}
                    {job.minimumCGPA > 0
                      ? job.minimumCGPA
                      : "Not specified"}
                  </div>

                  {/* Application Deadline */}
                  <div className="job-eligibility">
                    <CalendarDays size={17} />

                    Application Deadline:{" "}
                    {job.deadline
                      ? new Date(
                          job.deadline
                        ).toLocaleDateString()
                      : "Not specified"}
                  </div>

                  {/* Apply Now Button */}
                  <div className="job-apply-section">

                    {applicationUrl ? (
                      <a
                        href={applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="apply-btn"
                      >
                        <span>Apply Now</span>
                        <ExternalLink size={17} />
                      </a>
                    ) : (
                      <span className="apply-btn-disabled">
                        Application Link Unavailable
                      </span>
                    )}

                  </div>

                </div>
              );
            })}

          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredJobs.length === 0 && (
          <div className="empty-state">
            <Briefcase size={40} />

            <h3>No jobs found</h3>

            <p>
              Try searching for another job or location.
            </p>
          </div>
        )}

      </main>
    </div>
  );
};

export default Jobs;
