import express from 'express'
import mongoose from 'mongoose'

const app = express()

app.use(express.json())

const MONGODB_URI = process.env.MONGODB_URI

// ---------------------------------------------------------------------------
// MongoDB connection (lazy + cached so serverless invocations reuse it)
// ---------------------------------------------------------------------------
let pendingConnection = null

export async function connectToMongo() {
  if (mongoose.connection.readyState === 1) return true

  if (!MONGODB_URI || MONGODB_URI.includes('YOUR_USERNAME')) {
    console.warn('\n⚠  MONGODB_URI is missing or still a placeholder.')
    console.warn('   Add your MongoDB Atlas connection string and restart.\n')
    return false
  }

  if (!pendingConnection) {
    pendingConnection = mongoose
      .connect(MONGODB_URI)
      .then(() => {
        console.log('✅ Connected to MongoDB Atlas')
        return true
      })
      .catch((err) => {
        console.error('❌ MongoDB connection failed:', err.message)
        console.error('   Check your Atlas URI, username/password and IP allowlist.\n')
        return false
      })
      .finally(() => {
        pendingConnection = null
      })
  }

  return pendingConnection
}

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

const Credential =
  mongoose.models.Credential || mongoose.model('Credential', credentialSchema)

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

  const connected = await connectToMongo()
  if (!connected) {
    return res.status(503).json({
      success: false,
      message: 'Not connected to MongoDB. Check MONGODB_URI and restart.',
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

app.get('/api/health', async (req, res) => {
  const connected = await connectToMongo()
  res.json({ mongoConnected: connected && mongoose.connection.readyState === 1 })
})

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' })
})

export default app
