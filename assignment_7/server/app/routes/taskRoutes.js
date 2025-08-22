const express = require("express");
const {
  addTask,
  editTask,
  deleteTask,
  markTaskCompleted,
  listTasks,
  reorderTasks,
} = require("../controllers/taskController.js");
const { AuthCheck } = require("../middleware/auth");
const router = express.Router();

// Add new task
router.post("/", AuthCheck, addTask);
// List tasks (with filters)
router.get("/", AuthCheck, listTasks);

// Reorder tasks
router.put("/reorder", AuthCheck, reorderTasks);
// Edit task
router.put("/:id", AuthCheck, editTask);

// Delete task
router.delete("/:id", AuthCheck, deleteTask);

// Mark task as completed
router.put("/:id/complete", AuthCheck, markTaskCompleted);



module.exports = router;