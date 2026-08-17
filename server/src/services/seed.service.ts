import driver from '../config/database.js'

type Destination = {
  name: string
  state: string
  minBudget: number
  maxBudget: number
  description: string
}

type NamedEntity = {
  name: string
}

type Attraction = NamedEntity & {
  description: string
}

type RelationshipLink = {
  destinationName: string
  name: string
}

const destinations: Destination[] = [
  {
    name: 'Jaipur',
    state: 'Rajasthan',
    minBudget: 7000,
    maxBudget: 18000,
    description: 'The Pink City, known for royal architecture, markets, and Rajasthani cuisine.',
  },
  {
    name: 'Goa',
    state: 'Goa',
    minBudget: 9000,
    maxBudget: 25000,
    description: 'A coastal escape with beaches, Portuguese heritage, seafood, and water sports.',
  },
  {
    name: 'Manali',
    state: 'Himachal Pradesh',
    minBudget: 8000,
    maxBudget: 22000,
    description: 'A Himalayan hill town offering alpine scenery, treks, and mountain adventures.',
  },
  {
    name: 'Rishikesh',
    state: 'Uttarakhand',
    minBudget: 6000,
    maxBudget: 16000,
    description: 'A Ganges-side destination for yoga, rafting, temples, and peaceful stays.',
  },
  {
    name: 'Munnar',
    state: 'Kerala',
    minBudget: 7500,
    maxBudget: 19000,
    description: 'A misty Western Ghats retreat with tea estates, wildlife, and rolling hills.',
  },
  {
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    minBudget: 5500,
    maxBudget: 15000,
    description: 'An ancient Ganges city celebrated for ghats, rituals, temples, and heritage.',
  },
]

const activities: NamedEntity[] = [
  { name: 'Sightseeing' },
  { name: 'Beach Leisure' },
  { name: 'Trekking' },
  { name: 'Adventure Sports' },
  { name: 'Wildlife Viewing' },
  { name: 'Spiritual Exploration' },
]

const interests: NamedEntity[] = [
  { name: 'History' },
  { name: 'Nature' },
  { name: 'Adventure' },
  { name: 'Relaxation' },
  { name: 'Food' },
  { name: 'Spirituality' },
]

const attractions: Attraction[] = [
  { name: 'Amber Fort', description: 'A hilltop fort and palace complex overlooking Maota Lake.' },
  { name: 'Hawa Mahal', description: 'Jaipur’s iconic palace façade with hundreds of small windows.' },
  { name: 'City Palace Jaipur', description: 'A royal residence and museum in the heart of Jaipur.' },
  { name: 'Baga Beach', description: 'A lively North Goa beach known for shacks and water activities.' },
  { name: 'Basilica of Bom Jesus', description: 'A UNESCO-listed church in Old Goa with Baroque architecture.' },
  { name: 'Solang Valley', description: 'An alpine valley near Manali popular for snow and adventure activities.' },
  { name: 'Hadimba Temple', description: 'A distinctive wooden temple set among cedar forests in Manali.' },
  { name: 'Lakshman Jhula', description: 'A suspension bridge spanning the Ganges near Rishikesh.' },
  { name: 'Triveni Ghat', description: 'A prominent Rishikesh ghat known for its evening Ganga aarti.' },
  { name: 'Munnar Tea Gardens', description: 'Sweeping tea plantations across Munnar’s green hills.' },
  { name: 'Eravikulam National Park', description: 'A protected high-altitude park home to the Nilgiri tahr.' },
  { name: 'Dashashwamedh Ghat', description: 'A central Varanasi ghat famous for the nightly Ganga aarti.' },
  { name: 'Kashi Vishwanath Temple', description: 'A revered Shiva temple in Varanasi’s historic old city.' },
]

const activityLinks: RelationshipLink[] = [
  { destinationName: 'Jaipur', name: 'Sightseeing' },
  { destinationName: 'Goa', name: 'Beach Leisure' },
  { destinationName: 'Goa', name: 'Adventure Sports' },
  { destinationName: 'Manali', name: 'Trekking' },
  { destinationName: 'Manali', name: 'Adventure Sports' },
  { destinationName: 'Rishikesh', name: 'Adventure Sports' },
  { destinationName: 'Rishikesh', name: 'Spiritual Exploration' },
  { destinationName: 'Munnar', name: 'Wildlife Viewing' },
  { destinationName: 'Munnar', name: 'Sightseeing' },
  { destinationName: 'Varanasi', name: 'Spiritual Exploration' },
  { destinationName: 'Varanasi', name: 'Sightseeing' },
]

const interestLinks: RelationshipLink[] = [
  { destinationName: 'Jaipur', name: 'History' },
  { destinationName: 'Jaipur', name: 'Food' },
  { destinationName: 'Goa', name: 'Relaxation' },
  { destinationName: 'Goa', name: 'Adventure' },
  { destinationName: 'Goa', name: 'Food' },
  { destinationName: 'Manali', name: 'Nature' },
  { destinationName: 'Manali', name: 'Adventure' },
  { destinationName: 'Rishikesh', name: 'Adventure' },
  { destinationName: 'Rishikesh', name: 'Spirituality' },
  { destinationName: 'Munnar', name: 'Nature' },
  { destinationName: 'Munnar', name: 'Relaxation' },
  { destinationName: 'Varanasi', name: 'History' },
  { destinationName: 'Varanasi', name: 'Spirituality' },
]

