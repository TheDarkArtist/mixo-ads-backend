import tokenService from "./token.service"
import { retry } from "../utils/retry"

const campaigns = new Map<string, any>()
const ads = new Map<string, any>()

const createCampaign = async ({
  platform,
  account_id,
  campaign_name,
  objective,
  budget,
}: any) => {
  return retry(async () => {
    const token = tokenService.getAccessToken(platform, account_id)
    // Simulate external API delay
    await new Promise((r) => setTimeout(r, 100))
    const campaign_id = `cmp_${Math.floor(Math.random() * 10000)}`
    const created_at = new Date().toISOString()
    const result = { status: "success", campaign_id, created_at }
    campaigns.set(campaign_id, result)
    return result
  })
}

const batchCreateAds = async ({
  platform,
  account_id,
  campaign_id,
  ads: adList,
}: any) => {
  const createdAds: any[] = []
  for (const ad of adList) {
    const ad_id = `ad_${Math.floor(Math.random() * 100000)}`
    createdAds.push({ ad_id, status: "created" })
  }
  return createdAds
}

export default { createCampaign, batchCreateAds }
