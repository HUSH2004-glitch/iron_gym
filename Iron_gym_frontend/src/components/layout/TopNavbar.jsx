import React from 'react';
import { Menu, Bell, Search, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const TopNavbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <header className="top-navbar">
      <div className="navbar-left">
        <button className="toggle-btn" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <div className="search-bar" style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-elevated)', padding: '0.5rem 1rem', borderRadius: 'var(--border-radius-full)', marginLeft: '1rem' }}>
          <Search size={18} style={{ color: 'var(--text-secondary)', marginRight: '0.5rem' }} />
          <input type="text" placeholder="Search..." style={{ border: 'none', background: 'transparent', outline: 'none', color: 'var(--text-primary)', padding: 0 }} />
        </div>
      </div>
      
      <div className="navbar-right">
        <button className="toggle-btn" style={{ position: 'relative' }}>
          <Bell size={20} />
          <span className="badge badge-active" style={{ position: 'absolute', top: -5, right: -5, padding: '0.1rem 0.3rem', fontSize: '0.6rem' }}>3</span>
        </button>
        <div className="user-profile">
          <div className="avatar" style={{ background: 'var(--accent-primary)', color: 'var(--text-inverse)', fontWeight: 'bold' }}>
            {getInitials(user?.name)}
          </div>
          <div className="user-info" style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="user-name" style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user?.name || 'Admin'}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user?.role || 'Staff'}</span>
          </div>
        </div>
        <button className="toggle-btn" onClick={handleLogout} title="Logout" style={{ color: 'var(--status-error)' }}>
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default TopNavbar;

