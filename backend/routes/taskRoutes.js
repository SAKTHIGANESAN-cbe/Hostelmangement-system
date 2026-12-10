const express = require("express");
const router = express.Router();
const auth = require("../middleware/authmiddleware");
const { listTasks, getTask, createTask, updateTask, deleteTask } = require("../controller/taskController");

router.use(auth);
router.get("/", listTasks);
router.post("/", createTask);
router.get("/:id", getTask);
router.patch("/:id", updateTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
