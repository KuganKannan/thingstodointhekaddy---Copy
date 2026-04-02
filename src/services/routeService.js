import axios from 'axios'
import polyline from '@mapbox/polyline'

const ORS_DIRECTIONS_URL = 'https://api.openrouteservice.org/v2/directions/driving-car'

function getOrsKey() {
  return import.meta.env.VITE_ORS_API_KEY
}

export async function fetchRoadRoute(startLatLng, endLatLng) {
  const apiKey = getOrsKey()
  if (!apiKey) {
    throw new Error('Missing VITE_ORS_API_KEY. Add it in .env to enable road routing.')
  }

  const [startLat, startLng] = startLatLng
  const [endLat, endLng] = endLatLng

  // ORS expects [lng, lat] coordinate order in the request body.
  const body = {
    coordinates: [
      [startLng, startLat],
      [endLng, endLat],
    ],
  }

  const response = await axios.post(ORS_DIRECTIONS_URL, body, {
    headers: {
      Authorization: apiKey,
      'Content-Type': 'application/json',
    },
  })

  const route = response.data?.routes?.[0]
  if (!route) {
    throw new Error('No route returned by OpenRouteService.')
  }

  const encodedGeometry = route.geometry
  const decoded = polyline.decode(encodedGeometry)
  const latLngGeometry = decoded.map(([lat, lng]) => [lat, lng])

  return {
    distanceMeters: route.summary?.distance ?? 0,
    durationSeconds: route.summary?.duration ?? 0,
    geometry: latLngGeometry,
    raw: response.data,
  }
}
