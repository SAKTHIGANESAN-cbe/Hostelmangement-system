const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({


   name:{
    type:string,
    required : true,
    minlength:[3,"name is less than 3 char "]
   },
   email : {
    type : string,
    required : [true,"email is required" ],
    unique:true,
    lowercase : true,
    trim : true
   },
   password : {
    type : string,
    required:true,
    minlength : 8
   }


})
