import neo4j, { type Driver } from 'neo4j-driver'

const uri = process.env.COGNODB_URI
const username = process.env.COGNODB_USERNAME
const password = process.env.COGNODB_PASSWORD

if (!uri || !username || !password) {
  throw new Error(
    'Missing CognoDB connection settings. Set COGNODB_URI, COGNODB_USERNAME, and COGNODB_PASSWORD.',
  )
}

const driver: Driver = neo4j.driver(uri, neo4j.auth.basic(username, password))

export async function verifyDatabaseConnectivity(): Promise<void> {
  await driver.verifyConnectivity()
}

export default driver
