const asyncHandler = require("express-async-handler");
const Reminder = require("../models/Reminder");


const setReminder = async (req, res) => {
  try {
    const { taskId, type, time } = req.body;

    if (!taskId || !type || !time) {
      return res.status(400).json({ message: "Task ID, type, and time are required" });
    }

    const reminder = await Reminder.create({
      userId: req.user._id,
      taskId,
      type,
      time,
    });

    res.status(201).json(reminder);
  } catch (error) {
    console.error("Error creating reminder:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};



const editReminder = async (req, res) => {
  const reminder = await Reminder.findById(req.params.id);

  if (!reminder) {
    res.status(404);
    throw new Error("Reminder not found");
  }

  if (reminder.userId.toString() !== req.user._id) {
    res.status(401);
    throw new Error("Not authorized");
  }

  // Only allow specific fields to be updated
  const { type, time } = req.body;

  const updatedReminder = await Reminder.findByIdAndUpdate(
    req.params.id,
    { type, time },
    { new: true, runValidators: true } // ensure validation runs
  );

  res.json(updatedReminder);
};



const deleteReminder = async (req, res) => {
  const reminder = await Reminder.findById(req.params.id);

  if (!reminder) {
    res.status(404);
    throw new Error("Reminder not found");
  }

  if (reminder.userId.toString() !== req.user._id) {
    res.status(401);
    throw new Error("Not authorized");
  }

  await reminder.deleteOne();
  res.json({ message: "Reminder deleted" });
};

module.exports = {
  setReminder,
  editReminder,
  deleteReminder,
};
