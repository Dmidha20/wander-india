import { Router } from 'express'
import {
  getDestinationDetails,
  getDestinationRecommendations,
  getDestinationsByActivity,
  getExploredDestinations,
} from '../controllers/destination.controller.js'

const destinationRouter = Router()

destinationRouter.get('/activity', getDestinationsByActivity)
destinationRouter.get('/recommendations', getDestinationRecommendations)
destinationRouter.get('/explore', getExploredDestinations)
destinationRouter.get('/:id', getDestinationDetails)

export default destinationRouter
