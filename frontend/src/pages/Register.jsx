import { useState } from 'react';
import { Link } from 'react-router-dom';
import '/src/assets/css/Register.css';

const Register = () => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="sr-root">
      <div className="sr-card">
        {/* Logo */}
        <div className="sr-logo">
          <div className="sr-logo-icon"><i className="bi bi-shield-check" /></div>
          <span className="sr-logo-name">SentinelScan</span>
        </div>

        <h1 className="sr-title">Create account</h1>
        <p className="sr-subtitle">Register to manage scans, review reports, and maintain threat posture.</p>

        {/* Full name */}
        <div className="sr-field">
          <label className="sr-label">Full name</label>
          <input className="sr-input" type="text" placeholder="Alex Sentine" />
        </div>

        {/* Email */}
        <div className="sr-field">
          <label className="sr-label">Email address</label>
          <input className="sr-input" type="email" placeholder="you@example.com" />
        </div>

        {/* Password */}
        <div className="sr-field">
          <label className="sr-label">Password</label>
          <div className="sr-input-wrap">
            <input
              className="sr-input"
              type={showPass ? 'text' : 'password'}
              placeholder="Create a strong password"
            />
            <button className="sr-eye" type="button" onClick={() => setShowPass(p => !p)}>
              <i className={`bi ${showPass ? 'bi-eye-slash' : 'bi-eye'}`} />
            </button>
          </div>
          {/* Password strength bars */}
          <div className="sr-strength">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className="sr-strength-bar" style={{ background: i < 2 ? '#FF4C6A' : '#1E293B' }} />
            ))}
          </div>
        </div>

        {/* Confirm password */}
        <div className="sr-field">
          <label className="sr-label">Confirm password</label>
          <div className="sr-input-wrap">
            <input
              className="sr-input"
              type={showConfirm ? 'text' : 'password'}
              placeholder="Repeat your password"
            />
            <button className="sr-eye" type="button" onClick={() => setShowConfirm(p => !p)}>
              <i className={`bi ${showConfirm ? 'bi-eye-slash' : 'bi-eye'}`} />
            </button>
          </div>
        </div>

        <button className="sr-btn" type="button">Create account</button>

        <div className="sr-divider"><span>or</span></div>

        <div className="sr-signin">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;