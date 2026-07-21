import { useState, useMemo, useRef, useEffect } from 'react';
import '/src/assets/css/ScanForm.css';

const PROFILES = [
  { value: 'quick', label: 'Quick Scan', icon: 'bi-lightning-charge', duration: '2 min', desc: 'Fast top-1000 port sweep' },
  { value: 'full', label: 'Full Scan', icon: 'bi-hdd-network', duration: '15 min', desc: 'All 65535 ports scanned' },
  { value: 'service', label: 'Service Detection', icon: 'bi-layers', duration: '5 min', desc: 'Identify running services' },
  { value: 'os', label: 'OS Detection', icon: 'bi-cpu', duration: '4 min', desc: 'Fingerprint operating systems' },
  { value: 'custom', label: 'Custom', icon: 'bi-sliders', duration: null, desc: 'Define your own parameters' },
];

const OPTIONS = [
  { id: 'svc', icon: 'bi-hdd-rack', label: 'Service Version Detection', desc: 'Probe open ports to determine service versions running.' },
  { id: 'os', icon: 'bi-cpu', label: 'OS Detection', desc: 'Use TCP/IP stack fingerprinting to identify the target OS.' },
  { id: 'script', icon: 'bi-code-slash', label: 'Script Scan (NSE)', desc: 'Run Nmap Scripting Engine scripts for deeper enumeration.' },
  { id: 'vuln', icon: 'bi-shield-exclamation', label: 'Vulnerability Detection', desc: 'Check for known CVEs and common misconfigurations.' },
];

function validateTarget(t) {
  if (!t.trim()) return 'Target is required.';
  const s = t.trim();
  const ipv4 = /^(\d{1,3}\.){3}\d{1,3}$/;
  const cidr = /^(\d{1,3}\.){3}\d{1,3}\/\d{1,2}$/;
  const ipv6 = /^[0-9a-fA-F:]+$/;
  const domain = /^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
  if (!ipv4.test(s) && !cidr.test(s) && !ipv6.test(s) && !domain.test(s))
    return 'Enter a valid IPv4, IPv6, domain, or CIDR.';
  return null;
}

function validatePorts(p) {
  if (!p.trim()) return null;
  if (!/^(\d+(-\d+)?)(,\d+(-\d+)?)*$/.test(p.trim()))
    return 'Invalid format (e.g. 1-1024 or 80,443,8080).';
  return null;
}

