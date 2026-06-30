import { useState } from 'react';
import '/src/assets/css/History.css';

const allEntries = [
  { id: 'SCN-0412', target: '192.168.1.20', type: 'Quick', status: 'Completed', date: 'Jun 25, 2026', score: 82 },
  { id: 'SCN-0411', target: '10.0.0.45', type: 'Full network', status: 'Completed', date: 'Jun 24, 2026', score: 74 },
  { id: 'SCN-0410', target: 'example.com', type: 'Web app', status: 'Failed', date: 'Jun 23, 2026', score: null },
  { id: 'SCN-0409', target: 'internal.corp', type: 'Custom', status: 'Completed', date: 'Jun 22, 2026', score: 91 },
];

function StatusBadge({ status }) {
  const map = {
    Completed: { color: '#34D399', bg: 'rgba(52,211,153,0.1)' },
    'In progress': { color: '#FBBF24', bg: 'rgba(251,191,36,0.1)' },
    Failed: { color: '#FF4C6A', bg: 'rgba(255,76,106,0.1)' },
  };
  const s = map[status] || map.Failed;
  return (
    <span className="sh-badge" style={{ color: s.color, background: s.bg }}>
      <span className="sh-badge-dot" style={{ background: s.color }} />
      {status}
    </span>
  );
}

function ScoreBar({ score }) {
  if (score === null) return <span className="sh-score-na">N/A</span>;
  const color = score >= 75 ? '#34D399' : score >= 50 ? '#FBBF24' : '#FF4C6A';
  return (
    <div className="sh-score-wrap">
      <div className="sh-score-bar-bg">
        <div style={{ width: `${score}%`, background: color }} className="sh-score-bar-fill" />
      </div>
      <span className="sh-score-num" style={{ color }}>{score}%</span>
    </div>
  );
}

const History = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [applied, setApplied] = useState({ search: '', status: 'All', type: 'All' });

  const filtered = allEntries.filter(e => {
    const matchSearch = !applied.search ||
      e.id.toLowerCase().includes(applied.search.toLowerCase()) ||
      e.target.toLowerCase().includes(applied.search.toLowerCase()) ||
      e.type.toLowerCase().includes(applied.search.toLowerCase());
    const matchStatus = applied.status === 'All' || e.status === applied.status;
    const matchType = applied.type === 'All' || e.type === applied.type;
    return matchSearch && matchStatus && matchType;
  });

  return (
    <div className="sh-root">
      {/* Header */}
      <div className="sh-header">
        <div>
          <div className="sh-eyebrow">Audit trail</div>
          <h1 className="sh-title">Scan History</h1>
          <p className="sh-subtitle">Search and filter historical scans for compliance and review.</p>
        </div>
        <div className="sh-header-actions">
          <button className="sh-btn-ghost"><i className="bi bi-download me-1" />Export history</button>
          <button className="sh-btn-primary"><i className="bi bi-plus-lg" />New scan</button>
        </div>
      </div>

      {/* Filters */}
      <div className="sh-card">
        <div className="sh-filter-grid">
          <div>
            <label className="sh-label">Search scans</label>
            <input
              className="sh-input"
              placeholder="Scan ID, target, type…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && setApplied({ search, status: statusFilter, type: typeFilter })}
            />
          </div>
          <div>
            <label className="sh-label">Status</label>
            <select className="sh-input" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option>All</option>
              <option>Completed</option>
              <option>In progress</option>
              <option>Failed</option>
            </select>
          </div>
          <div>
            <label className="sh-label">Scan type</label>
            <select className="sh-input" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              <option>All</option>
              <option>Quick</option>
              <option>Full network</option>
              <option>Web app</option>
              <option>Custom</option>
            </select>
          </div>
          <div>
            <button className="sh-apply-btn" onClick={() => setApplied({ search, status: statusFilter, type: typeFilter })}>
              Apply filters
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="sh-card">
        <div className="sh-card-header">
          <span className="sh-card-title">Results</span>
          <span className="sh-card-count">{filtered.length} scan{filtered.length !== 1 ? 's' : ''}</span>
        </div>
        <table className="sh-table">
          <thead>
            <tr>
              <th>Scan ID</th>
              <th>Target</th>
              <th>Type</th>
              <th>Status</th>
              <th>Date</th>
              <th>Risk score</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6}>
                  <div className="sh-empty">
                    <i className="bi bi-search" />
                    No scans match your filters
                  </div>
                </td>
              </tr>
            ) : filtered.map(entry => (
              <tr key={entry.id}>
                <td><span className="sh-scan-id">{entry.id}</span></td>
                <td><span className="sh-target">{entry.target}</span></td>
                <td><span className="sh-type">{entry.type}</span></td>
                <td><StatusBadge status={entry.status} /></td>
                <td><span className="sh-date">{entry.date}</span></td>
                <td><ScoreBar score={entry.score} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;