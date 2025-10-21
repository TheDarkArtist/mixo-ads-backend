import { Router } from "express"
import accountController from "../controllers/account.controller"
import campaignController from "../controllers/campaign.controller"
import adController from "../controllers/ad.controller"
import analyticsController from "../controllers/analytics.controller"
import { platformRateLimiter } from "../middlewares/rateLimiter"

const router = Router()

router.post("/connect-account", accountController.connectAccount)
router.post("/create-campaign", campaignController.createCampaign)
router.post("/generate-ad-copy", adController.generateAdCopy)
router.post(
  "/batch-create-ads",
  platformRateLimiter,
  adController.batchCreateAds
)
router.get("/fetch-analytics", analyticsController.fetchAnalytics)

export default router
