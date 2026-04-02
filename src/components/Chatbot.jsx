import { useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi'
import { askTravelAssistant } from '../services/aiService'

function Chatbot({ onAdjustPlan }) {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! Ask me about places to visit, food, or itinerary tweaks in Thekkady.',
      adjustment: null,
    },
  ])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage = { role: 'user', content: input }
    setMessages((prev) => [...prev, userMessage])
    setLoading(true)

    const reply = await askTravelAssistant(input)

    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: reply.message,
        adjustment: reply.adjustment,
      },
    ])

    setInput('')
    setLoading(false)
  }

  return (
    <div className="fixed bottom-5 right-5 z-[1000]">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="neon-ring flex h-14 w-14 items-center justify-center rounded-full border border-neon/70 bg-[#042015]/90 text-neon transition hover:scale-105"
      >
        {isOpen ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="glass-card absolute bottom-16 right-0 flex h-[520px] w-[340px] flex-col overflow-hidden sm:w-[390px]"
          >
            <div className="border-b border-white/10 px-4 py-3">
              <h3 className="font-orbitron text-lg text-neon">Trip AI Concierge</h3>
              <p className="text-xs text-slate-300">Nearby spots, food, and live itinerary help</p>
            </div>

            <div className="scrollbar-thin flex-1 space-y-3 overflow-y-auto px-4 py-3">
              {messages.map((msg, idx) => (
                <div
                  key={`${msg.role}-${idx}`}
                  className={`max-w-[85%] rounded-2xl border px-3 py-2 text-sm ${
                    msg.role === 'user'
                      ? 'ml-auto border-neon/50 bg-neon/20 text-neon'
                      : 'border-white/10 bg-black/30 text-slate-200'
                  }`}
                >
                  <p>{msg.content}</p>
                  {msg.adjustment && (
                    <button
                      onClick={() => onAdjustPlan(msg.adjustment.minutes)}
                      className="mt-2 rounded-lg border border-neon/60 bg-neon/10 px-2 py-1 text-xs text-neon"
                    >
                      Apply +{msg.adjustment.minutes} min adjustment
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 p-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/35 p-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask about food, routes, plan changes..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
                />
                <button
                  onClick={sendMessage}
                  disabled={loading}
                  className="rounded-lg bg-neon/20 p-2 text-neon transition hover:bg-neon/30 disabled:opacity-50"
                >
                  <FiSend />
                </button>
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Chatbot
