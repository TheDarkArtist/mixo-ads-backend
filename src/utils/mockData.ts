export const getMockAnalytics = () => ({
  spend: parseFloat((Math.random() * 500).toFixed(2)),
  impressions: Math.floor(Math.random() * 10000),
  clicks: Math.floor(Math.random() * 500),
  ctr: parseFloat((Math.random() * 0.1).toFixed(3)),
  cpc: parseFloat((Math.random() * 2).toFixed(2)),
})
