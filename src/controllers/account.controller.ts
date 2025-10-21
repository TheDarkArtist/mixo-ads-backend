import { Request, Response } from "express"
import tokenService from "../services/token.service"

const connectAccount = (req: Request, res: Response) => {
  const { platform, account_id } = req.body
  const tokenData = tokenService.generateTokens(platform, account_id)
  res.json({ status: "connected", ...tokenData })
}

export default { connectAccount }
