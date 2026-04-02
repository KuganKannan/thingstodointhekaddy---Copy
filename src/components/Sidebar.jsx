import { motion as Motion } from 'framer-motion'
import { FiDownloadCloud } from 'react-icons/fi'

function Sidebar({ navItems, activeSection, setActiveSection, onSave }) {
  return (
    <>
      <div className="glass-card mb-4 flex gap-2 overflow-x-auto p-2 lg:hidden">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = activeSection === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
                active
                  ? 'border-neon/70 bg-neon/15 text-neon'
                  : 'border-white/10 bg-white/5 text-slate-300'
              }`}
            >
              <Icon className="text-sm" />
              {item.label}
            </button>
          )
        })}
      </div>

      <aside className="glass-card sticky top-6 hidden h-fit w-64 p-4 lg:block">
        <p className="font-orbitron text-lg text-neon">Kaddy Planner</p>
        <p className="mt-1 text-sm text-slate-300/80">Live itinerary control panel</p>

        <nav className="mt-5 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = activeSection === item.id
            return (
              <Motion.button
                key={item.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveSection(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-sm transition ${
                  active
                    ? 'border-neon/70 bg-neon/15 text-neon neon-ring'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-neon/40 hover:text-neon'
                }`}
              >
                <Icon className="text-base" />
                {item.label}
              </Motion.button>
            )
          })}
        </nav>

        <button
          onClick={onSave}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-neon/60 bg-neon/20 px-4 py-2 text-sm font-medium text-neon transition hover:bg-neon/30"
        >
          <FiDownloadCloud />
          Save Itinerary
        </button>
      </aside>
    </>
  )
}

export default Sidebar
