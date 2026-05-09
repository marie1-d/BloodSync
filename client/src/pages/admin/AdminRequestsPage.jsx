import AdminLayout from '../../components/layout/AdminLayout'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'
import useBloodRequests from '../../hooks/useBloodRequests'
import { formatDate, getUrgencyLabel } from '../../utils/formatters'

const AdminRequestsPage = () => {
  const { requests, loading, error, accept, remove } = useBloodRequests()

  const btnStyle = (bg) => ({
    padding: '0.35rem 0.8rem',
    background: bg,
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.85rem',
  })

  return (
    <AdminLayout>
      <h2 style={{ marginBottom: '1.5rem' }}>Blood Requests</h2>

      {loading && <LoadingSpinner message="Loading requests..." />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && requests.length === 0 && (
        <p style={{ color: '#888' }}>No pending blood requests.</p>
      )}

      {!loading && requests.length > 0 && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
            <thead style={{ background: '#c0392b', color: '#fff' }}>
              <tr>
                {['Patient', 'Age', 'Gender', 'Blood Type', 'Hospital', 'Urgency', 'Date', 'Actions'].map((h) => (
                  <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {requests.map((req, i) => {
                const urgency = getUrgencyLabel(req.urgency)
                return (
                  <tr key={req.id} style={{ background: i % 2 === 0 ? '#fff' : '#fdf2f2' }}>
                    <td style={{ padding: '0.75rem 1rem' }}>{req.patientName}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>{req.patientAge}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>{req.patientGender}</td>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 'bold', color: '#c0392b' }}>{req.requestedBloodType}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>{req.hospital}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <span style={{ color: urgency.color, fontWeight: 'bold' }}>{urgency.label}</span>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', whiteSpace: 'nowrap' }}>{formatDate(req.dateRequested)}</td>
                    <td style={{ padding: '0.75rem 1rem', display: 'flex', gap: '0.5rem' }}>
                      <button style={btnStyle('#27ae60')} onClick={() => accept(req.id)}>Accept</button>
                      <button style={btnStyle('#c0392b')} onClick={() => remove(req.id)}>Delete</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  )
}

export default AdminRequestsPage
