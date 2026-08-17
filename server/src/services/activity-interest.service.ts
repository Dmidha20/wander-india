import driver from '../config/database.js'

const activityInterestLinks = [
  { activity: 'Sightseeing', interest: 'History' },
  { activity: 'Beach Leisure', interest: 'Relaxation' },
  { activity: 'Trekking', interest: 'Nature' },
  { activity: 'Trekking', interest: 'Adventure' },
  { activity: 'Adventure Sports', interest: 'Adventure' },
  { activity: 'Wildlife Viewing', interest: 'Nature' },
  { activity: 'Spiritual Exploration', interest: 'Spirituality' },
]

export async function seedActivityInterestRelationships(): Promise<number> {
  const session = driver.session()

  try {
    const result = await session.executeWrite((transaction) =>
      transaction.run(
        `UNWIND $links AS link
         MATCH (activity:Activity { name: link.activity })
         MATCH (interest:Interest { name: link.interest })
         MERGE (activity)-[:RELATED_TO]->(interest)`,
        { links: activityInterestLinks },
      ),
    )

    return result.summary.counters.updates().relationshipsCreated
  } finally {
    await session.close()
  }
}
