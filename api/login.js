import app from '../server/app.js'

// Vercel serverless function for POST /api/login
export default function handler(req, res) {
  req.url = '/api/login'
  return app(req, res)
}
