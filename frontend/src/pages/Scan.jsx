import ScanForm from '../components/ScanForm';
import TerminalPanel from '../components/TerminalPanel';
import '/src/assets/css/Scan.css';

const scanResults = [
  { port: 22, protocol: 'tcp', service: 'ssh', status: 'open', version: 'OpenSSH 8.2p1' },
  { port: 80, protocol: 'tcp', service: 'http', status: 'open', version: 'nginx 1.22' },
  { port: 443, protocol: 'tcp', service: 'https', status: 'open', version: 'nginx 1.22' },
  { port: 3306, protocol: 'tcp', service: 'mysql', status: 'closed', version: 'N/A' },
];

const stages = [
  { label: 'Host discovery', status: 'Completed' },
  { label: 'Port scan', status: 'In progress' },
  { label: 'Vulnerability analysis', status: 'Queued' },
];

const stageColor = {
  Completed: { color: '#34D399', bg: 'rgba(52,211,153,0.1)' },
  'In progress': { color: '#FBBF24', bg: 'rgba(251,191,36,0.1)' },
  Queued: { color: '#475569', bg: 'rgba(71,85,105,0.15)' },
};

const Scan = () => (
  <div className="sc-root">
    <div className="sc-header">
      <div>
        <div className="sc-eyebrow">Active scan</div>
        <h1 className="sc-title">New scan</h1>
        <p className="sc-subtitle">Set up a scan and monitor progress in real-time.</p>
      </div>
      <div className="sc-header-actions">
        <button className="sc-btn-ghost"><i className="bi bi-upload" />Import targets</button>
        <button className="sc-btn-primary"><i className="bi bi-clock-history" />View history</button>
      </div>
    </div>

    <div className="sc-grid">
      <div>
        <div className="sc-card">
          <div className="sc-card-header"><p className="sc-card-title">Scan configuration</p></div>
          <div className="sc-card-body">
            <ScanForm />
          </div>
        </div>

        <div className="sc-card">
          <div className="sc-card-header">
            <p className="sc-card-title">Live scan progress</p>
            <span className="sc-running"><span className="sc-running-dot" />Running</span>
          </div>
          <div className="sc-card-body">
            <div className="sc-progress-top">
              <span className="sc-progress-target">192.168.1.20</span>
              <span style={{ fontSize: 12, color: '#475569' }}>68%</span>
            </div>
            <div className="sc-progress-bar-bg">
              <div className="sc-progress-bar-fill" />
            </div>
            {stages.map(s => (
              <div className="sc-stage-row" key={s.label}>
                <span className="sc-stage-label">{s.label}</span>
                <span className="sc-stage-badge" style={{ color: stageColor[s.status].color, background: stageColor[s.status].bg }}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="sc-card">
          <div className="sc-card-header">
            <p className="sc-card-title">Terminal output</p>
            <span style={{ fontSize: 11, color: '#334155', fontFamily: 'monospace' }}>LIVE</span>
          </div>
          <div style={{ padding: '16px' }}>
            <TerminalPanel />
          </div>
        </div>

        <div className="sc-card">
          <div className="sc-card-header"><p className="sc-card-title">Open port summary</p></div>
          <table className="sc-table">
            <thead>
              <tr>
                <th>Port</th>
                <th>Service</th>
                <th>Status</th>
                <th>Version</th>
              </tr>
            </thead>
            <tbody>
              {scanResults.map(p => (
                <tr key={p.port}>
                  <td><span className="sc-mono">{p.port}</span></td>
                  <td><span className="sc-service">{p.service}</span></td>
                  <td><span className={p.status === 'open' ? 'sc-open' : 'sc-closed'}>{p.status}</span></td>
                  <td><span className="sc-version">{p.version}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

export default Scan;