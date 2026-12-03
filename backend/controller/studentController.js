const User = require("../model/student")
const registerUser = async(req,res) =>{
   try{
    const {name , email,password,age } = req.body
    const existinguser = await user.findOne({email})
    if(existinguser) {
      return res.ststus(400).json({
         secccess:false,
         message : "user already exists",
         data: email
      })
    }
   


   }
   catch(error){
      return res.this.status(400).json({
         success : false,
         message : error.message 
      })
   }
   if(error res.status(400)).json({
            success:false,   
            message : "email already exists   ....."


   
   })
)

 

}