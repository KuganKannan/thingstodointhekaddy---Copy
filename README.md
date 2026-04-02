# Thekkady Premium Itinerary App

Modern itinerary planner with neon-glass UI, live location tracking, real-time ETA, smart status, and AI travel assistance.

## Tech Stack

- React + Vite
- Tailwind CSS (v4 via `@tailwindcss/vite`)
- Framer Motion
- React Leaflet + Leaflet
- Axios
- React Toastify

## Features Included

- Dark premium UI (black + neon green)
- Glassmorphism cards and responsive layout
- Sticky top ETA bar
- Sidebar navigation with main content transitions
- JSON-based itinerary data (Day 1 and Day 2)
- Expandable timeline cards with auto-highlighted current step
- Buffer windows highlighted separately
- Start Trip action to begin live tracking
- Real-time geolocation via watchPosition
- Moving user marker labeled You
- Route and markers: Watrap, Thekkady, Rose Garden, Periyar, Kalaripayattu Naren
- Full static route (Watrap -> Thekkady) + live route (You -> Thekkady)
- Live distance + ETA from OpenRouteService road route distance/duration
- Smart status card: En route / Almost there / Arrived
- Toasts for nearing Thekkady and upcoming activities
- Floating chatbot (OpenAI or mock fallback)
- Nearby attractions, food suggestions, and live weather block
- Loading skeletons and toast notifications
- Save itinerary to `localStorage`

## Location Permissions

- Click Start Trip to activate browser location tracking.
- If permission is denied, the app shows a fallback warning panel.
- ETA and distance update continuously while tracking is active.

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Optional: enable OpenAI responses by creating `.env` in the project root:

```bash
VITE_OPENAI_API_KEY=your_api_key_here
VITE_ORS_API_KEY=your_openrouteservice_key_here
```

Create a free OpenRouteService key at https://openrouteservice.org/ and set `VITE_ORS_API_KEY`.

If no key is provided, the chatbot uses built-in mock responses.

3. Start dev server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

5. Preview production build:

```bash
npm run preview
```

## Folder Structure

```text
src/
	components/
		Chatbot.jsx
		LiveTracker.jsx
		MapComponent.jsx
		StatusCard.jsx
		ItineraryCard.jsx
		ItineraryTimeline.jsx
		Sidebar.jsx
		SkeletonCard.jsx
		SuggestionsPanel.jsx
	data/
		itinerary.json
	services/
		aiService.js
	utils/
		tripUtils.js
	App.jsx
	index.css
	main.jsx
```
