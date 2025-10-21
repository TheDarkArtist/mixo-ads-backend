import crypto from "crypto"

interface TokenData {
  access_token: string
  refresh_token: string
  expires_at: number
  expires_in?: number
}

const tokenStore = new Map<string, TokenData>()

const generateTokens = (platform: string, account_id: string): TokenData => {
  const access_token = crypto.randomBytes(16).toString("hex")
  const refresh_token = crypto.randomBytes(16).toString("hex")
  const expires_in = 120*60*60 // secs
  const expires_at = Date.now() + expires_in * 1000

  const key = `${platform}:${account_id}`
  tokenStore.set(key, { access_token, refresh_token, expires_at })
  return { access_token, refresh_token, expires_at, expires_in }
}

const getAccessToken = (platform: string, account_id: string): string => {
  const key = `${platform}:${account_id}`
  const token = tokenStore.get(key)
  if (!token) throw new Error("No token found")
  if (Date.now() >= token.expires_at) {
    return refreshToken(platform, account_id)
  }
  return token.access_token
}

const refreshToken = (platform: string, account_id: string): string => {
  const token = generateTokens(platform, account_id)
  console.log(`[TokenService] Refreshed token for ${platform}:${account_id}`)
  return token.access_token
}

export default { generateTokens, getAccessToken, refreshToken }
