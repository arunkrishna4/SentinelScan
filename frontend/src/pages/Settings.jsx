import { useState } from 'react';
import '/src/assets/css/Settings.css';

const Settings = () => {
  const [scanDepth, setScanDepth] = useState('Medium');
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [reportEmail, setReportEmail] = useState(true);
  const [allowAlerts, setAllowAlerts] = useState(false);
  const [siemEndpoint, setSiemEndpoint] = useState('');
  const [notifChannel, setNotifChannel] = useState('Email');
  const [policySync, setPolicySync] = useState('Automatic');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="sst-root">
      {/* Header */}
      <div className="sst-header">
        <div>
          <div className="sst-eyebrow">Configuration</div>
          <h1 className="sst-title">Settings</h1>
          <p className="sst-subtitle">Configure scan policies, alerts, and notification preferences.</p>
        </div>
        <button
          className={`sst-btn-primary ${saved ? 'sst-btn-saved' : ''}`}
          onClick={handleSave}
        >
          <i className={`bi ${saved ? 'bi-check-lg' : 'bi-floppy'}`} />
          {saved ? 'Saved!' : 'Save changes'}
        </button>
      </div>

      <div className="sst-grid">
        {/* Scan settings */}
        <div className="sst-card">
          <div className="sst-card-header"><p className="sst-card-title">Scan settings</p></div>
          <div className="sst-card-body">
            <div className="sst-field">
              <label className="sst-label">Default scan depth</label>
              <select className="sst-input" value={scanDepth} onChange={e => setScanDepth(e.target.value)}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="sst-row">
              <div>
                <div className="sst-row-label">Auto-update vulnerability signatures</div>
                <div className="sst-row-sub">Keeps threat definitions current automatically</div>
              </div>
              <label className="sst-toggle">
                <input type="checkbox" checked={autoUpdate} onChange={e => setAutoUpdate(e.target.checked)} />
                <span className="sst-toggle-slider" />
              </label>
            </div>

            <div className="sst-row">
              <div>
                <div className="sst-row-label">Email scan reports to admins</div>
                <div className="sst-row-sub">Sends results on scan completion</div>
              </div>
              <label className="sst-toggle">
                <input type="checkbox" checked={reportEmail} onChange={e => setReportEmail(e.target.checked)} />
                <span className="sst-toggle-slider" />
              </label>
            </div>

            <div className="sst-row">
              <div>
                <div className="sst-row-label">Enable risk alert notifications</div>
                <div className="sst-row-sub">Alerts on critical or high severity findings</div>
              </div>
              <label className="sst-toggle">
                <input type="checkbox" checked={allowAlerts} onChange={e => setAllowAlerts(e.target.checked)} />
                <span className="sst-toggle-slider" />
              </label>
            </div>
          </div>
        </div>

        {/* Integration settings */}
        <div className="sst-card">
          <div className="sst-card-header"><p className="sst-card-title">Integration settings</p></div>
          <div className="sst-card-body">
            <div className="sst-field">
              <label className="sst-label">SIEM endpoint</label>
              <input
                className="sst-input"
                type="url"
                placeholder="https://siem.example.com/api"
                value={siemEndpoint}
                onChange={e => setSiemEndpoint(e.target.value)}
              />
            </div>

            <div className="sst-field">
              <label className="sst-label">Notification channel</label>
              <select className="sst-input" value={notifChannel} onChange={e => setNotifChannel(e.target.value)}>
                <option>Email</option>
                <option>Slack</option>
                <option>Microsoft Teams</option>
              </select>
            </div>

            <div className="sst-field">
              <label className="sst-label">Policy sync</label>
              <select className="sst-input" value={policySync} onChange={e => setPolicySync(e.target.value)}>
                <option>Automatic</option>
                <option>Manual</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;