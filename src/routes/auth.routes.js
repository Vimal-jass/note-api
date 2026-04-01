const express = require('express')
const authController = require('../controller/auth.controller')

const routes = express.Router()


routes.post('/register',authController.registerUser )
routes.post('/login',authController.loginUser )

module.exports = routes