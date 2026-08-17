import { Router } from 'express'
import { verifyDatabaseConnectivity } from '../config/database.js'

const healthRouter = Router()

healthRouter.get('/health', async (_request, response) => {
  try {
    await verifyDatabaseConnectivity()
    response.json({ status: 'ok', database: 'connected' })
  } catch (error) {
    console.error('CognoDB connectivity check failed:', error)
    response.status(503).json({ status: 'error', database: 'unavailable' })
  }
})

export default healthRouter
