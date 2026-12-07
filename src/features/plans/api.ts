import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { planInputSchema, type Plan, type PlanInput, type PlanWithUsage } from './types'

const countSubscribers = (planId: string) => db.subscriptions.filter((s) => s.planId === planId).length

export async function getPlans(): Promise<PlanWithUsage[]> {
  await delay()
  return db.plans.map((plan) => ({ ...plan, subscribersCount: countSubscribers(plan.id) }))
}

export async function createPlan(input: PlanInput): Promise<Plan> {
  const data = planInputSchema.parse(input)
  await delay()
  const plan: Plan = { id: crypto.randomUUID(), ...data }
  db.plans.push(plan)
  return { ...plan }
}

export async function updatePlan({ id, ...input }: PlanInput & { id: string }): Promise<Plan> {
  const data = planInputSchema.parse(input)
  await delay()
  const plan = db.plans.find((p) => p.id === id)
  if (!plan) throw new ApiError('notFound', 404)
  Object.assign(plan, data)
  return { ...plan }
}

export async function deletePlan(id: string): Promise<void> {
  await delay()
  if (countSubscribers(id) > 0) throw new ApiError('planInUse', 409)
  db.plans = db.plans.filter((p) => p.id !== id)
}
