import request from "supertest"
import tokenService from "../src/services/token.service"
import express from "express"
import routes from "../src/routes"
import { json } from "express"

const app = express()
app.use(json())
app.use("/api", routes)

beforeAll(() => {
  tokenService.generateTokens("meta", "acc_123")
})

describe("Campaign API", () => {
  it("should create a campaign successfully", async () => {
    const res = await request(app).post("/api/create-campaign").send({
      platform: "meta",
      account_id: "acc_123",
      campaign_name: "Test Campaign",
      objective: "LEADS",
      budget: 1000,
    })
    expect(res.statusCode).toBe(200)
    expect(res.body.status).toBe("success")
    expect(res.body.campaign_id).toBeDefined()
  })

  it("should return same campaign for same idempotency key", async () => {
    const key = "idem123"
    const first = await request(app).post("/api/create-campaign").send({
      platform: "meta",
      account_id: "acc_123",
      campaign_name: "Test Campaign",
      objective: "LEADS",
      budget: 1000,
      idempotency_key: key,
    })
    const second = await request(app).post("/api/create-campaign").send({
      platform: "meta",
      account_id: "acc_123",
      campaign_name: "Test Campaign",
      objective: "LEADS",
      budget: 1000,
      idempotency_key: key,
    })
    expect(second.body).toEqual(first.body)
  })
})
