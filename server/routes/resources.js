const express = require("express");
const Resource = require("../models/Resource");
const requireAdmin = require("../middleware/auth");

const router = express.Router();

// Public: ellaa resources-aiyum paarkkalaam
router.get("/", async (req, res) => {
  try {
    const resources = await Resource.find().sort({ dateAdded: -1 });
    res.json(resources);
  } catch {
    res.status(500).json({ message: "Could not load resources" });
  }
});

// Public: oru resource-ai paarkkalaam
router.get("/:id", async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }
    res.json(resource);
  } catch {
    res.status(400).json({ message: "Invalid resource ID" });
  }
});

// Admin mattum: pudhu resource add pannalaam
router.post("/", requireAdmin, async (req, res) => {
  try {
    const resource = await Resource.create(req.body);
    res.status(201).json(resource);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Admin mattum: resource edit pannalaam
router.put("/:id", requireAdmin, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }
    res.json(resource);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Admin mattum: resource delete pannalaam
router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }
    res.json({ message: "Resource deleted" });
  } catch {
    res.status(400).json({ message: "Invalid resource ID" });
  }
});

module.exports = router;