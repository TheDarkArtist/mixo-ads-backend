import axios from "axios"
import { retry } from "../utils/retry"

const OPENAI_API_KEY = process.env.OPENAI_API_KEY

interface AdCopyRequest {
  product: string
  audience: string
  tone: string
  format: string
  n: number
}

const generateAdCopy = async ({
  product,
  audience,
  tone,
  format,
  n,
}: AdCopyRequest) => {
  const prompt = `
You are a high-performance ad copywriter.
Generate ${n} short headlines and ${n} short descriptions.
Product: "${product}"
Audience: "${audience}"
Tone: "${tone}"
Format: "${format}"
`

  const response = await retry(async () => {
    const res = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 300,
      },
      { headers: { Authorization: `Bearer ${OPENAI_API_KEY}` } }
    )
    return res.data
  })

  const text = response.choices[0].message.content as string
  const lines = text.split("\n").filter(Boolean)
  const headlines = lines.slice(0, n)
  const descriptions = lines.slice(n, 2 * n)
  return { headlines, descriptions }
}

export default { generateAdCopy }
