import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'

const app = express()
const PORT = process.env.PORT || 3000
const MONGODB_URI = process.env.MONGODB_URI

app.use(express.json())

// ---------------------------------------------------------------------------
// MongoDB connection
// ---------------------------------------------------------------------------
async function connectToMongo() {
  if (!MONGODB_URI || MONGODB_URI.includes('YOUR_USERNAME')) {
    console.warn('\n⚠  MONGODB_URI is missing or still a placeholder.')
    console.warn('   Paste your MongoDB Atlas connection string into .env and restart.\n')
    return
  }

  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB Atlas')
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message)
    console.error('   Check your Atlas URI, username/password and IP allowlist in .env\n')
  }
}

connectToMongo()

// ---------------------------------------------------------------------------
// Model — every submitted username/password is stored here
// ---------------------------------------------------------------------------
const credentialSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
)

const Credential = mongoose.model('Credential', credentialSchema)

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
app.post('/api/login', async (req, res) => {
  const username = req.body?.username?.trim()
  const password = req.body?.password

  if (!username || !password) {
    return res
      .status(400)
      .json({ success: false, message: 'Username and password are required.' })
  }

  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message:
        'Not connected to MongoDB. Add your Atlas link to .env and restart the server.',
    })
  }

  try {
    const saved = await Credential.create({ username, password })
    console.log(`💾 Saved credentials for "${username}" (id: ${saved._id})`)
    return res.json({ success: true, id: saved._id })
  } catch (err) {
    console.error('❌ Failed to save credentials:', err.message)
    return res
      .status(500)
      .json({ success: false, message: 'Could not save credentials to MongoDB.' })
  }
})

app.get('/api/health', (req, res) => {
  res.json({ mongoConnected: mongoose.connection.readyState === 1 })
})

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' })
})

app.listen(PORT, () => {
  console.log(`🚀 Express server running on http://localhost:${PORT}`)
})
