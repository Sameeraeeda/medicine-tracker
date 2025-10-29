import express from "express";
import { protect } from "../middleware/authMiddleware.js"; // ✅ changed here
import Medicine from "../models/Medicine.js";

const router = express.Router();

// 📦 Get all medicines of logged-in user
router.get("/", protect, async (req, res) => {
  try {
    const meds = await Medicine.find({ userId: req.user.id });
    res.json(meds);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch medicines" });
  }
});

// ➕ Add new medicine
router.post("/", protect, async (req, res) => {
  try {
    const { name, stock_count, expiry_date } = req.body;
    const med = await Medicine.create({
      name,
      stock_count,
      expiry_date,
      userId: req.user.id,
    });
    res.json(med);
  } catch (err) {
    console.error("Error saving medicine:", err);
    res.status(500).json({ message: "Failed to save medicine" });
  }
});

// ✏️ Update a medicine
router.put("/:id", protect, async (req, res) => {
  try {
    await Medicine.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update medicine" });
  }
});

// 🗑️ Delete a medicine
router.delete("/:id", protect, async (req, res) => {
  try {
    await Medicine.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete medicine" });
  }
});

export default router;
