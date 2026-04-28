import { useState, useEffect } from 'react'
import { getProperties } from '../services/propertyService'

export function useProperties(filters = {}) {
  const [properties, setProperties] = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    getProperties(filters)
      .then((data) => { if (!cancelled) setProperties(data) })
      .catch((e)   => { if (!cancelled) setError(e.message) })
      .finally(()  => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [JSON.stringify(filters)])

  return { properties, setProperties, loading, error }
}