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

module.exports = router;
