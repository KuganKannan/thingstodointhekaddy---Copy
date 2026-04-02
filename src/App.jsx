import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { ToastContainer, toast } from 'react-toastify'
import { FiCompass, FiMapPin, FiMessageSquare, FiPlayCircle, FiStar } from 'react-icons/fi'
import Sidebar from './components/Sidebar'
import ItineraryTimeline from './components/ItineraryTimeline'
import MapComponent from './components/MapComponent'
import LiveTracker from './components/LiveTracker'
import StatusCard from './components/StatusCard'
import SuggestionsPanel from './components/SuggestionsPanel'
import Chatbot from './components/Chatbot'
import itineraryData from './data/itinerary.json'
import { getCurrentEventId, getUpcomingEventWithin } from './utils/tripUtils'

function App() {
  const [activeSection, setActiveSection] = useState('timeline')
  const [tripStarted, setTripStarted] = useState(false)
  const [itinerary] = useState(itineraryData)
  const [userPosition, setUserPosition] = useState(null)
  const [distanceKm, setDistanceKm] = useState(0)
  const [etaMinutes, setEtaMinutes] = useState(0)
  const [trackingStatus, setTrackingStatus] = useState('en-route')
  const [trackingError, setTrackingError] = useState('')
  const [currentEventId, setCurrentEventId] = useState(itineraryData[0].events[0].id)
  const upcomingToastRef = useRef('')

  const navItems = useMemo(
    () => [
      { id: 'timeline', label: 'Timeline', icon: FiCompass },
      { id: 'map', label: 'Route Map', icon: FiMapPin },
      { id: 'suggestions', label: 'Suggestions', icon: FiStar },
      { id: 'assistant', label: 'AI Assistant', icon: FiMessageSquare },
    ],
    [],
  )

  const saveItinerary = () => {
    localStorage.setItem('thekkady-itinerary', JSON.stringify(itineraryData))
    toast.success('Itinerary JSON saved locally')
  }

  const startTrip = () => {
    setTripStarted(true)
    setActiveSection('map')
    toast.success('Trip started. Live tracking initiated.')
  }

  const handleTrackingUpdate = useCallback((payload) => {
    if (payload.userPosition) setUserPosition(payload.userPosition)
    if (typeof payload.error === 'string') setTrackingError(payload.error)
  }, [])

  const handleEtaUpdate = useCallback((payload) => {
    if (typeof payload.distanceKm === 'number') setDistanceKm(payload.distanceKm)
    if (typeof payload.etaMinutes === 'number') setEtaMinutes(payload.etaMinutes)
    if (payload.status) setTrackingStatus(payload.status)
  }, [])

  const handleNearDestination = useCallback(() => {
    toast.info('You are nearing Thekkady')
  }, [])

  const applyAdjustment = (minutes) => {
    toast.info(`Suggestion noted: add ${minutes} minutes to buffer windows.`)
  }

  useEffect(() => {
    if (!tripStarted) return

    const syncCurrentEvent = () => {
      const activeEventId = getCurrentEventId(itinerary, trackingStatus)
      setCurrentEventId(activeEventId)

      const upcomingEvent = getUpcomingEventWithin(itinerary, 30)
      if (upcomingEvent && upcomingToastRef.current !== upcomingEvent.id) {
        toast.info(`Next activity in ${upcomingEvent.delta} minutes: ${upcomingEvent.title}`)
        upcomingToastRef.current = upcomingEvent.id
      }
    }

    syncCurrentEvent()
    const timer = setInterval(syncCurrentEvent, 60000)
    return () => clearInterval(timer)
  }, [tripStarted, itinerary, trackingStatus])

  return (
    <div className="relative min-h-screen overflow-hidden bg-app px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,136,0.14),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(0,255,136,0.08),transparent_35%)]" />

      <div className="sticky top-2 z-50 mx-auto mb-4 max-w-7xl rounded-2xl border border-neon/50 bg-black/60 px-4 py-2 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="font-medium text-neon">⏱️ Time remaining to Thekkady: {etaMinutes} minutes</p>
          <p className="text-slate-200">📍 Distance left: {distanceKm.toFixed(2)} km</p>
        </div>
      </div>

      <Motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto flex max-w-7xl gap-5"
      >
        <Sidebar
          navItems={navItems}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          onSave={saveItinerary}
        />

        <main className="flex-1 space-y-5">
          <header className="glass-card p-5">
            <p className="text-sm uppercase tracking-[0.35em] text-neon/80">Premium Trip Planner</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <h1 className="font-orbitron text-3xl sm:text-4xl">Watrap to Thekkady Expedition</h1>
              <button
                onClick={startTrip}
                className="flex items-center gap-2 rounded-xl border border-neon/60 bg-neon/20 px-4 py-2 text-sm font-semibold text-neon transition hover:bg-neon/30"
              >
                <FiPlayCircle /> Start Trip
              </button>
            </div>
            <p className="mt-2 max-w-2xl text-slate-300/90">
              Live itinerary, route insights, and AI-powered recommendations for a seamless Thekkady getaway.
            </p>
          </header>

          <StatusCard status={trackingStatus} distanceKm={distanceKm} etaMinutes={etaMinutes} />

          <AnimatePresence mode="wait">
            {activeSection === 'timeline' && (
              <Motion.section
                key="timeline"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <ItineraryTimeline itinerary={itinerary} currentEventId={currentEventId} />
              </Motion.section>
            )}

            {activeSection === 'map' && (
              <Motion.section
                key="map"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <LiveTracker tripStarted={tripStarted} onTrackingUpdate={handleTrackingUpdate} />
                <MapComponent
                  userPosition={userPosition}
                  tripStarted={tripStarted}
                  trackingError={trackingError}
                  onEtaUpdate={handleEtaUpdate}
                  onNearDestination={handleNearDestination}
                />
              </Motion.section>
            )}

            {activeSection === 'suggestions' && (
              <Motion.section
                key="suggestions"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <SuggestionsPanel />
              </Motion.section>
            )}

            {activeSection === 'assistant' && (
              <Motion.section
                key="assistant"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-5"
              >
                <p className="text-sm text-slate-300">Use the floating assistant at the bottom-right for live planning.</p>
              </Motion.section>
            )}
          </AnimatePresence>
        </main>
      </Motion.div>

      <Chatbot onAdjustPlan={applyAdjustment} />

      <ToastContainer
        position="top-right"
        autoClose={2200}
        toastClassName="!bg-[#08140f]/95 !text-neon !border !border-neon/50"
      />
    </div>
  )
}

export default App
