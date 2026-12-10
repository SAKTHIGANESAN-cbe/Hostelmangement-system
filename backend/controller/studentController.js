const User = require("../model/student")
const bcrypt = require("bcrypt")
const dotenv = require("dotenv")
dotenv.config()

     const getUser = async(req,res) => {
        try{
            const user =  await User.find().select("-password");
            res.status(200).json({
                success:false,
                message:"data fetched"  
            })
        }catch(error){
            res.status(500).json({
                success:false,
                message:error.message
            })
        }
     }








module.exports = {getUser}