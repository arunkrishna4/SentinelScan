const PortTable = ({ ports }) => (
  <div className="table-responsive">
    <table className="table table-hover align-middle mb-0">
      <thead className="table-light">
        <tr>
          <th>Port</th>
          <th>Protocol</th>
          <th>Service</th>
          <th>Status</th>
          <th>Version</th>
        </tr>
      </thead>
      <tbody>
        {ports.map((port, index) => (
          <tr key={index}>
            <td>{port.port}</td>
            <td>{port.protocol}</td>
            <td>{port.service}</td>
            <td><span className={`badge ${port.status === 'open' ? 'bg-success' : 'bg-secondary'}`}>{port.status}</span></td>
            <td>{port.version}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default PortTable;
