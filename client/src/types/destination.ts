export interface Destination {
  id: string
  name: string
  state: string
  minBudget: number
  maxBudget: number
  description: string
}

export interface NamedItem {
  name: string
}

export interface Attraction extends NamedItem {
  description: string
}

export interface DestinationDetails extends Destination {
  activities: NamedItem[]
  interests: NamedItem[]
  attractions: Attraction[]
}
