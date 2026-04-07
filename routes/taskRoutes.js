const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const protect = require("../middleware/authMiddleware");
const asyncHandler = require("express-async-handler");

// =========================
// CREATE TASK
// =========================
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const task = await Task.create({
      ...req.body,
      user: req.user._id,
    });

    res.status(201).json(task);
  })
);

// =========================
// GET ALL TASKS
// =========================
router.get(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const tasks = await Task.find({ user: req.user._id });
    res.json(tasks);
  })
);

// =========================
// GET SINGLE TASK
// =========================
router.get(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.json(task);
  })
);

// =========================
// UPDATE TASK
// =========================
router.put("/:id/status", protect, async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.status = task.status === "pending" ? "completed" : "pending";
    await task.save();

    res.json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});



// =========================
// DELETE TASK
// =========================
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const deletedTask = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deletedTask) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.json({ message: "Task deleted successfully" });
  })
);

// =========================
// TOGGLE TASK STATUS
// =========================
router.put("/:id/status", protect, async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.status = task.status === "pending" ? "completed" : "pending";
    await task.save();

    res.status(200).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
module.exports = router;