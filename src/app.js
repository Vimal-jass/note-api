const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./db/db')
const noteRoutes = require('../src/routes/note.routes')
dotenv.config()

connectDB()

const app = express()
app.use(express.json())



app.use('/api', noteRoutes )




module.exports = app;