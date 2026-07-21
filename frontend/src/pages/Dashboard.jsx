import { useEffect, useRef, useState } from 'react';
import StatCard from '../components/StatCard';
import RiskChart from '../components/RiskChart';
import ActivityTable from '../components/ActivityTable';
import ScanForm from '../components/ScanForm';
import '/src/assets/css/Dashboard.css';

const stats = [
  { title: 'Active scans', value: 14, icon: 'bi-hdd-network', trend: '+3 this week', color: '#00D4FF' },
  { title: 'Critical risks', value: 7, icon: 'bi-shield-exclamation', trend: '↑ 12%', color: '#FF4C6A' },
  { title: 'Open ports', value: 62, icon: 'bi-plug', trend: 'Stable', color: '#A78BFA' },
  { title: 'Reports generated', value: 28, icon: 'bi-file-earmark-text', trend: '5 today', color: '#34D399' },
];

const recentScans = [
  { id: 'SCN-0412', target: '10.0.0.12', type: 'Quick', status: 'Completed', score: 74 },
  { id: 'SCN-0411', target: 'example.com', type: 'Full network', status: 'In progress', score: 55 },
  { id: 'SCN-0410', target: '192.168.50.7', type: 'Web app', status: 'Completed', score: 82 },
  { id: 'SCN-0409', target: 'internal.corp', type: 'Custom', status: 'Failed', score: null },
];

const historyActivity = [
  { action: 'New scan scheduled', target: '172.16.1.1', time: '2h ago', description: 'Quick scan for core services' },
  { action: 'Report generated', target: 'example.com', time: '5h ago', description: 'Downloadable executive summary created' },
  { action: 'User login', target: 'admin@sentinel.io', time: '12h ago', description: 'Web console access from new device' },
];