/* ── Custom Dropdown ── */
function ProfileDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const selected = PROFILES.find(p => p.value === value);

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="sf-dropdown" ref={ref}>
      <button
        type="button"
        className={`sf-dropdown-trigger${open ? ' sf-dropdown-open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="sf-dropdown-left">
          <span className="sf-dropdown-icon"><i className={`bi ${selected.icon}`} /></span>
          <span className="sf-dropdown-selected">{selected.label}</span>
          <span className="sf-dropdown-desc">— {selected.desc}</span>
        </span>
        <i className={`bi bi-chevron-down sf-dropdown-caret${open ? ' sf-caret-up' : ''}`} />
      </button>

      {open && (
        <ul className="sf-dropdown-menu" role="listbox">
          {PROFILES.map(p => (
            <li
              key={p.value}
              role="option"
              aria-selected={p.value === value}
              className={`sf-dropdown-item${p.value === value ? ' sf-dropdown-item-active' : ''}`}
              onClick={() => { onChange(p.value); setOpen(false); }}
            >
              <span className="sf-di-icon"><i className={`bi ${p.icon}`} /></span>
              <span className="sf-di-body">
                <span className="sf-di-label">{p.label}</span>
                <span className="sf-di-desc">{p.desc}</span>
              </span>
              <span className="sf-di-dur">{p.duration}</span>
              {p.value === value && <i className="bi bi-check2 sf-di-check" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ── Main Component ── */
const ScanForm = () => {
  const [target, setTarget] = useState('');
  const [profile, setProfile] = useState('quick');
  const [ports, setPorts] = useState('');
  const [opts, setOpts] = useState({});
  const [authorized, setAuth] = useState(false);
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isCustom = profile === 'custom';
  const targetErr = validateTarget(target);
  const portsErr = isCustom ? validatePorts(ports) : null;
  const hasErrors = !!(targetErr || portsErr);

  const toggleOpt = id => setOpts(p => ({ ...p, [id]: !p[id] }));
  const enabledOpts = OPTIONS.filter(o => opts[o.id]).map(o => o.label);
  const selectedProf = PROFILES.find(p => p.value === profile);
  const estDuration = selectedProf?.duration ? `Estimated: ${selectedProf.duration}` : 'Varies';
  const [scanStatus, setScanStatus] = useState('Ready');

  const canSubmit = !targetErr && authorized && !loading;

  const handleSubmit = () => {
    setTouched({ target: true, ports: true });
    if (hasErrors || !authorized) return;
    setLoading(true);
    setScanStatus('Preparing');
    setTimeout(() => { setScanStatus('Scanning'); }, 800);
    setTimeout(() => { setLoading(false); setSubmitted(true); setScanStatus('Completed'); }, 2000);
  };

  const reset = () => {
    setSubmitted(false); setTarget(''); setPorts('');
    setOpts({}); setAuth(false); setTouched({}); setProfile('quick'); setScanStatus('Ready');
  };

  if (submitted) {
    return (
      <div className="sf-success">
        <div className="sf-success-icon"><i className="bi bi-check-circle-fill" /></div>
        <p className="sf-success-title">Scan Launched!</p>
        <p className="sf-success-sub">Target <strong>{target}</strong> is queued. Results will appear in the dashboard shortly.</p>
        <button className="sf-btn-ghost" style={{ marginTop: 16 }} onClick={reset}>
          <i className="bi bi-arrow-left me-1" />New Scan
        </button>
      </div>
    );
  }

  return (
    <div className="sf-root">

      {/* ── Row 1: Target + Profile ── */}
      <div className="sf-grid-2">
        <div className="sf-field">
          <label className="sf-label">
            Target <span className="sf-required">*</span>
          </label>
          <input
            className={`sf-input${touched.target && targetErr ? ' sf-input-error' : ''}`}
            type="text"
            placeholder="192.168.1.10, scanme.nmap.org, 192.168.1.0/24"
            value={target}
            onChange={e => setTarget(e.target.value)}
            onBlur={() => setTouched(p => ({ ...p, target: true }))}
          />
          {touched.target && targetErr
            ? <span className="sf-error-msg"><i className="bi bi-exclamation-triangle me-1" />{targetErr}</span>
            : <span className="sf-helper">Supports IPv4, IPv6, Domain, and CIDR notation.</span>
          }
        </div>

        <div className="sf-field">
          <label className="sf-label">Scan Profile <span className="sf-required">*</span></label>
          <ProfileDropdown value={profile} onChange={setProfile} />
        </div>
      </div>

      {/* ── Port Range ── */}
      <div className="sf-field">
        <label className={`sf-label${!isCustom ? ' sf-label-muted' : ''}`}>Port Range</label>
        <input
          className={`sf-input${!isCustom ? ' sf-input-disabled' : ''}${touched.ports && portsErr ? ' sf-input-error' : ''}`}
          type="text"
          placeholder={isCustom ? 'e.g. 1-1024 or 80,443,8080' : 'Using default profile ports'}
          value={isCustom ? ports : ''}
          onChange={e => isCustom && setPorts(e.target.value)}
          onBlur={() => isCustom && setTouched(p => ({ ...p, ports: true }))}
          disabled={!isCustom}
          readOnly={!isCustom}
        />
        {touched.ports && portsErr
          ? <span className="sf-error-msg"><i className="bi bi-exclamation-triangle me-1" />{portsErr}</span>
          : <span className="sf-helper">{isCustom ? 'Leave empty to scan all ports.' : 'Port range is fixed for this profile.'}</span>
        }
      </div>

      {/* ── Scan Option Cards ── */}
      <div className="sf-section">
        <label className="sf-label">Scan Options</label>
        <div className="sf-option-grid">
          {OPTIONS.map(o => (
            <button
              key={o.id}
              type="button"
              className={`sf-option-card${opts[o.id] ? ' sf-option-active' : ''}`}
              onClick={() => toggleOpt(o.id)}
              aria-pressed={!!opts[o.id]}
            >
              <div className="sf-option-top">
                <span className="sf-option-icon"><i className={`bi ${o.icon}`} /></span>
                <span className={`sf-opt-check${opts[o.id] ? ' sf-opt-check-on' : ''}`}>
                  {opts[o.id] && <i className="bi bi-check" />}
                </span>
              </div>
              <p className="sf-option-label">{o.label}</p>
              <p className="sf-option-desc">{o.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ── Scan Summary ── */}
      <div className="sf-summary">
        <div className="sf-summary-header">
          <i className="bi bi-clipboard-data me-2" />Scan Summary
        </div>
        <div className="sf-summary-grid">
          {[
            ['Target', target || null, null],
            ['Scan Profile', selectedProf?.label, null],
            ['Port Range', isCustom ? (ports || null) : null, isCustom ? 'All ports' : 'Profile default'],
            ['Options', enabledOpts.length ? enabledOpts.join(', ') : null, 'None selected'],
            ['Est. Duration', estDuration, null],
            ['Status', scanStatus, null],
          ].map(([key, val, fallback]) => (
            <div className="sf-summary-row" key={key}>
              <span className="sf-summary-key">{key}</span>
              <span className={`sf-summary-val${key === 'Est. Duration' ? ' sf-summary-duration' : ''}${key === 'Status' ? ` sf-status-${(val || 'ready').toLowerCase()}` : ''}`}>
                {val ?? <em className="sf-summary-empty">{fallback ?? '—'}</em>}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Authorization ── */}
      <div
        className={`sf-auth${authorized ? ' sf-auth-on' : ''}`}
        onClick={() => setAuth(p => !p)}
        role="checkbox"
        aria-checked={authorized}
        tabIndex={0}
        onKeyDown={e => e.key === ' ' && setAuth(p => !p)}
      >
        <div className={`sf-auth-check${authorized ? ' sf-auth-check-on' : ''}`}>
          {authorized && <i className="bi bi-check" />}
        </div>
        <div className="sf-auth-text">
          <span className="sf-auth-main">I confirm that I own this system or have explicit permission to scan it.</span>
          <span className="sf-auth-sub">Only scan systems you own or are explicitly authorized to test.</span>
        </div>
      </div>

      {/* ── Actions + Badge ── */}
      <div className="sf-actions">
        <button className="sf-btn-primary" type="button" onClick={handleSubmit} disabled={!canSubmit}>
          {loading
            ? <><span className="sf-spinner" />Starting Scan…</>
            : <><i className="bi bi-play-fill me-1" />Start Scan</>}
        </button>
        <button className="sf-btn-ghost" type="button" disabled={loading}>
          <i className="bi bi-bookmark me-1" />Save Template
        </button>
      </div>

      <div className="sf-ethical-badge">
        <i className="bi bi-shield-check me-1" />Ethical Scanning Only
      </div>

    </div>
  );
};

export default ScanForm;