const attractionLinks: RelationshipLink[] = [
  { destinationName: 'Jaipur', name: 'Amber Fort' },
  { destinationName: 'Jaipur', name: 'Hawa Mahal' },
  { destinationName: 'Jaipur', name: 'City Palace Jaipur' },
  { destinationName: 'Goa', name: 'Baga Beach' },
  { destinationName: 'Goa', name: 'Basilica of Bom Jesus' },
  { destinationName: 'Manali', name: 'Solang Valley' },
  { destinationName: 'Manali', name: 'Hadimba Temple' },
  { destinationName: 'Rishikesh', name: 'Lakshman Jhula' },
  { destinationName: 'Rishikesh', name: 'Triveni Ghat' },
  { destinationName: 'Munnar', name: 'Munnar Tea Gardens' },
  { destinationName: 'Munnar', name: 'Eravikulam National Park' },
  { destinationName: 'Varanasi', name: 'Dashashwamedh Ghat' },
  { destinationName: 'Varanasi', name: 'Kashi Vishwanath Temple' },
]

export type SeedResult = {
  nodesCreated: number
  relationshipsCreated: number
  totals: {
    destinations: number
    activities: number
    interests: number
    attractions: number
    relationships: number
  }
}

export async function seedDatabase(): Promise<SeedResult> {
  const session = driver.session()

  try {
    const results = []
    const run = (query: string, parameters: Record<string, unknown>) =>
      session.executeWrite((transaction) => transaction.run(query, parameters))

    results.push(
      await run(
          `UNWIND $destinations AS destination
           MERGE (node:Destination { name: destination.name })
           SET node.state = destination.state,
               node.minBudget = destination.minBudget,
               node.maxBudget = destination.maxBudget,
               node.description = destination.description`,
          { destinations },
        ),
    )
    results.push(
      await run(
          `UNWIND $entities AS entity
           MERGE (node:Activity { name: entity.name })`,
          { entities: activities },
        ),
    )
    results.push(
      await run(
          `UNWIND $entities AS entity
           MERGE (node:Interest { name: entity.name })`,
          { entities: interests },
        ),
    )
    results.push(
      await run(
          `UNWIND $attractions AS attraction
           MERGE (node:Attraction { name: attraction.name })
           SET node.description = attraction.description`,
          { attractions },
        ),
    )
    results.push(
      await run(
          `UNWIND $links AS link
           MATCH (destination:Destination { name: link.destinationName })
           MATCH (activity:Activity { name: link.name })
           MERGE (destination)-[:HAS_ACTIVITY]->(activity)`,
          { links: activityLinks },
        ),
    )
    results.push(
      await run(
          `UNWIND $links AS link
           MATCH (destination:Destination { name: link.destinationName })
           MATCH (interest:Interest { name: link.name })
           MERGE (destination)-[:SUITS_INTEREST]->(interest)`,
          { links: interestLinks },
        ),
    )
    results.push(
      await run(
          `UNWIND $links AS link
           MATCH (destination:Destination { name: link.destinationName })
           MATCH (attraction:Attraction { name: link.name })
           MERGE (destination)-[:HAS_ATTRACTION]->(attraction)`,
          { links: attractionLinks },
        ),
    )

    const writeResult = results.reduce(
      (created, result) => {
        const updates = result.summary.counters.updates()
        return {
          nodesCreated: created.nodesCreated + updates.nodesCreated,
          relationshipsCreated: created.relationshipsCreated + updates.relationshipsCreated,
        }
      },
      { nodesCreated: 0, relationshipsCreated: 0 },
    )

    const verification = await session.run(
      `CALL { MATCH (node:Destination) RETURN count(node) AS destinations }
       CALL { MATCH (node:Activity) RETURN count(node) AS activities }
       CALL { MATCH (node:Interest) RETURN count(node) AS interests }
       CALL { MATCH (node:Attraction) RETURN count(node) AS attractions }
       CALL {
         MATCH ()-[relationship]->()
         WHERE type(relationship) IN $relationshipTypes
         RETURN count(relationship) AS relationships
       }
       RETURN destinations, activities, interests, attractions, relationships`,
      { relationshipTypes: ['HAS_ACTIVITY', 'SUITS_INTEREST', 'HAS_ATTRACTION'] },
    )

    const record = verification.records[0]
    return {
      ...writeResult,
      totals: {
        destinations: record.get('destinations').toNumber(),
        activities: record.get('activities').toNumber(),
        interests: record.get('interests').toNumber(),
        attractions: record.get('attractions').toNumber(),
        relationships: record.get('relationships').toNumber(),
      },
    }
  } finally {
    await session.close()
  }
}
