const express = require("express")
const router = express.Router();

const {getusers, getuserbyId, updateuserprofile, deleteuser, uploadProfilePhoto, getProfilePhoto} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

router.get("/getuserbyid",
    authmiddleware,
    getuserbyId
)
router.get("/me", authmiddleware, getuserbyId)

router.patch("/updateuser",authmiddleware,authorizedrole("admin"),updateuserprofile)
router.get("/me", authmiddleware, getuserbyId)
router.patch("/me", authmiddleware, (req, res, next) => {
  req.body.id = req.user.id;
  updateuserprofile(req, res, next);
})
router.put("/me", authmiddleware, (req, res, next) => {
  req.body.id = req.user.id;
  updateuserprofile(req, res, next);
})
router.delete("/:id", authmiddleware, authorizedrole("admin"), deleteuser)
router.delete("/delete/:id", authmiddleware, authorizedrole("admin"), deleteuser)

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);


router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);


module.exports = router