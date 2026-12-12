import app from '../server/app.js'

// Vercel serverless function for GET /api/health
export default function handler(req, res) {
  req.url = '/api/health'
  return app(req, res)
}
