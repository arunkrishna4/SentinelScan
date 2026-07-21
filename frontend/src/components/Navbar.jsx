import { Link, NavLink } from 'react-router-dom';
import '/src/assets/css/Navbar.css';
import useAuth from "../hooks/useAuth";


const navItems = [
  { path: '/', label: 'Dashboard', icon: 'bi-speedometer2' },
  { path: '/scan', label: 'New Scan', icon: 'bi-plus-circle' },
  { path: '/results', label: 'Results', icon: 'bi-file-earmark-bar-graph' },
  { path: '/history', label: 'History', icon: 'bi-clock-history' },
  { path: '/reports', label: 'Reports', icon: 'bi-folder2-open' },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  console.log(user);
  return (

    <nav className="navbar navbar-expand navbar-dark bg-dark border-bottom sticky-top" style={{ height: '64px' }}>
      <div className="container-fluid px-3 d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-4">
          {/* Desktop Navigation Icons */}
          <div className="d-none d-md-flex align-items-center gap-1 ms-2">
            {navItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded-3 d-flex align-items-center gap-2 transition-all ${isActive ? 'bg-secondary bg-opacity-25 text-white fw-medium' : 'text-white-50 hover-bg-dark'
                  }`
                }
                title={item.label}
              >
                <i className={`bi ${item.icon} fs-5`} />
                <span className="d-none d-xl-inline small">{item.label}</span>
              </NavLink>
            ))}
            <Link to="/" className="navbar-brand fw-bold d-flex align-items-center gap-2" style={{ marginLeft: '90px' }}>
              SentinelScan
            </Link>
          </div>
        </div>

        <div className="d-flex align-items-center gap-2">
          <button className="btn btn-dark btn-sm rounded-circle border-0 p-2 hover-bg-secondary bg-opacity-10">
            <i className="bi bi-bell text-white-50" />
          </button>

          <div className="vr mx-2 bg-white bg-opacity-10" style={{ height: '24px' }}></div>

          <div className="dropdown">
            <button
              className="btn btn-dark btn-sm d-flex align-items-center gap-2 border-0 px-2 py-1 rounded-pill hover-bg-secondary bg-opacity-10 dropdown-toggle hide-caret"
              type="button"
              id="profileMenu"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <div className="bg-info bg-opacity-20 text-info rounded-circle d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px' }}>
                <i className="bi bi-person-fill" />
              </div>
              <span className="text-white-50 small d-none d-sm-inline">{user?.displayName || "User"}</span>
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow-lg border-secondary border-opacity-25 bg-dark mt-2" aria-labelledby="profileMenu">
              <li className="px-3 py-2 border-bottom border-secondary border-opacity-10">
                <p className="small text-white-50 mb-0">Logged in as</p>
                <p className="small text-white fw-medium mb-0">{user?.email}</p>
              </li>
              <li><Link className="dropdown-item py-2 text-white-50 hover-text-white" to="/profile"><i className="bi bi-person me-2" />Profile</Link></li>
              <li><Link className="dropdown-item py-2 text-white-50 hover-text-white" to="/settings"><i className="bi bi-gear me-2" />Settings</Link></li>
              <li><hr className="dropdown-divider border-secondary border-opacity-10" /></li>
              <li><Link className="dropdown-item py-2 text-danger hover-bg-danger hover-bg-opacity-10" to="/login"><i className="bi bi-box-arrow-right me-2" />Sign Out</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
};

export default Navbar;
