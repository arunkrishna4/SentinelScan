import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/Register.css";
import useAuth from "../hooks/useAuth";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    if (errors.general) {
      setErrors((prev) => ({
        ...prev,
        general: "",
      }));
    }
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    return {
      valid: Object.keys(newErrors).length === 0,
      errors: newErrors,
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setErrors({});

    const validation = validateForm();

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);

    try {
      await register(
        formData.name,
        formData.email,
        formData.password
      );

      navigate("/dashboard");

    } catch (error) {

      if (error.message === "Email is already registered.") {
        setErrors({
          email: error.message,
        });
      } else {
        setErrors({
          general: error.message,
        });
      }

    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="sr-root">
        <div className="sr-card">

          <div className="sr-logo">
            <div className="sr-logo-icon">
              <i className="bi bi-shield-check" />
            </div>
            <span className="sr-logo-name">SentinelScan</span>
          </div>

          <h1 className="sr-title">Create account</h1>

          <p className="sr-subtitle">
            Register to manage scans, review reports, and maintain threat posture.
          </p>

          {errors.general && (
            <div className="alert alert-danger">
              {errors.general}
            </div>
          )}

          <div className="sr-field">
            <label className="sr-label">Full name</label>

            <input
              className="sr-input"
              type="text"
              name="name"
              placeholder="Alex Sentinel"
              value={formData.name}
              onChange={handleChange}
            />

            {errors.name && (
              <p className="sr-error">{errors.name}</p>
            )}
          </div>

          <div className="sr-field">
            <label className="sr-label">Email address</label>

            <input
              className="sr-input"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />

            {errors.email && (
              <p className="sr-error">{errors.email}</p>
            )}
          </div>

          <div className="sr-field">
            <label className="sr-label">Password</label>

            <div className="sr-input-wrap">
              <input
                className="sr-input"
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
              />

              <button
                type="button"
                className="sr-eye"
                onClick={() => setShowPass((prev) => !prev)}
              >
                <i className={`bi ${showPass ? "bi-eye-slash" : "bi-eye"}`} />
              </button>
            </div>

            {errors.password && (
              <p className="sr-error">{errors.password}</p>
            )}
          </div>

          <div className="sr-field">
            <label className="sr-label">Confirm password</label>

            <div className="sr-input-wrap">
              <input
                className="sr-input"
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="Repeat your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />

              <button
                type="button"
                className="sr-eye"
                onClick={() => setShowConfirm((prev) => !prev)}
              >
                <i className={`bi ${showConfirm ? "bi-eye-slash" : "bi-eye"}`} />
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="sr-error">{errors.confirmPassword}</p>
            )}
          </div>

          <button
            className="sr-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}
          </button>

          <div className="sr-divider">
            <span>or</span>
          </div>

          <div className="sr-signin">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>

        </div>
      </div>
    </form>
  );
};

export default Register;