import express from 'express'
import cors from 'cors'
import connectDb from './config/dbConnect.js'
import allRoutes from './routes/index.js'
import cookieParser from 'cookie-parser'
import env from 'dotenv'

env.config()
const app = express()
connectDb()
app.use('/media', express.static('./uploads'))
app.use(cors({
    origin: process.env.FRONTEND,
    credentials: true
}))
app.use(cookieParser())
app.use(express.json())

// ------------------------------Routes Start-----------------
app.use('/api', allRoutes)

app.get('/', (req, res) => {
    return res.json({ msg: 'working' })
})
// ------------------------------Routes End-----------------

app.listen(4000, () => {
    console.log("Backend is running.");

})