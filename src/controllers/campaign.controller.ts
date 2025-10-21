import { Request, Response } from "express"
import idempotencyService from "../services/idempotency.service"
import adPlatformService from "../services/ad-platform.service"

const createCampaign = async (req: Request, res: Response) => {
  const {
    platform,
    account_id,
    campaign_name,
    objective,
    budget,
    idempotency_key,
  } = req.body
  if (idempotency_key && idempotencyService.exists(idempotency_key)) {
    return res.json(idempotencyService.get(idempotency_key))
  }

  const campaign = await adPlatformService.createCampaign({
    platform,
    account_id,
    campaign_name,
    objective,
    budget,
  })

  if (idempotency_key) idempotencyService.save(idempotency_key, campaign)
  res.json(campaign)
}

export default { createCampaign }
