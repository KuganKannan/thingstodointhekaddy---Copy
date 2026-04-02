import { useEffect, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import ItineraryCard from './ItineraryCard'
import SkeletonCard from './SkeletonCard'

function ItineraryTimeline({ itinerary, currentEventId }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-4">
      {loading
        ? Array.from({ length: 3 }).map((_, idx) => <SkeletonCard key={idx} />)
        : itinerary.map((day, dayIndex) => (
            <Motion.section
              key={day.day}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dayIndex * 0.1 }}
              className="glass-card p-4"
            >
              <div className="mb-4 flex items-end justify-between border-b border-white/10 pb-3">
                <h2 className="font-orbitron text-2xl text-neon">{day.day}</h2>
                <p className="text-sm text-slate-300">{day.date}</p>
              </div>

              <div className="space-y-3">
                {day.events.map((event) => (
                  <ItineraryCard key={event.id} event={event} isActive={event.id === currentEventId} />
                ))}
              </div>
            </Motion.section>
          ))}
    </div>
  )
}

export default ItineraryTimeline