// Animated ring stat card
function RingStatCard({ title, value, icon, trend, color, maxValue = 100 }) {
  const [displayed, setDisplayed] = useState(0);
  const [animated, setAnimated] = useState(false);
  const radius = 28;
  const circ = 2 * Math.PI * radius;
  const pct = Math.min(value / maxValue, 1);
  const dash = pct * circ;

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!animated) return;
    let start = null;
    const duration = 900;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [animated, value]);

  return (
    <div className="ss-stat-card">
      <div className="ss-stat-ring">
        <svg width="72" height="72" viewBox="0 0 72 72">
          <circle cx="36" cy="36" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
          <circle
            cx="36" cy="36" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${animated ? dash : 0} ${circ}`}
            strokeDashoffset="0"
            transform="rotate(-90 36 36)"
            style={{ transition: 'stroke-dasharray 0.9s cubic-bezier(0.22,1,0.36,1)' }}
          />
        </svg>
        <i className={`bi ${icon} ss-stat-icon`} style={{ color }} />
      </div>
      <div className="ss-stat-info">
        <span className="ss-stat-value" style={{ color }}>{displayed}</span>
        <span className="ss-stat-title">{title}</span>
        <span className="ss-stat-trend">{trend}</span>
      </div>
    </div>
  );
}

// Score bar
function ScoreBar({ score, status }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(score ?? 0), 200);
    return () => clearTimeout(t);
  }, [score]);

  if (score === null) return <span className="ss-score-na">N/A</span>;
  const color = score >= 75 ? '#34D399' : score >= 50 ? '#FBBF24' : '#FF4C6A';
  return (
    <div className="ss-score-wrap">
      <div className="ss-score-bar">
        <div className="ss-score-fill" style={{ width: `${width}%`, background: color, transition: 'width 0.8s cubic-bezier(0.22,1,0.36,1)' }} />
      </div>
      <span className="ss-score-num" style={{ color }}>{score}%</span>
    </div>
  );
}

// Status badge
function StatusBadge({ status }) {
  const map = {
    Completed: { color: '#34D399', bg: 'rgba(52,211,153,0.1)', dot: '#34D399' },
    'In progress': { color: '#FBBF24', bg: 'rgba(251,191,36,0.1)', dot: '#FBBF24' },
    Failed: { color: '#FF4C6A', bg: 'rgba(255,76,106,0.1)', dot: '#FF4C6A' },
  };
  const s = map[status] || map.Failed;
  return (
    <span className="ss-badge" style={{ color: s.color, background: s.bg }}>
      <span className="ss-badge-dot" style={{ background: s.dot }} />
      {status}
    </span>
  );
}

// Pulse dot for live indicator
function PulseDot() {
  return (
    <span className="ss-pulse-wrap">
      <span className="ss-pulse-ring" />
      <span className="ss-pulse-core" />
    </span>
  );
}

function Dashboard() {
  const [showScanForm, setShowScanForm] = useState(false);

  return (
    <div className="ss-root">
      {/* Header */}
      <div className="ss-header">
        <div>
          <div className="ss-eyebrow">
            <PulseDot /> Live · SentinelScan
          </div>
          <h1 className="ss-title">Security Overview</h1>
          <p className="ss-subtitle">Monitor vulnerability posture and active network scans.</p>
        </div>
        <div className="ss-header-actions">
          <button className="ss-btn-ghost"><i className="bi bi-download me-1" />Export report</button>
          <button className="ss-btn-primary" onClick={() => setShowScanForm(true)}><i className="bi bi-plus-lg" />New scan</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="ss-stats-grid">
        {stats.map((s, i) => (
          <RingStatCard key={i} {...s} maxValue={s.title === 'Open ports' ? 100 : s.title === 'Reports generated' ? 50 : 30} />
        ))}
      </div>

      {/* Main grid */}
      <div className="ss-grid">
        {/* Left column */}
        <div>
          {/* Recent scans table */}
          <div className="ss-card">
            <div className="ss-card-header">
              <div>
                <p className="ss-card-title">Recent scans</p>
                <p className="ss-card-sub">Latest results across monitored hosts</p>
              </div>
              <button className="ss-view-all">View all</button>
            </div>
            <table className="ss-table">
              <thead>
                <tr>
                  <th>Scan ID</th>
                  <th>Target</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Risk score</th>
                </tr>
              </thead>
              <tbody>
                {recentScans.map(scan => (
                  <tr key={scan.id}>
                    <td><span className="ss-scan-id">{scan.id}</span></td>
                    <td><span className="ss-target">{scan.target}</span></td>
                    <td><span className="ss-type">{scan.type}</span></td>
                    <td><StatusBadge status={scan.status} /></td>
                    <td><ScoreBar score={scan.score} status={scan.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* threat summary pills */}
            <div className="ss-threat-row">
              {[['Critical', '#FF4C6A', 'rgba(255,76,106,0.1)', 7], ['High', '#FB923C', 'rgba(251,146,60,0.1)', 13], ['Medium', '#FBBF24', 'rgba(251,191,36,0.1)', 24], ['Low', '#34D399', 'rgba(52,211,153,0.1)', 18]].map(([label, color, bg, n]) => (
                <span key={label} className="ss-threat-pill" style={{ color, background: bg }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, display: 'inline-block' }} />
                  {n} {label}
                </span>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="ss-card">
            <div className="ss-card-header">
              <div>
                <p className="ss-card-title">Recent activity</p>
                <p className="ss-card-sub">Audit trail of system events</p>
              </div>
            </div>
            <div className="ss-activity-list">
              {historyActivity.map((a, i) => (
                <div className="ss-activity-item" key={i}>
                  <div className="ss-activity-dot-wrap">
                    <div className="ss-activity-dot" />
                    <div className="ss-activity-line" />
                  </div>
                  <div className="ss-activity-body">
                    <div className="ss-activity-action">{a.action}</div>
                    <div className="ss-activity-desc">{a.description}</div>
                    <div className="ss-activity-meta">{a.target} · {a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="ss-right">
          {/* Charts — keep original components */}
          <div className="ss-card" style={{ padding: '4px 0' }}>
            <div className="ss-card-header"><p className="ss-card-title">Threat risk overview</p></div>
            <div style={{ padding: '0 16px 16px' }}>
              <RiskChart type="doughnut" labels={['Critical', 'High', 'Medium', 'Low']} data={[7, 13, 24, 18]} title="" />
            </div>
          </div>

          <div className="ss-card" style={{ padding: '4px 0' }}>
            <div className="ss-card-header"><p className="ss-card-title">Risk trend — last 7 days</p></div>
            <div style={{ padding: '0 16px 16px' }}>
              <RiskChart type="line" labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} data={[45, 52, 48, 60, 55, 58, 62]} title="" />
            </div>
          </div>

          {/* Quick actions */}
          <div className="ss-card">
            <div className="ss-card-header"><p className="ss-card-title">Quick actions</p></div>
            <div className="ss-actions-list">
              <button className="ss-action-btn ss-action-primary" onClick={() => setShowScanForm(true)}><i className="bi bi-play-circle" />Start new scan</button>
              <button className="ss-action-btn"><i className="bi bi-bell" />Configure alert rules</button>
              <button className="ss-action-btn"><i className="bi bi-file-earmark-bar-graph" />Generate executive report</button>
              <button className="ss-action-btn"><i className="bi bi-sliders" />Review scan policies</button>
            </div>
          </div>
        </div>
      </div>

      {showScanForm && (
        <div
          className="ss-modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setShowScanForm(false)}
        >
          <div className="ss-modal">
            <div className="ss-modal-header">
              <h2 className="ss-modal-title"><i className="bi bi-crosshair me-2" />New Scan</h2>
              <button className="ss-modal-close" onClick={() => setShowScanForm(false)}>
                <i className="bi bi-x-lg" />
              </button>
            </div>
            <div className="ss-modal-body">
              <ScanForm />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;