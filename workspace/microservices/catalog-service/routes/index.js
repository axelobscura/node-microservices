const express = require("express");

const catalogService = require("../lib/CatalogService"); // Import the catalog service

const router = express.Router();

// Define your RESTful routes here
router.get("/items", async (req, res) => {
  try {
    const items = await catalogService.getAll();
    return res.json(items);
  } catch (error) {
    console.error("Error fetching items:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/items/:id", async (req, res) => {
  try {
    const item = await catalogService.getOne(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }
    return res.json(item);
  } catch (error) {
    console.error("Error fetching items:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/items", async (req, res) => {
  try {
    const newItem = await catalogService.create(req.body);
    return res.status(201).json(newItem);
  } catch (error) {
    console.error("Error creating item:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/items", async (req, res) => {
  try {
    const updatedItem = await catalogService.update(req.params.id, req.body);
    if (!updatedItem) {
      return res.status(404).json({ error: "Item not found" });
    }
    return res.json(updatedItem);
  } catch (error) {
    console.error("Error creating item:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/items/:id", async (req, res) => {
  try {
    const result = await catalogService.remove(req.params.id);
    if (!result.deletedCount) {
      return res.status(404).json({ error: "Item not found" });
    }
    return res.status(204).send(); // No content
  } catch (error) {
    console.error("Error creating item:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
