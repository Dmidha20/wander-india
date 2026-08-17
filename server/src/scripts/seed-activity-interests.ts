import 'dotenv/config'
import driver, { verifyDatabaseConnectivity } from '../config/database.js'
import { seedActivityInterestRelationships } from '../services/activity-interest.service.js'

async function run(): Promise<void> {
  await verifyDatabaseConnectivity()
  const relationshipsCreated = await seedActivityInterestRelationships()
  console.log(`Activity-to-interest relationships created: ${relationshipsCreated}`)
}

run()
  .catch((error: unknown) => {
    console.error('Activity-interest relationship seed failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await driver.close()
  })
