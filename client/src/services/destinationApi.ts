import type { Destination, DestinationDetails } from '../types/destination'

async function request<T>(path: string): Promise<T> {
  const response = await fetch(path)

  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: string } | null
    throw new Error(body?.error ?? 'Unable to reach the Travel Discovery service.')
  }

  return response.json() as Promise<T>
}

export function getDestinationsByActivity(activity: string): Promise<Destination[]> {
  return request(`/api/destinations/activity?${new URLSearchParams({ activity })}`)
}

export function getRecommendations(interest: string, budget: number): Promise<Destination[]> {
  return request(`/api/destinations/recommendations?${new URLSearchParams({ interest, budget: String(budget) })}`)
}

export function exploreDestinations(activity: string, interest: string): Promise<Destination[]> {
  return request(`/api/destinations/explore?${new URLSearchParams({ activity, interest })}`)
}

export function getDestinationDetails(id: string): Promise<DestinationDetails> {
  return request(`/api/destinations/${encodeURIComponent(id)}`)
}
