
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await register(form.name, form.email, form.password);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-logo">
          <GraduationCap size={42} />
        </div>

        <h1>Create Account</h1>
        <p>Start your placement journey today</p>

        {error && <div className="error-message">{error}</div>}

        <label>Full Name</label>
        <input
          placeholder="Enter your full name"
          value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value})}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={(e) => setForm({...form, email: e.target.value})}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Create password"
          minLength={6}
          value={form.password}
          onChange={(e) => setForm({...form, password: e.target.value})}
          required
        />

        <button className="primary-btn">Create Account</button>

        <p className="auth-footer">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
