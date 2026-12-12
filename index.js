import 'dotenv/config'
import app, { connectToMongo } from './server/app.js'

const PORT = process.env.PORT || 3000

connectToMongo()

app.listen(PORT, () => {
  console.log(`🚀 Express server running on http://localhost:${PORT}`)
})
