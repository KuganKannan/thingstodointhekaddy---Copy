import axios from 'axios'

const mockReplies = [
  'Try Elephant Junction before lunch, then spice shopping near the market in the evening.',
  'For food, Ebony Cafe and Spice Route Grill are highly rated for travelers.',
  'You can shift Periyar boating to late afternoon for better weather and views.',
]

export async function askTravelAssistant(question) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  if (!apiKey) {
    return {
      message: mockReplies[Math.floor(Math.random() * mockReplies.length)],
      adjustment: /delay|postpone|late|shift/i.test(question) ? { minutes: 30 } : null,
      source: 'mock',
    }
  }

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/responses',
      {
        model: 'gpt-4.1-mini',
        input: `You are a travel assistant for a Watrap to Thekkady itinerary. Keep responses concise and practical. User asks: ${question}`,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      },
    )

    const text = response.data?.output?.[0]?.content?.[0]?.text || 'I could not generate a response right now.'

    return {
      message: text,
      adjustment: /delay|postpone|late|shift/i.test(question) ? { minutes: 30 } : null,
      source: 'openai',
    }
  } catch {
    return {
      message: 'Live AI is unavailable. Suggestion: keep a 30-minute buffer before Periyar boating.',
      adjustment: { minutes: 30 },
      source: 'fallback',
    }
  }
}
