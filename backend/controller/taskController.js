const Task = require("../models/task");

const listTasks = async (req, res, next) => {
  try {
    const filter = { $or: [{ owner: req.user.id }, { assignee: req.user.id }] };
    if (req.query.project) filter.project = req.query.project;
    if (req.query.status) filter.status = req.query.status;
    const tasks = await Task.find(filter).populate("project", "name").populate("assignee", "name email").sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: tasks });
  } catch (error) { next(error); }
};

const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, $or: [{ owner: req.user.id }, { assignee: req.user.id }] })
      .populate("project", "name").populate("assignee owner", "name email");
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.status(200).json({ success: true, data: task });
  } catch (error) { next(error); }
};

const createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, owner: req.user.id });
    res.status(201).json({ success: true, message: "Task created", data: task });
  } catch (error) { next(error); }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, $or: [{ owner: req.user.id }, { assignee: req.user.id }] },
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ success: false, message: "Task not found or access denied" });
    res.status(200).json({ success: true, message: "Task updated", data: task });
  } catch (error) { next(error); }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!task) return res.status(404).json({ success: false, message: "Task not found or access denied" });
    res.status(200).json({ success: true, message: "Task deleted" });
  } catch (error) { next(error); }
};

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };
