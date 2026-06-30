const ActivityTable = ({ activities }) => (
  <div className="card shadow-sm mb-4">
    <div className="card-header bg-white border-0">
      <h6 className="mb-0">Recent Activity</h6>
    </div>
    <div className="card-body p-0">
      <div className="list-group list-group-flush">
        {activities.map((activity, idx) => (
          <div key={idx} className="list-group-item py-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <div>
                <strong>{activity.action}</strong>
                <p className="mb-0 text-muted small">{activity.target}</p>
              </div>
              <span className="badge bg-secondary">{activity.time}</span>
            </div>
            <p className="mb-0 small">{activity.description}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ActivityTable;
