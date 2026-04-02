export const destinations = {
  watrap: [9.6350, 77.6330],
  thekkady: [9.6031, 77.1615],
  roseGarden: [9.5950, 77.1720],
  periyarPark: [9.4620, 77.2360],
  kalariNaren: [9.6035, 77.1670],
}

export function parseTimeToMinutes(timeString) {
  if (!timeString) return null
  const [hh, mm] = timeString.split(':').map(Number)
  return hh * 60 + mm
}

export function getSmartStatus(distanceKm) {
  if (distanceKm <= 1) return 'arrived'
  if (distanceKm < 5) return 'near'
  return 'en-route'
}

export function getCurrentEventId(itinerary, status) {
  const now = new Date()
  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  let bestMatch = null

  itinerary.forEach((day) => {
    day.events.forEach((event) => {
      const startMinutes = parseTimeToMinutes(event.start)
      const endMinutes = parseTimeToMinutes(event.end) ?? startMinutes + 30
      const isCurrent = nowMinutes >= startMinutes && nowMinutes <= endMinutes

      if (isCurrent && !bestMatch) {
        bestMatch = event.id
      }

      if (!bestMatch && nowMinutes < startMinutes && startMinutes - nowMinutes <= 30) {
        bestMatch = event.id
      }
    })
  })

  if (status === 'arrived' && !bestMatch) {
    const arrivalEvent = itinerary[0]?.events?.find((event) => /arrival|check-in/i.test(event.title))
    return arrivalEvent?.id ?? itinerary[0]?.events?.[0]?.id
  }

  return bestMatch ?? itinerary[0]?.events?.[0]?.id
}

export function getUpcomingEventWithin(itinerary, minutesAhead = 30) {
  const now = new Date()
  const nowMinutes = now.getHours() * 60 + now.getMinutes()

  for (const day of itinerary) {
    for (const event of day.events) {
      const startMinutes = parseTimeToMinutes(event.start)
      const delta = startMinutes - nowMinutes
      if (delta >= 0 && delta <= minutesAhead) {
        return { ...event, delta }
      }
    }
  }

  return null
}
