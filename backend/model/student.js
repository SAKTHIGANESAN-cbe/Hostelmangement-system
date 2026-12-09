const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true,
        minlength:[3,"name should be min 3 char "]
    },
     email:{
        type:String,
        required: [true,"email is required "],
       unique : true,
       lowercase: true,
       trim:true
    },
     password:{
        type:String,
        required: true,
        min:8
    },
    age:{
        type : Number,
        required : true,
        min : 18
    },
    role:{
        type : String,
        default: "user"
    },
    ProfilePhotoKey:{
        
default :null,


    }
})

module.exports= mongoose.model("User",userSchema);