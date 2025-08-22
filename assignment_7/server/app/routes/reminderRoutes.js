const express = require("express");
const {
  setReminder,
  editReminder,
  deleteReminder,
} = require("../controllers/reminderController");
const { AuthCheck } = require("../middleware/auth");

const router = express.Router();

// Set reminder

// @desc    Set a reminder
// @route   POST /api/reminders
// @access  Privat

router.post("/", AuthCheck, setReminder);

// Edit reminder
// @desc    Edit a reminder
// @route   PUT /api/reminders/:id
// @access  Private

router.put("/:id", AuthCheck, editReminder);

// Delete reminder
// @desc    Delete a reminder
// @route   DELETE /api/reminders/:id
// @access  Private

router.delete("/:id", AuthCheck, deleteReminder);

module.exports = router;
