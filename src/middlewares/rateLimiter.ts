import { Request, Response, NextFunction } from "express"

const limits = new Map<string, { count: number; lastReset: number }>()
const MAX_REQUESTS = 500 // max requests per 10 seconds per platform
const WINDOW_MS = 10_000

export const platformRateLimiter = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { platform } = req.body
  if (!platform) return next()

  const now = Date.now()
  const key = platform

  let entry = limits.get(key)
  if (!entry) {
    entry = { count: 1, lastReset: now }
    limits.set(key, entry)
    return next()
  }

  if (now - entry.lastReset > WINDOW_MS) {
    entry.count = 1
    entry.lastReset = now
    limits.set(key, entry)
    return next()
  }

  if (entry.count >= MAX_REQUESTS) {
    return res
      .status(429)
      .json({ status: "error", message: "Rate limit exceeded" })
  }

  entry.count += 1
  limits.set(key, entry)
  next()
}
