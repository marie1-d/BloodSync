import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const AdminSidebar = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <aside style={{
      width: '220px',
      minHeight: '100vh',
      background: '#2c3e50',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem 1rem',
      gap: '1rem',
    }}>
      <h2 style={{ marginBottom: '2rem' }}>🩸 Admin</h2>
      <Link to="/admin/dashboard" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Dashboard</Link>
      <Link to="/admin/requests" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Blood Requests</Link>
      <button
        onClick={handleLogout}
        style={{
          marginTop: 'auto',
          background: '#c0392b',
          color: '#fff',
          border: 'none',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Logout
      </button>
    </aside>
  )
}

export default AdminSidebar
