import { motion as Motion } from 'framer-motion'

const statusMap = {
  'en-route': {
    title: 'En route to Thekkady',
    emoji: '🚗',
    tone: 'text-sky-300 border-sky-300/40 bg-sky-500/10',
  },
  near: {
    title: 'Almost there!',
    emoji: '📍',
    tone: 'text-amber-200 border-amber-300/50 bg-amber-500/10',
  },
  arrived: {
    title: 'Arrived in Thekkady',
    emoji: '✅',
    tone: 'text-neon border-neon/60 bg-neon/15',
  },
}

function StatusCard({ status, distanceKm, etaMinutes }) {
  const card = statusMap[status] || statusMap['en-route']

  return (
    <Motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-card border p-4 ${card.tone}`}
    >
      <p className="font-orbitron text-lg">
        {card.emoji} {card.title}
      </p>
      <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-100">
        <p>📍 Distance left: {distanceKm.toFixed(2)} km</p>
        <p>⏱️ Time remaining to Thekkady: {etaMinutes} minutes</p>
      </div>
    </Motion.div>
  )
}

export default StatusCard
