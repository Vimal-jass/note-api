const express = require('express')
const noteController = require('../controller/note.controller')
const {authMiddleware} = require('../middleware/token.middleware')


const routers = express.Router()


routers.post('/note',authMiddleware, noteController.createNote )
routers.get('/note', authMiddleware, noteController.getAllNote )
routers.get('/note/:id',authMiddleware, noteController.getSingleNote )
routers.put('/note/:id',authMiddleware, noteController.update )
routers.delete('/note/:id',authMiddleware, noteController.Delete )

module.exports = routers