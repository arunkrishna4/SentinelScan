import { useState } from 'react';
import '/src/assets/css/ScanForm.css';

const checks = [
  { id: 'checkOS', label: 'OS detection' },
  { id: 'checkVuln', label: 'Vulnerability scan' },
  { id: 'checkAuth', label: 'Auth validation' },
  { id: 'checkWeb', label: 'Web checks' },
];

const ScanForm = () => {
  const [checked, setChecked] = useState({});
  const toggle = id => setChecked(p => ({ ...p, [id]: !p[id] }));

  return (
    <>
      <div className="sf-grid">
        <div>
          <label className="sf-label">Target IP / Domain</label>
          <input className="sf-input" type="text" placeholder="192.168.10.0 or example.com" />
        </div>
        <div>
          <label className="sf-label">Scan type</label>
          <select className="sf-input">
            <option>Quick</option>
            <option>Full network</option>
            <option>Web application</option>
            <option>Custom</option>
          </select>
        </div>
        <div>
          <label className="sf-label">Port range</label>
          <input className="sf-input" type="text" placeholder="1-1024" />
        </div>
        <div>
          <label className="sf-label">Schedule</label>
          <select className="sf-input">
            <option>Immediate</option>
            <option>In 1 hour</option>
            <option>In 24 hours</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <label className="sf-label">Scan options</label>
        <div className="sf-checks">
          {checks.map(c => (
            <div
              key={c.id}
              className={`sf-check-box ${checked[c.id] ? 'active' : ''}`}
              onClick={() => toggle(c.id)}
            >
              <div className="sf-check-icon">
                {checked[c.id] && <i className="bi bi-check" />}
              </div>
              <span className="sf-check-label">{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
        <button className="sf-btn-primary" type="button">
          <i className="bi bi-play-fill me-1" />Start scan
        </button>
        <button className="sf-btn-ghost" type="button">
          <i className="bi bi-bookmark me-1" />Save as template
        </button>
      </div>
    </>
  );
};

export default ScanForm;