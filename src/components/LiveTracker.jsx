import { useEffect, useRef, useState } from 'react'
import { motion as Motion } from 'framer-motion'

function LiveTracker({ tripStarted, onTrackingUpdate }) {
  const watchIdRef = useRef(null)
  const [error, setError] = useState('')
  const [permissionState, setPermissionState] = useState('idle')

  useEffect(() => {
    if (!tripStarted) {
      return
    }

    if (!navigator.geolocation) {
      onTrackingUpdate({ error: 'Geolocation is not supported in this browser.' })
      return
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        setError('')
        setPermissionState('granted')
        const coords = [position.coords.latitude, position.coords.longitude]
        console.log('current location', coords)

        onTrackingUpdate({
          userPosition: coords,
          error: '',
        })
      },
      (geoError) => {
        let message = 'Unable to fetch your location.'
        if (geoError.code === 1) {
          message = 'Permission denied. Enable location access to use live tracking.'
          setPermissionState('denied')
        }
        if (geoError.code === 2) {
          message = 'Location unavailable. Try moving to an open area.'
        }
        if (geoError.code === 3) {
          message = 'Location request timed out. Retrying automatically.'
        }

        setError(message)
        onTrackingUpdate({ error: message })
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 3000,
      },
    )

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
      }
    }
  }, [tripStarted, onTrackingUpdate])

  return (
    <Motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-orbitron text-lg text-neon">LiveTracker</h3>
        <span className="text-xs text-slate-300">
          {tripStarted ? 'Tracking active' : 'Tracking idle'}
        </span>
      </div>

      {!tripStarted && (
        <p className="mt-2 text-sm text-slate-300">Press Start Trip to begin real-time tracking.</p>
      )}

      {permissionState === 'denied' && (
        <div className="mt-3 rounded-xl border border-red-400/50 bg-red-500/10 p-3 text-sm text-red-200">
          Permission denied. Please allow location access in your browser settings.
        </div>
      )}

      {error && (
        <div className="mt-3 rounded-xl border border-amber-300/40 bg-amber-500/10 p-3 text-sm text-amber-100">
          {error}
        </div>
      )}
    </Motion.div>
  )
}

export default LiveTracker
