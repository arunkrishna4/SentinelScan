import '/src/assets/css/Profile.css';

const Profile = () => (
  <div className="sp-root">
    {/* Header */}
    <div className="sp-header">
      <div>
        <div className="sp-eyebrow">Account</div>
        <h1 className="sp-title">Profile</h1>
        <p className="sp-subtitle">Manage account preferences and security settings.</p>
      </div>
      <button className="sp-btn-primary"><i className="bi bi-pencil" />Edit profile</button>
    </div>

    <div className="sp-grid">
      {/* Account details */}
      <div className="sp-card">
        <div className="sp-card-header"><p className="sp-card-title">Account details</p></div>
        <div className="sp-card-body">
          <div className="sp-avatar-row">
            <div className="sp-avatar">A</div>
            <div>
              <div className="sp-avatar-name">Alex Sentine</div>
              <div className="sp-avatar-role">Security Analyst · alex@sentinel.io</div>
            </div>
          </div>
          {[
            ['Name', 'Alex Sentine'],
            ['Email', 'alex@sentinel.io'],
            ['Role', 'Security Analyst'],
            ['Member since', 'Jan 2025'],
          ].map(([label, value]) => (
            <div className="sp-detail-row" key={label}>
              <span className="sp-detail-label">{label}</span>
              <span className="sp-detail-value">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Security settings */}
      <div className="sp-card">
        <div className="sp-card-header"><p className="sp-card-title">Security settings</p></div>
        <div className="sp-card-body">
          <div className="sp-sec-row">
            <div>
              <div className="sp-sec-label">Multi-factor auth</div>
              <span className="sp-badge-green"><span className="sp-badge-dot" />Enabled</span>
            </div>
            <button className="sp-btn-ghost">Manage</button>
          </div>
          <div className="sp-sec-row">
            <div>
              <div className="sp-sec-label">Password</div>
              <div className="sp-sec-value sp-warn">
                <i className="bi bi-exclamation-circle me-1" style={{ fontSize: 12 }} />
                Last updated 32 days ago
              </div>
            </div>
            <button className="sp-btn-ghost">Change</button>
          </div>
          <div className="sp-sec-row">
            <div>
              <div className="sp-sec-label">Active sessions</div>
              <div className="sp-sec-value">2 devices</div>
            </div>
            <button className="sp-btn-ghost">View sessions</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Profile;