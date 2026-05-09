import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav style={{ background: '#c0392b', padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
      <Link to="/" style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.2rem', textDecoration: 'none' }}>
        🩸 BloodSync
      </Link>
      <Link to="/request" style={{ color: '#fff', textDecoration: 'none' }}>
        Request Blood
      </Link>
      <Link to="/admin/login" style={{ color: '#fff', textDecoration: 'none', marginLeft: 'auto' }}>
        Admin
      </Link>
    </nav>
  )
}

export default Navbar
