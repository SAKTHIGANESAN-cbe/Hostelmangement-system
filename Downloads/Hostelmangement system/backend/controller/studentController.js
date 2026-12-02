const User = require("../model/student")
const registerUser = async(req,res) =>{
   try{
    const {name , email,password,age } = req.body
    const existinguser = await user.findOne({email})
    if(existinguser)   //! neest to start here



   }

 

}