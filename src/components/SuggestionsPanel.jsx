import { useEffect, useState } from 'react'
import axios from 'axios'
import { motion as Motion } from 'framer-motion'
import { FiCloud, FiMapPin, FiStar } from 'react-icons/fi'
import SkeletonCard from './SkeletonCard'

const attractions = [
  'Elephant Junction Experience',
  'Spice Plantation Tour',
  'Pandikuzhi Viewpoint',
  'Thekkady Market Street',
]

const foodOptions = [
  'Grandma Cafe - Kerala Breakfast',
  'Ebony Cafe - Continental & Local',
  'Annapoorna Veg House',
  'Spice Route Grill',
]

function SuggestionsPanel() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          'https://api.open-meteo.com/v1/forecast?latitude=9.60&longitude=77.16&current=temperature_2m,weather_code',
        )
        setWeather(response.data.current)
      } catch {
        setWeather(null)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [])

  return (
    <section className="glass-card p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-orbitron text-2xl text-neon">Smart Suggestions</h2>
        <FiStar className="text-neon" />
      </div>

      {loading ? (
        <SkeletonCard />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <Motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-white">
              <FiMapPin className="text-neon" /> Nearby Attractions
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {attractions.map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>
          </Motion.div>

          <Motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-white">
              <FiStar className="text-neon" /> Food Picks
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {foodOptions.map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-neon/40 bg-neon/10 p-4 md:col-span-2"
          >
            <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-neon">
              <FiCloud /> Live Weather (Thekkady)
            </h3>
            <p className="text-sm text-slate-200">
              {weather
                ? `${weather.temperature_2m}°C right now. Good conditions for boating and trail walks.`
                : 'Weather unavailable right now. Carry a light jacket and stay flexible.'}
            </p>
          </Motion.div>
        </div>
      )}
    </section>
  )
}

export default SuggestionsPanel
