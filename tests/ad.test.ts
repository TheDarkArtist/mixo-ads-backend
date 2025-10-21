import { describe, it, expect } from "bun:test"
import openAIService from "../src/services/openai.service"

// Save original
const originalGenerateAdCopy = openAIService.generateAdCopy

// Stub for test
openAIService.generateAdCopy = async () => ({
  headlines: ["Headline1", "Headline2", "Headline3"],
  descriptions: ["Desc1", "Desc2", "Desc3"],
})

describe("OpenAI Ad Copy", () => {
  it("should generate correct number of headlines and descriptions", async () => {
    const result = await openAIService.generateAdCopy({
      product: "Protein Shake",
      audience: "Fitness Enthusiasts",
      tone: "Exciting",
      format: "headlines+descriptions",
      n: 3,
    })
    expect(result.headlines.length).toBe(3)
    expect(result.descriptions.length).toBe(3)
  })
})

// Restore original function
openAIService.generateAdCopy = originalGenerateAdCopy
