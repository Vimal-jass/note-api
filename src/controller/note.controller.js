const noteModel = require('../model/note.models')


async function createNote(req,res){
    const {title, content} = req.body

    const note = await noteModel.create({
        title: title,
        content:content
    })

    res.status(200).json({
        message:'create successfully',
        note
    })
}

async function getAllNote(req,res){
    const data = await noteModel.find()

    res.status(200).json({
        message: "all notes are found successfully",
        data
    })
}
async function getSingleNote(req,res){
    const data = await noteModel.findById(req.params.id)

    res.status(200).json({
        message: "all notes are found successfully",
        data
    })
}


async function update(req,res){
    const data = await noteModel.findById(req.params.id)

    if(!data){
        res.status(404).json({message: "invalid"})
    }

    data.title = req.body.title

    res.status(200).json({
        message: "updated successfully",
        data
    })
}

async function Delete(req, res){
    const data = await noteModel.findByIdAndDelete(req.params.id)
     if (!data) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

    res.status(200).json({
        message: "delete Successfully",
        data
    })
}
  
module.exports = {createNote, getAllNote, getSingleNote, update, Delete}