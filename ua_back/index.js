import dns from 'dns'

dns.setServers(['8.8.8.8', '1.1.1.1'])

import 'dotenv/config'
import express from 'express'
import cors from 'cors'

import connectDB from './database/dbConfig.js'
import authRouter from './routers/authRouter.js'


const app = express()

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}))

app.use(express.json())

app.use('/api/auth', authRouter)

app.get('/', (req, res) => {
  res.status(200).send('Authentication Backend is Running!')
})

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
