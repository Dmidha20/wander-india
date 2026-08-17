import type { Request, Response } from 'express'
import {
  exploreDestinations,
  findDestinationById,
  findDestinationsByActivity,
  findDestinationsByInterestAndBudget,
} from '../services/destination.service.js'

function getQueryString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined
}

export async function getDestinationsByActivity(request: Request, response: Response): Promise<void> {
  const activity = getQueryString(request.query.activity)
  if (!activity) {
    response.status(400).json({ error: 'The activity query parameter is required.' })
    return
  }

  response.json(await findDestinationsByActivity(activity))
}

export async function getDestinationRecommendations(request: Request, response: Response): Promise<void> {
  const interest = getQueryString(request.query.interest)
  const budgetValue = getQueryString(request.query.budget)
  const budget = Number(budgetValue)

  if (!interest || !budgetValue || !Number.isFinite(budget) || budget < 0) {
    response.status(400).json({ error: 'Valid interest and non-negative budget query parameters are required.' })
    return
  }

  response.json(await findDestinationsByInterestAndBudget(interest, budget))
}

export async function getExploredDestinations(request: Request, response: Response): Promise<void> {
  const activity = getQueryString(request.query.activity)
  const interest = getQueryString(request.query.interest)

  if (!activity || !interest) {
    response.status(400).json({ error: 'The activity and interest query parameters are required.' })
    return
  }

  response.json(await exploreDestinations(activity, interest))
}

export async function getDestinationDetails(request: Request, response: Response): Promise<void> {
  const id = getQueryString(request.params.id)
  if (!id) {
    response.status(400).json({ error: 'A destination id is required.' })
    return
  }

  const destination = await findDestinationById(id)
  if (!destination) {
    response.status(404).json({ error: 'Destination not found.' })
    return
  }

  response.json(destination)
}
