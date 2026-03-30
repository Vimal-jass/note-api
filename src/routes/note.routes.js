const express = require('express')
const noteController = require('../controller/note.controller')


const routers = express.Router()


routers.post('/note', noteController.createNote )
routers.get('/note', noteController.getAllNote )
routers.get('/note/:id', noteController.getSingleNote )
routers.put('/note/:id', noteController.update )
routers.delete('/note/:id', noteController.Delete )


module.exports = routers