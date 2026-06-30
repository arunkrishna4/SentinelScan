const StatCard = ({ title, value, icon, trend }) => (
  <div className="card stat-card border-0 shadow-sm">
    <div className="card-body d-flex align-items-center justify-content-between">
      <div>
        <h6 className="text-uppercase text-muted mb-2">{title}</h6>
        <h3 className="mb-0">{value}</h3>
      </div>
      <div className="stat-icon rounded-circle bg-primary bg-opacity-15 text-primary p-3">
        <i className={`bi ${icon} fs-4`} />
      </div>
    </div>
    {trend && <div className="card-footer bg-transparent border-0 text-success small">{trend}</div>}
  </div>
);

export default StatCard;
