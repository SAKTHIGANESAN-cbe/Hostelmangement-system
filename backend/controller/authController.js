const User = require("../model/student")

const dotenv = require("dotenv")
const jwt = require("jsonwebtoken")
const { registerUser } = require("./studentController")
dotenv.config()

const registeruser = async(req,res,next ) => {
    try {
        const {name,email,password,age } = req.body
         if(!name || !email||!password || !age  ===undefined){
            return res.status(400).json({
                success:false,
                message:"all field are required "
            })
         }

      const existinguser = await User.findOne({email})
      if(existinguser){
        return res.status(409).json({
            success:false,
            message : "user already existing   ",
            data:email
        })
      }

const hashedpassword = await bcrypt.hash(password,10);
const data = new User({
    name,
    email,
    password:hashedpassword,
    age
})
console.log(data)
await data.save()
console.log("after save ")

res.status(200).json({
    success:true,
    message : " data stored scccessfully "
})



    }catch(error ) {
        next(error)

    }


}
const loginUser = async(req,res,next) =>
{
    try{
        const {email,password} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success: false,
                message: " no user exists "
            })

        }
        const validpassword  = await bcrypt.compare(password,user.password)
           
        if(!validpassword){return res.status(400).json({ success: false,message: " password wrong"})}
        const token = jwt.sign({
            id: user._id,
            role:user.role
        },
    process.env.JWT_SECRET,{
        expiresIn:"3d"
    })
    console.log(token)
     
    res.status(200).json({
        success:true,
        message : "login success ",
        token : token,
        user : {
            id:user._id,
            name:user.name,
            email:user.email,
            age:user.age
        }
    })


    }
    catch(error){
        next(error)
    }







    module.exports = {registerUser,loginUser}








}