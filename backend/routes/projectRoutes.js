const express = require("express");
const router = express.Router();
const auth = require("../middleware/authmiddleware");
const { listProjects, getProject, createProject, updateProject, deleteProject } = require("../controller/projectController");

router.use(auth);
router.get("/", listProjects);
router.post("/", createProject);
router.get("/:id", getProject);
router.patch("/:id", updateProject);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

module.exports = router;
