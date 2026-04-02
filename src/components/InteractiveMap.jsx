import { useEffect, useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet'
import SkeletonCard from './SkeletonCard'

const points = {
  watrap: [9.4506, 77.6744],
  stopOne: [9.6749, 77.2345],
  stopTwo: [9.5959, 77.1603],
  hotel: [9.6017, 77.1590],
  periyar: [9.4625, 77.2366],
}

const routePath = [points.watrap, points.stopOne, points.stopTwo, points.hotel, points.periyar]

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function InteractiveMap() {
  const [loading, setLoading] = useState(true)
  const [userLocation, setUserLocation] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 850)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!navigator.geolocation) return

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation([position.coords.latitude, position.coords.longitude])
      },
      () => {
        setUserLocation(null)
      },
    )
  }, [])

  const center = useMemo(() => points.stopOne, [])

  return (
    <section className="glass-card p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-orbitron text-2xl text-neon">Interactive Route</h2>
        <p className="text-sm text-slate-300">Watrap to Thekkady</p>
      </div>

      {loading ? (
        <SkeletonCard />
      ) : (
        <Motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden rounded-2xl">
          <MapContainer center={center} zoom={10} className="h-[360px] w-full">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Polyline positions={routePath} pathOptions={{ color: '#00ff88', weight: 5, opacity: 0.8 }} />

            <Marker position={points.watrap}>
              <Popup>Watrap Start</Popup>
            </Marker>
            <Marker position={points.stopOne}>
              <Popup>Stop 1: Cumbum Viewpoint</Popup>
            </Marker>
            <Marker position={points.stopTwo}>
              <Popup>Stop 2: Tea Break</Popup>
            </Marker>
            <Marker position={points.hotel}>
              <Popup>Hotel Check-in</Popup>
            </Marker>
            <Marker position={points.periyar}>
              <Popup>Periyar National Park</Popup>
            </Marker>

            {userLocation && (
              <Marker position={userLocation}>
                <Popup>Your current location</Popup>
              </Marker>
            )}
          </MapContainer>
        </Motion.div>
      )}
    </section>
  )
}

export default InteractiveMap
