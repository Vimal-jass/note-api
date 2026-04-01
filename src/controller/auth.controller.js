const authModel = require('../model/auth.models')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')




async function registerUser(req,res){
    const {username , password} = req.body

    if(!username || !password){
       return res.status(400).json({
            message:"all field are mandatory to fill"
        })
    }

    const existingUser = await authModel.findOne({
        username
    })

    if(existingUser){
       return res.status(400).json({
            message: "User already exists"
        })
    }

    const HashPassword =await bcrypt.hash(password, 10)
    
    const user = await authModel.create({
        username: username,
        password: HashPassword
    })

   return res.status(200).json({
        message: "user created successfully",
        user
    })
}

async function loginUser(req,res){

   try{
     const {username, password} = req.body

    if(!username || !password){
        return res.status(400).json({
            message: "invalid username and password"
        })
    }

    const user = await authModel.findOne({username})

    if(!user){
        return res.status(400).json({
            message: "user not found "
        })
    }

    const isMatchPassword = await bcrypt.compare(password, user.password)
    if(!isMatchPassword){
        return res.status(401).json({
            message: "invalid credential"
        })
    }

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    return res.status(200).json({
        message:"login successfully",
        token
    })
}catch(err){
    console.log(err)
    return res.status(500).json({
        message : "server error"
    })
   }


  

    

}

module.exports = {registerUser, loginUser}