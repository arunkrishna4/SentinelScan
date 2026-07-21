import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    return {
      valid: Object.keys(newErrors).length === 0,
      errors: newErrors
    };
  }

  async function handleLogin(e) {
    e.preventDefault();

    const validation = validateForm();

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    try {
      setLoading(true);

      await login(formData.email, formData.password);

      navigate("/dashboard");

    } catch (error) {
      setErrors({
        general: error.message
      });
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    background: '#0F172A', border: '1px solid #1E293B', color: '#CBD5E1',
    borderRadius: 8, padding: '10px 14px', fontSize: 13, width: '100%',
    outline: 'none', transition: 'border-color 0.15s',
  };
  const labelStyle = {
    fontSize: 11, fontWeight: 600, color: '#475569',
    textTransform: 'uppercase', letterSpacing: '0.08em',
    marginBottom: 6, display: 'block',
  };

  return (
    <>
      <style>{`
        .sl-root {
          min-height: 100vh; background: #0D1117;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Inter','Segoe UI',system-ui,sans-serif; padding: 24px;
        }
        .sl-card {
          background: #111827; border: 1px solid #1E293B;
          border-radius: 16px; padding: 40px 36px;
          width: 100%; max-width: 400px;
        }
        .sl-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 28px; }
        .sl-logo-icon {
          width: 36px; height: 36px; border-radius: 9px;
          background: linear-gradient(135deg, #00D4FF22, #A78BFA33);
          border: 1px solid #1E293B;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; color: #00D4FF;
        }
        .sl-logo-name { font-size: 15px; font-weight: 700; color: #F1F5F9; }
        .sl-title { font-size: 22px; font-weight: 700; color: #F1F5F9; margin: 0 0 6px; letter-spacing: -0.4px; }
        .sl-subtitle { font-size: 13px; color: #64748B; margin: 0 0 28px; }
        .sl-field { margin-bottom: 16px; }
        .sl-input-wrap { position: relative; }
        .sl-input-wrap input { padding-right: 40px; }
        .sl-eye { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; color: #475569; cursor: pointer; font-size: 14px; padding: 0; transition: color 0.15s; }
        .sl-eye:hover { color: #00D4FF; }
        .sl-input:focus { border-color: #00D4FF !important; }
        .sl-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 22px; gap: 12px; }
        .sl-remember { display: flex; align-items: center; gap: 8px; cursor: pointer; }
        .sl-checkbox {
          width: 16px; height: 16px; border-radius: 4px;
          border: 1.5px solid #334155; background: #0F172A;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; transition: background 0.15s, border-color 0.15s;
          font-size: 10px; color: #0D1117;
        }
        .sl-checkbox.checked { background: #00D4FF; border-color: #00D4FF; }
        .sl-remember-label { font-size: 12px; color: #64748B; }
        .sl-forgot { font-size: 12px; color: #00D4FF; text-decoration: none;margin-left: auto; }
        .sl-forgot:hover { text-decoration: underline; }
        .sl-btn {
          width: 100%; background: #00D4FF; border: none; color: #0D1117;
          font-size: 14px; font-weight: 600; padding: 11px; border-radius: 8px;
          cursor: pointer; transition: opacity 0.15s, transform 0.1s;
        }
        .sl-btn:hover { opacity: 0.88; transform: translateY(-1px); }
        .sl-divider { display: flex; align-items: center; gap: 12px; margin: 20px 0; }
        .sl-divider::before, .sl-divider::after { content: ''; flex: 1; height: 1px; background: #1E293B; }
        .sl-divider span { font-size: 11px; color: #334155; }
        .sl-register { text-align: center; font-size: 13px; color: #475569; }
        .sl-register a { color: #00D4FF; text-decoration: none; font-weight: 500; }
        .sl-register a:hover { text-decoration: underline; }
      `}</style>

      <div className="sl-root">
        <div className="sl-card">
          <div className="sl-logo">
            <div className="sl-logo-icon"><i className="bi bi-shield-check" /></div>
            <span className="sl-logo-name">SentinelScan</span>
          </div>

          <h1 className="sl-title">Welcome back</h1>
          <p className="sl-subtitle">Sign in to access your security dashboard.</p>
          <form onSubmit={handleLogin}>
            <div className="sl-field">
              <label style={labelStyle}>Email address</label>
              <input
                className="sl-input"
                style={inputStyle}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="sl-error">{errors.email}</p>
              )}
            </div>

            <div className="sl-field">
              <label style={labelStyle}>Password</label>
              <div className="sl-input-wrap">
                <input
                  className="sl-input"
                  style={inputStyle}
                  type={showPass ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
                <button
                  className="sl-eye"
                  type="button"
                  onClick={() => setShowPass(p => !p)}>
                  <i className={`bi ${showPass ? 'bi-eye-slash' : 'bi-eye'}`} />
                </button>
              </div>
              {errors.password && (
                <p className="sl-error">{errors.password}</p>
              )}
            </div>

            <div className="sl-row">

              <a href="#" className="sl-forgot">Forgot password?</a>
            </div>
            {errors.general && (
              <p className="sr-error">{errors.general}</p>
            )}
            <button
              className="sl-btn"
              type="submit"
              disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <div className="sl-divider"><span>or</span></div>
          </form>

          <div className="sl-register">
            New to SentinelScan? <Link to="/register">Create an account</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;