import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import contactMessageRoutes from './routes/contactMessageRoutes.js'






dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.use(cors())
app.use(express.json({ limit: '2mb' }))
app.use(morgan('dev'))

// Static uploads (empty at start)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Health
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'development', time: new Date().toISOString() })
})

// Mount routes
app.use('/api/contact', contactMessageRoutes)








const PORT = process.env.PORT || 5000

// Try connect DB if URI provided
if (process.env.MONGO_URI) {
  connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  }).catch((err) => {
    console.error('DB connection failed, starting server without DB:', err?.message || err)
    app.listen(PORT, () => console.log(`Server running on port ${PORT} (no DB)`))
  })
} else {
  console.warn('MONGO_URI not set — starting server without DB')
  app.listen(PORT, () => console.log(`Server running on port ${PORT} (no DB)`))
}
