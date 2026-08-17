import driver from '../config/database.js'

type DestinationRecord = {
  id: string
  name: string
  state: string
  minBudget: unknown
  maxBudget: unknown
  description: string
}

export type Destination = Omit<DestinationRecord, 'minBudget' | 'maxBudget'> & {
  minBudget: number
  maxBudget: number
}

export type DestinationDetails = Destination & {
  activities: { name: string }[]
  interests: { name: string }[]
  attractions: { name: string; description: string }[]
}

function toNumber(value: unknown): number {
  if (typeof value === 'number') return value
  if (typeof value === 'object' && value !== null && 'toNumber' in value) {
    return (value as { toNumber: () => number }).toNumber()
  }

  return Number(value)
}

function toDestination(value: DestinationRecord): Destination {
  return {
    ...value,
    minBudget: toNumber(value.minBudget),
    maxBudget: toNumber(value.maxBudget),
  }
}

async function runDestinationQuery(query: string, parameters: Record<string, unknown>): Promise<Destination[]> {
  const session = driver.session({ defaultAccessMode: 'READ' })

  try {
    const result = await session.run(query, parameters)
    return result.records.map((record) => toDestination(record.get('destination') as DestinationRecord))
  } finally {
    await session.close()
  }
}

export function findDestinationsByActivity(activity: string): Promise<Destination[]> {
  return runDestinationQuery(
    `MATCH (destination:Destination)-[:HAS_ACTIVITY]->(matchedActivity:Activity)
     WHERE toLower(matchedActivity.name) = toLower($activity)
     RETURN destination {
       id: elementId(destination),
       .name,
       .state,
       .minBudget,
       .maxBudget,
       .description
     } AS destination
     ORDER BY destination.name`,
    { activity },
  )
}

export function findDestinationsByInterestAndBudget(interest: string, budget: number): Promise<Destination[]> {
  return runDestinationQuery(
    `MATCH (destination:Destination)-[:SUITS_INTEREST]->(matchedInterest:Interest)
     WHERE toLower(matchedInterest.name) = toLower($interest)
       AND destination.maxBudget <= $budget
     RETURN destination {
       id: elementId(destination),
       .name,
       .state,
       .minBudget,
       .maxBudget,
       .description
     } AS destination
     ORDER BY destination.maxBudget, destination.name`,
    { interest, budget },
  )
}

export function exploreDestinations(activity: string, interest: string): Promise<Destination[]> {
  return runDestinationQuery(
    `MATCH (destination:Destination)-[:HAS_ACTIVITY]->(matchedActivity:Activity)-[:RELATED_TO]->(matchedInterest:Interest)
     WHERE toLower(matchedActivity.name) = toLower($activity)
       AND toLower(matchedInterest.name) = toLower($interest)
     RETURN destination {
       id: elementId(destination),
       .name,
       .state,
       .minBudget,
       .maxBudget,
       .description
     } AS destination
     ORDER BY destination.name`,
    { activity, interest },
  )
}

export async function findDestinationById(id: string): Promise<DestinationDetails | null> {
  const session = driver.session({ defaultAccessMode: 'READ' })

  try {
    const result = await session.run(
      `MATCH (destination:Destination)
       WHERE elementId(destination) = $id
       CALL {
         WITH destination
         OPTIONAL MATCH (destination)-[:HAS_ACTIVITY]->(activity:Activity)
         RETURN collect(activity { .name }) AS activities
       }
       CALL {
         WITH destination
         OPTIONAL MATCH (destination)-[:SUITS_INTEREST]->(interest:Interest)
         RETURN collect(interest { .name }) AS interests
       }
       CALL {
         WITH destination
         OPTIONAL MATCH (destination)-[:HAS_ATTRACTION]->(attraction:Attraction)
         RETURN collect(attraction { .name, .description }) AS attractions
       }
       RETURN destination {
         id: elementId(destination),
         .name,
         .state,
         .minBudget,
         .maxBudget,
         .description
       } AS destination,
       activities,
       interests,
       attractions`,
      { id },
    )

    const record = result.records[0]
    if (!record) return null

    return {
      ...toDestination(record.get('destination') as DestinationRecord),
      activities: record.get('activities') as { name: string }[],
      interests: record.get('interests') as { name: string }[],
      attractions: record.get('attractions') as { name: string; description: string }[],
    }
  } finally {
    await session.close()
  }
}
