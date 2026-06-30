import PortTable from '../components/PortTable';
import '/src/assets/css/Results.css';

const openPorts = [
  { port: 22, protocol: 'tcp', service: 'ssh', status: 'open', version: 'OpenSSH 8.2p1' },
  { port: 80, protocol: 'tcp', service: 'http', status: 'open', version: 'nginx 1.22.1' },
  { port: 443, protocol: 'tcp', service: 'https', status: 'open', version: 'nginx 1.22.1' },
  { port: 3389, protocol: 'tcp', service: 'rdp', status: 'open', version: 'Microsoft Terminal Services' },
];

const recommendations = [
  { text: 'Update SSH to remove weak ciphers and enforce key-based authentication.', severity: 'high' },
  { text: 'Disable unused services on the target host.', severity: 'medium' },
  { text: 'Apply TLS 1.3 and strong cipher suites to web endpoints.', severity: 'high' },
  { text: 'Review firewall rules for exposed management ports.', severity: 'critical' },
];

const severityColor = { critical: '#FF4C6A', high: '#FB923C', medium: '#FBBF24', low: '#34D399' };

const Results = () => (
  <div className="srs-root">
    {/* Header */}
    <div className="srs-header">
      <div>
        <div className="srs-eyebrow">SCN-0412 · 10.0.0.21</div>
        <h1 className="srs-title">Scan results</h1>
        <p className="srs-subtitle">Detailed assessment with remediation guidance.</p>
      </div>
      <div className="srs-header-actions">
        <button className="srs-btn-ghost"><i className="bi bi-file-earmark-pdf" />Export PDF</button>
        <button className="srs-btn-primary"><i className="bi bi-download" />Download CSV</button>
      </div>
    </div>

    <div className="srs-grid">
      {/* Left column */}
      <div>
        {/* Score + summary */}
        <div className="srs-card">
          <div className="srs-card-header"><p className="srs-card-title">Scan summary</p></div>
          <div className="srs-card-body">
            <div className="srs-top-grid">
              <div className="srs-score-box">
                <span className="srs-score-num">82</span>
                <span className="srs-score-label">Risk score</span>
              </div>
              <div className="srs-summary-box">
                <p className="srs-summary-text">Multiple medium and high severity issues detected across the target surface. Review open ports and apply remediation steps before the next scan.</p>
                <div className="srs-summary-stats">
                  <div className="srs-stat-pill">
                    <span className="srs-stat-num" style={{ color: '#FF4C6A' }}>4</span>
                    <span className="srs-stat-lbl">Critical</span>
                  </div>
                  <div className="srs-stat-pill">
                    <span className="srs-stat-num" style={{ color: '#FB923C' }}>11</span>
                    <span className="srs-stat-lbl">High risks</span>
                  </div>
                  <div className="srs-stat-pill">
                    <span className="srs-stat-num" style={{ color: '#FBBF24' }}>23</span>
                    <span className="srs-stat-lbl">Open vulns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Port table */}
        <div className="srs-card">
          <div className="srs-card-header"><p className="srs-card-title">Service & version details</p></div>
          <table className="srs-table">
            <thead>
              <tr>
                <th>Port</th>
                <th>Protocol</th>
                <th>Service</th>
                <th>Status</th>
                <th>Version</th>
              </tr>
            </thead>
            <tbody>
              {openPorts.map(p => (
                <tr key={p.port}>
                  <td><span className="srs-mono">{p.port}</span></td>
                  <td><span className="srs-version">{p.protocol.toUpperCase()}</span></td>
                  <td><span className="srs-service">{p.service}</span></td>
                  <td><span className="srs-open-badge">Open</span></td>
                  <td><span className="srs-version">{p.version}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right column */}
      <div>
        {/* Recommendations */}
        <div className="srs-card">
          <div className="srs-card-header"><p className="srs-card-title">Recommendations</p></div>
          <div className="srs-card-body">
            {recommendations.map((r, i) => (
              <div className="srs-rec-item" key={i}>
                <div className="srs-rec-dot" style={{ background: severityColor[r.severity] }} />
                <span className="srs-rec-text">{r.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metadata */}
        <div className="srs-card">
          <div className="srs-card-header"><p className="srs-card-title">Scan metadata</p></div>
          <div className="srs-card-body">
            {[
              ['Target', '10.0.0.21'],
              ['Started', 'Jun 25, 2026 · 14:12 UTC'],
              ['Elapsed', '18m 42s'],
            ].map(([label, value]) => (
              <div className="srs-meta-row" key={label}>
                <span className="srs-meta-label">{label}</span>
                <span className="srs-meta-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Results;