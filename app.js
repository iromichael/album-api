import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import albumRoutes from './routes/albums.js'

dotenv.config()

const app = express()

app.use(express.json())
app.use('/api/albums', albumRoutes)

export async function startServer() {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB!')
    const PORT = process.env.PORT || 3000
    const server = app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`)
    })
    return server
}

if (process.env.NODE_ENV !== 'test') {
    startServer()
}

export default app