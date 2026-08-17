import cors from 'cors'
import express from 'express'
import destinationRouter from './routes/destination.routes.js'
import healthRouter from './routes/health.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use('/api', healthRouter)
app.use('/api/destinations', destinationRouter)

export default app
