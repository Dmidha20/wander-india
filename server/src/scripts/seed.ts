import 'dotenv/config'
import driver, { verifyDatabaseConnectivity } from '../config/database.js'
import { seedDatabase } from '../services/seed.service.js'

async function run(): Promise<void> {
  await verifyDatabaseConnectivity()
  const result = await seedDatabase()

  console.log('Seed completed.')
  console.log(`Nodes created this run: ${result.nodesCreated}`)
  console.log(`Relationships created this run: ${result.relationshipsCreated}`)
  console.log('Graph totals:')
  console.table(result.totals)
}

run()
  .catch((error: unknown) => {
    console.error('Seed failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await driver.close()
  })
