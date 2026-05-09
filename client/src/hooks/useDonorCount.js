import { useState, useEffect } from 'react'
import { getDonorCount } from '../services/donorService'

const useDonorCount = () => {
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    getDonorCount()
      .then((res) => setTotal(res.data.total))
      .catch(() => setTotal(0))
      .finally(() => setLoading(false))
  }, [])

  return { total, loading }
}

export default useDonorCount
