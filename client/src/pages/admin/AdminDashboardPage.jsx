import AdminLayout from '../../components/layout/AdminLayout'
import useDonorCount from '../../hooks/useDonorCount'
import useBloodRequests from '../../hooks/useBloodRequests'

const StatCard = ({ label, value, color }) => (
  <div style={{
    background: '#fff',
    borderRadius: '8px',
    padding: '1.5rem 2rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    borderLeft: `5px solid ${color}`,
    minWidth: '180px',
  }}>
    <p style={{ margin: 0, color: '#888', fontSize: '0.9rem' }}>{label}</p>
    <h2 style={{ margin: '0.5rem 0 0', color, fontSize: '2rem' }}>{value}</h2>
  </div>
)

const AdminDashboardPage = () => {
  const { total: donorTotal, loading: donorLoading } = useDonorCount()
  const { requests, loading: requestsLoading } = useBloodRequests()

  return (
    <AdminLayout>
      <h2 style={{ marginBottom: '2rem' }}>Dashboard</h2>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        <StatCard
          label="Total Donors"
          value={donorLoading ? '...' : donorTotal}
          color="#27ae60"
        />
        <StatCard
          label="Pending Requests"
          value={requestsLoading ? '...' : requests.length}
          color="#c0392b"
        />
      </div>
    </AdminLayout>
  )
}

export default AdminDashboardPage
