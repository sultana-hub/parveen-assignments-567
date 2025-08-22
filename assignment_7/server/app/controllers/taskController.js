const Task = require("../models/Task");

// Add a new task
const addTask = async (req, res) => {
  try {
    const {
      userId,
      title,
      description,
      priority,
      dueDate,
      categoryId,
      labels,
    } = req.body;

    // Validate required fields
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    // Create new task
    const newTask = await Task.create({
      userId,
      title,
      description: description || "",
      priority: priority || "Low",
      dueDate: dueDate || null,
      categoryId: categoryId || null,
      labels: labels || [],
      completed: false,
    });

    return res.status(201).json({
      message: "Task added successfully",
      task: newTask,
    });
  } catch (error) {
    console.error("Error adding task:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

// Edit a task
const editTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, priority, dueDate, categoryId, labels, status, order } = req.body;

  try {
    // Update only provided fields
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDate;
    if (categoryId !== undefined) updateData.categoryId = categoryId;
    if (labels !== undefined) updateData.labels = labels;
    if (status !== undefined) updateData.status = status;
    if (order !== undefined) updateData.order = order;

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({
      message: `Task ${id} updated successfully`,
      task: updatedTask
    });
  } catch (err) {
    console.error("Edit Task Error:", err.message);
    res.status(500).json({ error: err.message });
  }
};


// Delete a task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the task by ID and userId (to ensure user owns the task)
    const task = await Task.findOneAndDelete({
      _id: id,
      userId: req.user._id,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found or not authorized" });
    }

    res.json({ message: "Task deleted successfully", deletedTask: task });
  } catch (error) {
    console.error("Delete task error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};



// Mark task as completed
const markTaskCompleted = async (req, res) => {
  try {
    const { id } = req.params;

    // find the task that belongs to the logged-in user and update status
    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user._id },   // only update if owned by this user
      { status: "Completed" },             // update status
      { new: true }                        // return updated doc
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found or not authorized" });
    }

    res.json({
      message: `Task ${id} marked as completed`,
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// List all tasks
const listTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching tasks", error: error.message });
  }
};




// Reorder tasks
const reorderTasks = async (req, res) => {
  try {
    const { order } = req.body; // order = [ "taskId1", "taskId2", ... ]

    if (!order || !Array.isArray(order)) {
      return res.status(400).json({ message: "Invalid request, 'order' must be an array" });
    }

    // Loop and update each task’s `order` value
    const updates = order.map((taskId, index) =>
      Task.findOneAndUpdate(
        { _id: taskId, userId: req.user._id }, // ensure only user’s tasks update
        { order: index },                      // set order = index in array
        { new: true }
      )
    );

    const updatedTasks = await Promise.all(updates);

    res.json({
      message: "Tasks reordered successfully",
      tasks: updatedTasks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  addTask,
  editTask,
  deleteTask,
  markTaskCompleted,
  listTasks,
  reorderTasks,
};
