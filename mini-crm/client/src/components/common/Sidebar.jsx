import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/helpers';
import './Sidebar.css';

const NAV = [
  { to: '/',       label: 'Dashboard', icon: '⊞' },
  { to: '/leads',  label: 'Leads',     icon: '◈' },
  { to: '/leads/new', label: 'Add Lead', icon: '+' },
];

const Sidebar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <span>CRM</span>
        </div>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">Mini CRM</span>
          <span className="sidebar-brand-tag">Lead Manager</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <p className="sidebar-section-label">Menu</p>
        {NAV.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{getInitials(user?.name)}</div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{user?.name}</span>
            <span className="sidebar-user-role">{isAdmin ? 'Admin' : 'Viewer'}</span>
          </div>
        </div>
        <button className="sidebar-logout btn-ghost btn btn-sm" onClick={handleLogout} title="Sign out">
          ⎋
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
