const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 2 },
  description: { type: String, trim: true, default: "" },
  project: { type: mongoose.Schema.Types.ObjectId, ref: "Project", default: null },
  assignee: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["To do", "In progress", "Review", "Completed"], default: "To do" },
  priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  dueDate: { type: Date, default: null }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
