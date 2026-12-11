
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

import {
  UserRound,
  Mail,
  Phone,
  GraduationCap,
  Building2,
  BookOpen,
  Calendar,
  Award,
  Plus,
  X,
  Save,
  Edit,
  Loader2,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

const Profile = () => {
  const { user } = useAuth();

  const isStudent = user?.role === "student";

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    department: "",
    course: "",
    graduationYear: "",
    cgpa: "",
    skills: [],
  });

  const [skillInput, setSkillInput] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${API_URL}/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = response.data.user;

        setProfile({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          college: data.college || "",
          department: data.department || "",
          course: data.course || "",
          graduationYear: data.graduationYear ?? "",
          cgpa: data.cgpa ?? "",
          skills: data.skills || [],
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add skill
  const addSkill = () => {
    const skill = skillInput.trim();

    if (
      skill &&
      !profile.skills.some(
        (item) =>
          item.toLowerCase() === skill.toLowerCase()
      )
    ) {
      setProfile((prev) => ({
        ...prev,
        skills: [...prev.skills, skill],
      }));
    }

    setSkillInput("");
  };

  // Remove skill
  const removeSkill = (skillToRemove) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter(
        (skill) => skill !== skillToRemove
      ),
    }));
  };

  // Save profile
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const token = localStorage.getItem("token");

      const payload = {
        name: profile.name,
        phone: profile.phone,
      };

      // Send academic details only for students
      if (isStudent) {
        payload.college = profile.college;
        payload.department = profile.department;
        payload.course = profile.course;

        payload.graduationYear =
          profile.graduationYear !== ""
            ? Number(profile.graduationYear)
            : null;

        payload.cgpa =
          profile.cgpa !== ""
            ? Number(profile.cgpa)
            : null;

        payload.skills = profile.skills;
      }

      const response = await axios.put(
        `${API_URL}/profile`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = response.data.user;

      setProfile((prev) => ({
        ...prev,
        name: updatedUser.name || "",
        email: updatedUser.email || "",
        phone: updatedUser.phone || "",
        college: updatedUser.college || "",
        department: updatedUser.department || "",
        course: updatedUser.course || "",
        graduationYear:
          updatedUser.graduationYear ?? "",
        cgpa: updatedUser.cgpa ?? "",
        skills: updatedUser.skills || [],
      }));

      setEditing(false);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    window.location.reload();
  };

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:text-gray-600";

  // Reusable input field
  const renderField = (
    label,
    name,
    icon,
    type = "text"
  ) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>

      <div className="relative">
        <span className="absolute left-3 top-3 text-gray-400">
          {icon}
        </span>

        <input
          type={type}
          name={name}
          value={profile[name]}
          onChange={handleChange}
          disabled={!editing || name === "email"}
          className={`${inputClass} pl-10`}
        />
      </div>
    </div>
  );

  // Loading
  if (loading) {
    return (
      <div className="app-layout">
        <Navbar />

        <main className="main-content flex justify-center items-center">
          <Loader2 className="animate-spin" size={32} />
          <span className="ml-2">Loading profile...</span>
        </main>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content max-w-5xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              My Profile
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your personal information
              {isStudent && " and academic details"}.
            </p>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(true);
                setSuccess("");
                setError("");
              }}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700"
            >
              <Edit size={18} />
              Edit Profile
            </button>
          )}
        </div>

        {/* Messages */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
            {success}
          </div>
        )}

        <form onSubmit={handleSave}>

          {/* Profile Header */}
          <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
            <div className="flex items-center gap-5">

              <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-3xl font-bold">
                {profile.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-gray-800">
                  {profile.name || user?.name}
                </h2>

                <p className="text-gray-500">
                  {profile.email || user?.email}
                </p>

                <span className="inline-block mt-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm capitalize">
                  {user?.role || "User"}
                </span>
              </div>

            </div>
          </div>

          {/* Personal Information - Both Roles */}
          <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">

            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <UserRound className="text-blue-600" />
              Personal Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {renderField(
                "Full Name",
                "name",
                <UserRound size={18} />
              )}

              {renderField(
                "Email Address",
                "email",
                <Mail size={18} />,
                "email"
              )}

              {renderField(
                "Phone Number",
                "phone",
                <Phone size={18} />
              )}

            </div>
          </div>

          {/* Student-Only Sections */}
          {isStudent && (
            <>
              {/* Academic Information */}
              <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">

                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <GraduationCap className="text-blue-600" />
                  Academic Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {renderField(
                    "College Name",
                    "college",
                    <Building2 size={18} />
                  )}

                  {renderField(
                    "Department",
                    "department",
                    <BookOpen size={18} />
                  )}

                  {renderField(
                    "Course / Degree",
                    "course",
                    <GraduationCap size={18} />
                  )}

                  {renderField(
                    "Graduation Year",
                    "graduationYear",
                    <Calendar size={18} />,
                    "number"
                  )}

                  {renderField(
                    "CGPA",
                    "cgpa",
                    <Award size={18} />,
                    "number"
                  )}

                </div>
              </div>

              {/* Skills */}
              <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">

                <h2 className="text-xl font-semibold mb-5">
                  My Skills
                </h2>

                {editing && (
                  <div className="flex gap-2 mb-5">

                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) =>
                        setSkillInput(e.target.value)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSkill();
                        }
                      }}
                      placeholder="Enter a skill"
                      className={inputClass}
                    />

                    <button
                      type="button"
                      onClick={addSkill}
                      className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700"
                    >
                      <Plus size={20} />
                    </button>

                  </div>
                )}

                <div className="flex flex-wrap gap-3">

                  {profile.skills.length > 0 ? (
                    profile.skills.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
                      >
                        {skill}

                        {editing && (
                          <button
                            type="button"
                            onClick={() => removeSkill(skill)}
                            className="hover:text-red-600"
                          >
                            <X size={16} />
                          </button>
                        )}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500">
                      No skills added yet.
                    </p>
                  )}

                </div>
              </div>
            </>
          )}

          {/* Save and Cancel */}
          {editing && (
            <div className="flex justify-end gap-3 mb-8">

              <button
                type="button"
                onClick={handleCancel}
                className="border border-gray-300 px-5 py-2.5 rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                <Save size={18} />

                {saving ? "Saving..." : "Save Changes"}
              </button>

            </div>
          )}

        </form>
      </main>
    </div>
  );
};

export default Profile;
