const Project = require("../models/project");

const listProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({ $or: [{ owner: req.user.id }, { members: req.user.id }] })
      .populate("owner", "name email")
      .populate("members", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: projects });
  } catch (error) { next(error); }
};

const getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).populate("owner members", "name email");
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });
    res.status(200).json({ success: true, data: project });
  } catch (error) { next(error); }
};

const createProject = async (req, res, next) => {
  try {
    const project = await Project.create({ ...req.body, owner: req.user.id });
    res.status(201).json({ success: true, message: "Project created", data: project });
  } catch (error) { next(error); }
};

const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!project) return res.status(404).json({ success: false, message: "Project not found or access denied" });
    res.status(200).json({ success: true, message: "Project updated", data: project });
  } catch (error) { next(error); }
};

const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!project) return res.status(404).json({ success: false, message: "Project not found or access denied" });
    res.status(200).json({ success: true, message: "Project deleted" });
  } catch (error) { next(error); }
};

module.exports = { listProjects, getProject, createProject, updateProject, deleteProject };
