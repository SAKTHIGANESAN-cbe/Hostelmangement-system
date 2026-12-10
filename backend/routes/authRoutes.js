const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getCurrentUser} = require("../controller/authController");
const authmiddleware = require("../middleware/authmiddleware");

router.post("/register",registerUser);
router.post("/signup",registerUser);
router.post("/login",loginUser);
router.post("/signin",loginUser);
router.get("/me", authmiddleware, getCurrentUser);
router.post("/logout", authmiddleware, (req, res) => {
    res.status(200).json({success: true, message: "Logged out successfully"});
});

module.exports = router;