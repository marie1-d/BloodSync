import Navbar from '../../components/layout/Navbar'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <>
      <Navbar />
      <main style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#c0392b' }}>🩸 BloodSync</h1>
        <p style={{ fontSize: '1.2rem', color: '#555', maxWidth: '600px', margin: '1rem auto' }}>
          Connecting patients in need with blood donors. Fast, simple, and life-saving.
        </p>
        <Link
          to="/request"
          style={{
            display: 'inline-block',
            marginTop: '2rem',
            padding: '0.75rem 2rem',
            background: '#c0392b',
            color: '#fff',
            borderRadius: '6px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          Request Blood Now
        </Link>
      </main>
    </>
  )
}

export default HomePage
