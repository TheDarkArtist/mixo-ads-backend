import { Request, Response } from "express"
import openAIService from "../services/openai.service"
import adPlatformService from "../services/ad-platform.service"
import idempotencyService from "../services/idempotency.service"

const generateAdCopy = async (req: Request, res: Response) => {
  const { product, audience, tone, format, n } = req.body
  const result = await openAIService.generateAdCopy({
    product,
    audience,
    tone,
    format,
    n,
  })
  res.json({ status: "success", ...result })
}

const batchCreateAds = async (req: Request, res: Response) => {
  const { platform, account_id, campaign_id, ads, batch_id } = req.body
  if (batch_id && idempotencyService.exists(batch_id)) {
    return res.json(idempotencyService.get(batch_id))
  }

  const createdAds = await adPlatformService.batchCreateAds({
    platform,
    account_id,
    campaign_id,
    ads,
  })

  if (batch_id)
    idempotencyService.save(batch_id, { status: "success", ads: createdAds })
  res.json({ status: "success", ads: createdAds })
}

export default { generateAdCopy, batchCreateAds }
