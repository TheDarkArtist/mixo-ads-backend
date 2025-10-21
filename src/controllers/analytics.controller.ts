import { Request, Response } from "express"
import { getMockAnalytics } from "../utils/mockData"

const fetchAnalytics = (req: Request, res: Response) => {
  const analytics = getMockAnalytics()
  res.json(analytics)
}

export default { fetchAnalytics }
