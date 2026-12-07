const admin = require("../model/admin")
const bcrypt = require("bcrypt")
const dotenv = require("dotenv")
dotenv.config()


const registeradmin = async(req,res) => {
     try {
        const {name,email,password,age} = req.body
        
        const existingadmin = await admin.findOne({email})
        if(existingadmin){
            return res.state(400).json({
                success:false,
                message : "admin already exists ",
                data : email
            })
        }

        const hashedpassword = await bcrypt.hash(password,10);
        const data = new admin({
            name,
            email,
            password:hashedpassword,
            age
        })
        await data.save();

        res.status(200).json({
           success : true,
           message : "password saved sceesssfull "
        }
        )




     }catch(error){
        if(error.message ==="validationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            })
        }
        
        if(error.code === 11000){
            return res.status(409).json({
                success:false,
                message:"email alredy existis"
            })
        }
        res.status(500).json({
            success:false,
            message:"registration failed",
            data: error.message
        })


     }


     const loginadmin = async(req,res)=>
     {
        try{


          const {email,password} = req.body;
          const admin = await admin.findOne({email})
          if(!admin){
            return res.status(400).json({
                success:false,
                message:"no admin id  found"
            })
          }

          const validpassword = await bcrypt.compare(password,admin.password)

         if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"password is wrong"
            })
         }



    

         }catch(error){


            res.status(500).json({
                success:false,
                message:error
            })
         }



     }

     const getadmin = async(req,res) => {
        try{
            const admin =  await admin.find().select("-password");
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






}

module.exports = {registeradmin,loginadmin,getadmin}