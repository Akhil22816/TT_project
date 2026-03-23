import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="nav-bar">
      <div>
        <h2 style={{ margin: 0, fontSize: '1.5rem' }} className="text-gradient">GovConnect</h2>
      </div>
      
      <div className="nav-links" style={{ alignItems: 'center' }}>
        <span style={{ color: 'var(--text-muted)' }}>
          Welcome, <strong style={{ color: 'var(--text-main)' }}>{user?.name}</strong> ({user?.role})
        </span>
        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
