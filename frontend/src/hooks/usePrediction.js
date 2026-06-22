// src/hooks/usePrediction.js
import { useState, useCallback } from 'react'
import { predictPlayer } from '../lib/api'
import { mockPredictPlayer } from '../lib/mockPredict'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export function usePrediction() {
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [error, setError] = useState(null)
  const [usingFallback, setUsingFallback] = useState(false)

  const run = useCallback(async (stats) => {
    setStatus('loading')
    setError(null)

    if (USE_MOCK) {
      const data = await mockPredictPlayer(stats)
      setResult(data)
      setUsingFallback(true)
      setStatus('success')
      return
    }

    try {
      const data = await predictPlayer(stats)
      setResult(data)
      setUsingFallback(false)
      setStatus('success')
    } catch (err) {
      // Backend not reachable yet — fall back to mock so the UI stays usable
      // while models are still being wired up.
      try {
        const data = await mockPredictPlayer(stats)
        setResult(data)
        setUsingFallback(true)
        setStatus('success')
      } catch {
        setError(err.message || 'Prediction failed')
        setStatus('error')
      }
    }
  }, [])

  const reset = useCallback(() => {
    setResult(null)
    setStatus('idle')
    setError(null)
  }, [])

  return { result, status, error, usingFallback, run, reset }
}
