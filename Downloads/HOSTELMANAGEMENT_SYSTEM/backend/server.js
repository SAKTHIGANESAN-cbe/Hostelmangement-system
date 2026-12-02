const express = require("express")
const cors = require("cors")         
const dotenv = require("dotenv")

const app = express()

app.use(cors())
app.use(express.json())

app.listen(5000,()=>{

    console.log("server is running on prot 5000")
})