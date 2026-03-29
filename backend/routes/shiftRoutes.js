const express = require("express");
const router = express.Router();

const {
  createShift,
  getShifts,
  updateShift,
  deleteShift
} = require("../controllers/shiftController");

const authMiddleware = require("../middleware/authMiddleware");

// Create Shift (Admin)
router.post("/", authMiddleware, createShift);

// Get All Shifts
router.get("/", authMiddleware, getShifts);

// Update Shift
router.put("/:id", authMiddleware, updateShift);

// Delete Shift
router.delete("/:id", authMiddleware, deleteShift);

module.exports = router;