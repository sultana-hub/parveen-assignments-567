const express = require("express");
const {
  dailySummary,
  weeklySummary,
  taskStatistics,
} = require("../controllers/reportController");
const { AuthCheck } = require("../middleware/auth");

const router = express.Router();

// Daily summary

// @desc    Get daily task summary
// @route   GET /api/reports/daily
// @access  Private

router.get("/daily", AuthCheck, dailySummary);

// Weekly summary
// @desc    Get weekly task summary
// @route   GET /api/reports/weekly
// @access  Private

router.get("/weekly", AuthCheck, weeklySummary);

// Task statistics

// @desc    Get task statistics
// @route   GET /api/reports/stats
// @access  Private

router.get("/stats", AuthCheck, taskStatistics);

module.exports = router;
