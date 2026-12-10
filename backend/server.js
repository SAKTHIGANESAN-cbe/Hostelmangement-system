const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB().catch((error) => {
    console.error("Database connection failed:", error.message)
})

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const projectRoutes = require("./routes/projectRoutes")
const taskRoutes = require("./routes/taskRoutes")

const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware");
const app = express()
app.set("trust proxy", 1);

const allowedorigins = [
    "http://localhost:5173",
  


]

const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null, true)
        }
        if(allowedorigins.includes(origin)){
            callback(null, true);
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())

app.use(limiter)
app.get("/api/health", (req, res) => {
    res.status(200).json({success: true, message: "Pulsework API is running"});
});
app.use("/api/auth", authRoutes);
app.use("/api/users",limiter, userRoutes);
app.use("/api/projects", limiter, projectRoutes);
app.use("/api/tasks", limiter, taskRoutes);
app.use((req, res) => {
    res.status(404).json({success: false, message: "Route not found"});
});
app.use(errormiddleware)

if (require.main === module) {
    app.listen(process.env.PORT || 5001,()=>{
        console.log(`Server is running on port ${process.env.PORT || 5001}`)
    })
}

module.exports = app