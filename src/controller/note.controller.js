const noteModel = require('../model/note.models')



async function createNote(req,res){
    const {title, content} = req.body

    const note = await noteModel.create({
        title: title,
        content:content,
        user: req.user.id
    })

    res.status(200).json({
        message:'create successfully',
        note
    })
}

async function getAllNote(req,res){
    const data = await noteModel.find({ user: req.user.id})

    res.status(200).json({
        message: "all notes are found successfully",
        data
    })
}
async function getSingleNote(req,res){
    const data = await noteModel.findOne({
        _id: req.params.id,
        user: req.user.id
    })

    if(!data){
        return res.status(400).json({
            message: "data not found"
        })
    }

    res.status(200).json({
        message: "all notes are found successfully",
        data
    })
}

async function update(req,res){
    const data = await noteModel.findOneAndUpdate({
         _id: req.params.id,
        user: req.user.id
    },
 req.body,
        {new: true})

    if(!data){
       return res.status(400).json(
        {message: "data not found"},
       
    )
    }

    
    

    res.status(200).json({
        message: "updated successfully",
        data
    })
}

async function Delete(req, res){
    const data = await noteModel.findOneAndDelete({
        _id: req.params.id,
        user : req.user.id
    }, req.id)
     if (!data) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

    res.status(200).json({
        message: "delete Successfully",
        
    })
}
  
module.exports = {createNote, getAllNote, getSingleNote, update, Delete}