import '/src/assets/css/Reports.css';

const reports = [
  {
    title: 'Executive summary',
    date: 'Jun 25, 2026',
    description: 'High-level risk overview and remediation priorities for leadership and stakeholders.',
    icon: 'bi-file-earmark-bar-graph',
    color: '#00D4FF',
    size: '1.2 MB',
    pages: 8,
  },
  {
    title: 'Critical assessment',
    date: 'Jun 24, 2026',
    description: 'In-depth analysis of critical and high severity vulnerabilities across all monitored hosts.',
    icon: 'bi-shield-exclamation',
    color: '#FF4C6A',
    size: '3.4 MB',
    pages: 24,
  },
  {
    title: 'Compliance audit',
    date: 'Jun 22, 2026',
    description: 'Compliance posture against CIS, NIST, and ISO 27001 frameworks with gap analysis.',
    icon: 'bi-clipboard2-check',
    color: '#A78BFA',
    size: '2.1 MB',
    pages: 16,
  },
  {
    title: 'Patch validation',
    date: 'Jun 20, 2026',
    description: 'Verification report confirming applied patches and outstanding remediation items.',
    icon: 'bi-patch-check',
    color: '#34D399',
    size: '0.9 MB',
    pages: 6,
  },
];

const Reports = () => (
  <div className="srp-root">
    {/* Header */}
    <div className="srp-header">
      <div>
        <div className="srp-eyebrow">Documentation</div>
        <h1 className="srp-title">Reports</h1>
        <p className="srp-subtitle">Review generated vulnerability reports and executive summaries.</p>
      </div>
      <button className="srp-btn-primary"><i className="bi bi-plus-lg" />Create report</button>
    </div>

    {/* Cards */}
    <div className="srp-grid">
      {reports.map((r, i) => (
        <div className="srp-card" key={i}>
          <div className="srp-card-body">
            <div className="srp-card-top">
              <div className="srp-icon-wrap" style={{ background: `${r.color}18` }}>
                <i className={`bi ${r.icon}`} style={{ color: r.color }} />
              </div>
              <span className="srp-ready-badge"><span className="srp-ready-dot" />Ready</span>
            </div>
            <p className="srp-report-title">{r.title}</p>
            <p className="srp-report-date"><i className="bi bi-calendar3 me-1" />Generated {r.date}</p>
            <p className="srp-report-desc">{r.description}</p>
            <div className="srp-meta">
              <span className="srp-meta-item"><i className="bi bi-file-earmark" />{r.pages} pages</span>
              <span className="srp-meta-item"><i className="bi bi-hdd" />{r.size}</span>
            </div>
          </div>
          <div className="srp-card-footer">
            <button className="srp-btn-ghost"><i className="bi bi-eye" />View</button>
            <button className="srp-btn-dl"><i className="bi bi-download" />Download</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Reports;