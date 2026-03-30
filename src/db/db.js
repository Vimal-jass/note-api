const mongoose = require('mongoose')



async function connectDB(){
   try{
     await mongoose.connect(process.env.MONGO_URI)

    console.log('connected successfully')
   }catch(err){
    console.log(err)
    res.status(203).json({
        message:'unauthorised'
    })
   }


}

module.exports = connectDB;