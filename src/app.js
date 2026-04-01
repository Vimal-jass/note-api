const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./db/db')
const noteRoutes = require('../src/routes/note.routes')
const authRoute = require('../src/routes/auth.routes')
const cookieParser = require('cookie-parser')
dotenv.config()

connectDB()

const app = express()
app.use(express.json())
app.use(cookieParser())



app.use('/api', noteRoutes )
app.use('/api', authRoute )





module.exports = app;