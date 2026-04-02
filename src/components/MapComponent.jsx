import { useEffect, useMemo, useRef, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from 'react-leaflet'
import { fetchRoadRoute } from '../services/routeService'
import { destinations, getSmartStatus } from '../utils/tripUtils'

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function AutoCenter({ userPosition }) {
  const map = useMap()

  useEffect(() => {
    if (userPosition) {
      map.setView(userPosition, 12, { animate: true })
    }
  }, [userPosition, map])

  return null
}

function MapComponent({ userPosition, tripStarted, trackingError, onEtaUpdate, onNearDestination }) {
  const [mapReady, setMapReady] = useState(false)
  const [fullRoute, setFullRoute] = useState([])
  const [liveRoute, setLiveRoute] = useState([])
  const [routeError, setRouteError] = useState('')
  const nearedToastShown = useRef(false)

  const staticPoints = useMemo(
    () => [
      { name: 'Start: Watrap', position: destinations.watrap },
      { name: 'Destination: Thekkady', position: destinations.thekkady },
      { name: 'Rose Garden', position: destinations.roseGarden },
      { name: 'Periyar National Park', position: destinations.periyarPark },
      { name: 'Kalaripayattu Naren', position: destinations.kalariNaren },
    ],
    [],
  )

  useEffect(() => {
    if (!mapReady) return

    const loadFullRoute = async () => {
      try {
        setRouteError('')
        const response = await fetchRoadRoute(destinations.watrap, destinations.thekkady)
        console.log('route response', response.raw)
        console.log('decoded polyline length', response.geometry.length)
        setFullRoute(response.geometry)
      } catch (error) {
        setRouteError(error.message)
      }
    }

    loadFullRoute()
  }, [mapReady])

  useEffect(() => {
    if (!mapReady || !tripStarted || !userPosition) return

    const loadLiveRoute = async () => {
      try {
        setRouteError('')
        const response = await fetchRoadRoute(userPosition, destinations.thekkady)
        console.log('route response', response.raw)
        console.log('decoded polyline length', response.geometry.length)

        setLiveRoute(response.geometry)

        const distanceKm = response.distanceMeters / 1000
        const etaMinutes = Math.round(response.durationSeconds / 60)
        const status = getSmartStatus(distanceKm)

        if (distanceKm < 5 && !nearedToastShown.current) {
          nearedToastShown.current = true
          onNearDestination()
        }

        onEtaUpdate({
          distanceKm,
          etaMinutes,
          status,
        })
      } catch (error) {
        setRouteError(error.message)
      }
    }

    loadLiveRoute()
  }, [mapReady, tripStarted, userPosition, onEtaUpdate, onNearDestination])

  return (
    <Motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-orbitron text-2xl text-neon">Floating Route Panel</h2>
        <p className="text-sm text-slate-300">Watrap to Thekkady</p>
      </div>

      {!tripStarted && (
        <div className="mb-3 rounded-xl border border-neon/40 bg-neon/10 p-3 text-sm text-neon">
          Start Trip to enable moving user marker and live ETA updates.
        </div>
      )}

      {trackingError && (
        <div className="mb-3 rounded-xl border border-amber-300/40 bg-amber-500/10 p-3 text-sm text-amber-100">
          {trackingError}
        </div>
      )}

      {routeError && (
        <div className="mb-3 rounded-xl border border-red-300/40 bg-red-500/10 p-3 text-sm text-red-200">
          {routeError}
        </div>
      )}

      <div className="mb-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full border border-neon/50 bg-neon/10 px-3 py-1 text-neon">
          Route from Watrap to Thekkady
        </span>
        <span className="rounded-full border border-sky-300/40 bg-sky-500/10 px-3 py-1 text-sky-200">
          Your live route
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/30">
        <MapContainer
          center={destinations.watrap}
          zoom={10}
          className="h-[420px] w-full"
          whenReady={() => setMapReady(true)}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {fullRoute.length > 0 && (
            <Polyline positions={fullRoute} pathOptions={{ color: '#00ff88', weight: 5, opacity: 0.85 }} />
          )}

          {liveRoute.length > 0 && (
            <Polyline positions={liveRoute} pathOptions={{ color: '#38bdf8', weight: 4, opacity: 0.85 }} />
          )}

          {staticPoints.map((point) => (
            <Marker key={point.name} position={point.position}>
              <Popup>{point.name}</Popup>
            </Marker>
          ))}

          {userPosition && (
            <Marker position={userPosition}>
              <Tooltip permanent direction="top">
                You
              </Tooltip>
              <Popup>You are here</Popup>
            </Marker>
          )}

          <AutoCenter userPosition={userPosition} />
        </MapContainer>
      </div>
    </Motion.section>
  )
}

export default MapComponent
