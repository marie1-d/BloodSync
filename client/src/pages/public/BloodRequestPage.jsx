import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import { submitBloodRequest } from '../../services/bloodRequestService'

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const URGENCY_LEVELS = ['Low', 'Medium', 'High', 'Critical']

const initialForm = {
  patientName: '',
  patientAge: '',
  patientGender: '',
  patientEmail: '',
  patientAddress: '',
  dateRequested: '',
  requestedBloodType: '',
  patientCondition: '',
  urgency: '',
  hospital: '',
  doctorName: '',
  additionalInfo: '',
}

const BloodRequestPage = () => {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ loading: false, error: '', success: '' })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ loading: true, error: '', success: '' })
    try {
      await submitBloodRequest(form)
      setStatus({ loading: false, error: '', success: 'Blood request submitted successfully!' })
      setForm(initialForm)
      setTimeout(() => navigate('/'), 2000)
    } catch (err) {
      setStatus({
        loading: false,
        error: err.response?.data?.message || 'Submission failed. Please try again.',
        success: '',
      })
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '0.5rem',
    marginTop: '0.25rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    boxSizing: 'border-box',
  }

  const fieldStyle = { marginBottom: '1rem' }

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: '700px', margin: '2rem auto', padding: '0 1rem' }}>
        <h2 style={{ color: '#c0392b' }}>Submit a Blood Request</h2>

        {status.success && <p style={{ color: 'green' }}>{status.success}</p>}
        {status.error && <p style={{ color: 'red' }}>{status.error}</p>}

        <form onSubmit={handleSubmit}>
          {/* Patient Info */}
          <div style={fieldStyle}>
            <label>Patient Name</label>
            <input name="patientName" value={form.patientName} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={fieldStyle}>
              <label>Age</label>
              <input type="number" name="patientAge" value={form.patientAge} onChange={handleChange} required style={inputStyle} />
            </div>
            <div style={fieldStyle}>
              <label>Gender</label>
              <select name="patientGender" value={form.patientGender} onChange={handleChange} required style={inputStyle}>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div style={fieldStyle}>
            <label>Email</label>
            <input type="email" name="patientEmail" value={form.patientEmail} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={fieldStyle}>
            <label>Address</label>
            <input name="patientAddress" value={form.patientAddress} onChange={handleChange} required style={inputStyle} />
          </div>

          {/* Medical Info */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={fieldStyle}>
              <label>Blood Type Needed</label>
              <select name="requestedBloodType" value={form.requestedBloodType} onChange={handleChange} required style={inputStyle}>
                <option value="">Select</option>
                {BLOOD_TYPES.map((bt) => <option key={bt}>{bt}</option>)}
              </select>
            </div>
            <div style={fieldStyle}>
              <label>Urgency</label>
              <select name="urgency" value={form.urgency} onChange={handleChange} required style={inputStyle}>
                <option value="">Select</option>
                {URGENCY_LEVELS.map((u) => <option key={u}>{u}</option>)}
              </select>
            </div>
          </div>
          <div style={fieldStyle}>
            <label>Patient Condition</label>
            <input name="patientCondition" value={form.patientCondition} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={fieldStyle}>
            <label>Hospital</label>
            <input name="hospital" value={form.hospital} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={fieldStyle}>
            <label>Doctor Name</label>
            <input name="doctorName" value={form.doctorName} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={fieldStyle}>
            <label>Date Requested</label>
            <input type="date" name="dateRequested" value={form.dateRequested} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={fieldStyle}>
            <label>Additional Info</label>
            <textarea name="additionalInfo" value={form.additionalInfo} onChange={handleChange} required rows={4} style={inputStyle} />
          </div>

          <button
            type="submit"
            disabled={status.loading}
            style={{
              width: '100%',
              padding: '0.75rem',
              background: '#c0392b',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontSize: '1rem',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            {status.loading ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </main>
    </>
  )
}

export default BloodRequestPage
