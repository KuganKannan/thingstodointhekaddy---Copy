import { useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { FiChevronDown, FiClock, FiCoffee, FiHome, FiMap, FiTruck } from 'react-icons/fi'

const iconMap = {
  travel: FiTruck,
  food: FiCoffee,
  rest: FiHome,
  sightseeing: FiMap,
  buffer: FiClock,
}

function ItineraryCard({ event, isActive }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = iconMap[event.type] || FiClock
  const isBuffer = event.type === 'buffer'

  return (
    <Motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-card overflow-hidden border p-4 ${
        isBuffer ? 'border-amber-300/60 bg-amber-200/10' : ''
      } ${isActive ? 'neon-ring border-neon/80 bg-neon/10' : ''}`}
    >
      <button
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-start justify-between gap-3 text-left"
      >
        <div>
          <p className={`text-xs font-semibold tracking-[0.24em] ${isBuffer ? 'text-amber-200' : 'text-neon/80'}`}>
            {event.timeLabel}
          </p>
          <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold text-white">
            <Icon className={isBuffer ? 'text-amber-200' : 'text-neon'} />
            {event.title}
          </h3>
          <p className="mt-2 text-sm text-slate-300">{event.description}</p>
          <p className="mt-1 text-xs text-slate-400">{event.location}</p>
        </div>
        <FiChevronDown className={`mt-1 transition ${expanded ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {expanded && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="pt-3"
          >
            <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-slate-300">
              {isBuffer
                ? 'Buffer slot: use this window for flexibility if the route shifts.'
                : `Scheduled around ${event.location}. Keep this slot flexible for traffic and weather.`}
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.article>
  )
}

export default ItineraryCard
