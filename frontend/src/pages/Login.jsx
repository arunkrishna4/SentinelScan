import { Link } from 'react-router-dom';

const Login = () => (
  <div className="auth-page d-flex align-items-center justify-content-center min-vh-100 bg-light">
    <div className="card shadow-sm auth-card">
      <div className="card-body p-5">
        <h2 className="mb-4">Welcome Back</h2>
        <p className="text-muted mb-4">Sign in to access SentinelScan management and vulnerability reporting.</p>
        <form>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input type="email" className="form-control" placeholder="you@example.com" />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" placeholder="••••••••" />
          </div>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="rememberMe" />
              <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
            </div>
            <a href="#" className="small">Forgot password?</a>
          </div>
          <button type="button" className="btn btn-primary w-100 mb-3">Sign In</button>
          <div className="text-center">
            <span className="text-muted">New to SentinelScan?</span> <Link to="/register">Create an account</Link>
          </div>
        </form>
      </div>
    </div>
  </div>
);

export default Login;
