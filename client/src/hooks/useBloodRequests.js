import { useState, useEffect } from 'react'
import {
  getAllBloodRequests,
  acceptBloodRequest,
  deleteBloodRequest,
} from '../services/bloodRequestService'

const useBloodRequests = () => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchRequests = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await getAllBloodRequests()
      setRequests(res.data)
    } catch (err) {
      setError(err.message || 'Failed to fetch requests')
    } finally {
      setLoading(false)
    }
  }

  const accept = async (id) => {
    await acceptBloodRequest(id)
    await fetchRequests()
  }

  const remove = async (id) => {
    await deleteBloodRequest(id)
    await fetchRequests()
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  return { requests, loading, error, accept, remove, refetch: fetchRequests }
}

export default useBloodRequests
